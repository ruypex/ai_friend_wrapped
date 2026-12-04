// AI Friend Wrapped: krótkie linki. Cloudflare Worker + D1.
//   POST /v1/wraps      body: JSON AIWRAPPED v1  ->  201 {id, url, expires_at, retention_days}
//   GET  /v1/wraps/<id> ->  200 JSON talii | 404 | 410 (wygasła)
// Kontrakt prywatności: kto zna link, odtworzy karty. Nie logujemy treści ani linków dostępowych.

const ID_RE = /^[A-Za-z0-9_-]{22}$/;
const DAY = 86400000, HOUR = 3600000;

export function settings(env) {
  const n = (v, d) => { const x = parseInt(v, 10); return Number.isFinite(x) && x > 0 ? x : d; };
  const base = String(env.PAGES_BASE || "").trim();
  return {
    pagesBase: base.endsWith("/") ? base : base + "/",
    origins: String(env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim().replace(/\/$/, "")).filter(Boolean),
    days: n(env.RETENTION_DAYS, 30),
    maxBytes: n(env.MAX_BYTES, 262144),
    perHour: n(env.RATE_PER_HOUR, 10),
    maxActive: n(env.MAX_ACTIVE, 20000),
    salt: String(env.RATE_SALT || ""),
  };
}

const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const newId = () => b64url(crypto.getRandomValues(new Uint8Array(16))); // 128 bitów -> 22 znaki

async function ipKey(req, salt) {
  const ip = req.headers.get("CF-Connecting-IP") || "unknown";
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + "|" + ip));
  return [...new Uint8Array(d)].slice(0, 8).map(x => x.toString(16).padStart(2, "0")).join("");
}

function cors(req, S) {
  const o = req.headers.get("Origin");
  const h = { "Vary": "Origin" };
  if (o && S.origins.includes(o)) {
    h["Access-Control-Allow-Origin"] = o;
    h["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type";
    h["Access-Control-Max-Age"] = "86400";
  }
  return h;
}

function reply(req, S, status, obj, extra = {}) {
  const body = typeof obj === "string" ? obj : JSON.stringify(obj);
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      ...cors(req, S), ...extra,
    },
  });
}

async function readLimited(req, max) {
  const cl = parseInt(req.headers.get("Content-Length") || "", 10);
  if (Number.isFinite(cl) && cl > max) return null;
  if (!req.body) return "";
  const rd = req.body.getReader(), parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) { try { await rd.cancel(); } catch {} return null; }
    parts.push(value);
  }
  const all = new Uint8Array(size);
  let o = 0; for (const p of parts) { all.set(p, o); o += p.byteLength; }
  return new TextDecoder("utf-8", { fatal: true }).decode(all);
}

async function create(req, env, S, now) {
  const origin = req.headers.get("Origin");
  if (origin && !S.origins.includes(origin)) return reply(req, S, 403, { error: "origin" });
  if (!/^application\/json\b/i.test(req.headers.get("Content-Type") || "")) return reply(req, S, 415, { error: "content_type" });

  // limit tempa liczymy przed czytaniem treści, żeby tanie żądania nie kosztowały
  const k = await ipKey(req, S.salt), w = Math.floor(now / HOUR);
  const row = await env.DB.prepare("INSERT INTO rl (k, w, n) VALUES (?, ?, 1) ON CONFLICT (k, w) DO UPDATE SET n = n + 1 RETURNING n").bind(k, w).first();
  if (row && row.n > S.perHour) return reply(req, S, 429, { error: "rate_limited" }, { "Retry-After": String(Math.ceil(((w + 1) * HOUR - now) / 1000)) });

  let text;
  try { text = await readLimited(req, S.maxBytes); } catch { return reply(req, S, 400, { error: "encoding" }); }
  if (text === null) return reply(req, S, 413, { error: "too_large", max_bytes: S.maxBytes });
  let data;
  try { data = JSON.parse(text); } catch { return reply(req, S, 400, { error: "json" }); }
  if (!data || typeof data !== "object" || Array.isArray(data) || data.v !== 1 || data.kind !== "ai-friend-wrapped")
    return reply(req, S, 422, { error: "not_wrapped_v1" });

  const active = await env.DB.prepare("SELECT COUNT(*) AS c FROM wraps WHERE expires > ?").bind(now).first();
  if (active && active.c >= S.maxActive) return reply(req, S, 503, { error: "capacity" }, { "Retry-After": "3600" });

  const expires = now + S.days * DAY, body = JSON.stringify(data);
  for (let i = 0; i < 3; i++) {
    const id = newId();
    try {
      await env.DB.prepare("INSERT INTO wraps (id, body, created, expires) VALUES (?, ?, ?, ?)").bind(id, body, now, expires).run();
    } catch (e) {
      if (/UNIQUE|constraint/i.test(String(e && e.message))) continue; // kolizja id: losujemy ponownie
      console.error("d1_insert_failed");
      return reply(req, S, 500, { error: "storage" });
    }
    // url wracamy dopiero po trwałym zapisie
    return reply(req, S, 201, { id, url: S.pagesBase + "?w=" + id, expires_at: new Date(expires).toISOString(), retention_days: S.days });
  }
  return reply(req, S, 500, { error: "storage" });
}

async function read(req, env, S, id, now) {
  if (!ID_RE.test(id)) return reply(req, S, 404, { error: "not_found" });
  const r = await env.DB.prepare("SELECT body, expires FROM wraps WHERE id = ?").bind(id).first();
  if (!r) return reply(req, S, 404, { error: "not_found" });
  if (r.expires <= now) {
    await env.DB.prepare("DELETE FROM wraps WHERE id = ?").bind(id).run();
    return reply(req, S, 410, { error: "expired" });
  }
  return reply(req, S, 200, r.body);
}

export async function purge(env, now = Date.now()) {
  await env.DB.prepare("DELETE FROM wraps WHERE expires <= ?").bind(now).run();
  await env.DB.prepare("DELETE FROM rl WHERE w < ?").bind(Math.floor(now / HOUR) - 2).run();
}

export async function handle(req, env, now = Date.now()) {
  const S = settings(env), u = new URL(req.url);
  try {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req, S) });
    if (u.pathname === "/v1/wraps") return req.method === "POST" ? await create(req, env, S, now) : reply(req, S, 405, { error: "method" }, { Allow: "POST, OPTIONS" });
    const m = /^\/v1\/wraps\/([^/]+)$/.exec(u.pathname);
    if (m) return req.method === "GET" ? await read(req, env, S, m[1], now) : reply(req, S, 405, { error: "method" }, { Allow: "GET, OPTIONS" });
    return reply(req, S, 404, { error: "not_found" });
  } catch {
    console.error("unhandled"); // celowo bez treści błędu i adresu
    return reply(req, S, 500, { error: "internal" });
  }
}

export default {
  fetch: (req, env) => handle(req, env),
  scheduled: (_ev, env, ctx) => ctx.waitUntil(purge(env)),
};
