import test from "node:test";
import assert from "node:assert/strict";
import { handle, purge, newId } from "../src/index.js";
import { makeDB } from "./d1shim.js";

const PAGES = "https://ruypex.github.io/ai_friend_wrapped/";
const env = (over = {}) => ({ DB: makeDB(), PAGES_BASE: PAGES, ALLOWED_ORIGINS: "https://ruypex.github.io", RETENTION_DAYS: "30", MAX_BYTES: "262144", RATE_PER_HOUR: "10", MAX_ACTIVE: "20000", ...over });
const T0 = Date.UTC(2026, 11, 4, 12, 0, 0);
const small = { v: 1, kind: "ai-friend-wrapped", meta: { name: "Test", lang: "pl", year: 2026 }, title: "Fikcyjna talia" };
const big = { ...small, universe: Array.from({ length: 14 }, (_, i) => ({ label: "Temat " + i, weight: .5, group: "g", src: "x".repeat(80) })), pad: "x".repeat(120000) };
const post = (e, body, { ip = "1.1.1.1", origin, ct = "application/json", now = T0 } = {}) =>
  handle(new Request("https://api.test/v1/wraps", { method: "POST", headers: { "Content-Type": ct, "CF-Connecting-IP": ip, ...(origin ? { Origin: origin } : {}) }, body: typeof body === "string" ? body : JSON.stringify(body) }), e, now);
const get = (e, id, now = T0, origin) => handle(new Request("https://api.test/v1/wraps/" + id, { headers: origin ? { Origin: origin } : {} }), e, now);

test("201 z url dopiero po zapisie; GET zwraca ten sam JSON", async () => {
  const e = env(), r = await post(e, small);
  assert.equal(r.status, 201);
  const j = await r.json();
  assert.match(j.id, /^[A-Za-z0-9_-]{22}$/);
  assert.equal(j.url, PAGES + "?w=" + j.id);
  assert.equal(j.retention_days, 30);
  assert.equal(new Date(j.expires_at).getTime(), T0 + 30 * 86400000);
  assert.equal(e.DB.raw.prepare("SELECT COUNT(*) c FROM wraps").get().c, 1);
  const g = await get(e, j.id);
  assert.equal(g.status, 200);
  assert.deepEqual(await g.json(), small);
  assert.equal(g.headers.get("Cache-Control"), "no-store");
});

test("adres nie zawiera imienia ani treści, a długość jest stała dla małej i dużej talii", async () => {
  const e = env(), a = await (await post(e, small)).json(), b = await (await post(e, big, { ip: "2.2.2.2" })).json();
  assert.equal(a.url.length, b.url.length);
  assert.ok(a.url.length < 150, "url: " + a.url.length);
  assert.ok(!a.url.includes("Test") && !a.url.includes("Fikcyjna"));
  assert.notEqual(a.id, b.id);
});

test("dwie publikacje dają dwa różne adresy i każdy zwraca swoją talię", async () => {
  const e = env(), A = { ...small, title: "A" }, B = { ...small, title: "B" };
  const a = await (await post(e, A)).json(), b = await (await post(e, B)).json();
  assert.notEqual(a.url, b.url);
  assert.equal((await (await get(e, a.id)).json()).title, "A");
  assert.equal((await (await get(e, b.id)).json()).title, "B");
});

test("id ma 128 losowych bitów", () => {
  const s = new Set(Array.from({ length: 2000 }, newId));
  assert.equal(s.size, 2000);
  assert.ok([...s].every(x => /^[A-Za-z0-9_-]{22}$/.test(x)));
});

test("walidacja: zły typ, zły JSON, nie-v1, tablica", async () => {
  const e = env();
  assert.equal((await post(e, small, { ct: "text/plain" })).status, 415);
  assert.equal((await post(e, "{nie json")).status, 400);
  assert.equal((await post(e, { v: 2, kind: "ai-friend-wrapped" })).status, 422);
  assert.equal((await post(e, { v: 1, kind: "cos" })).status, 422);
  assert.equal((await post(e, [1, 2])).status, 422);
  assert.equal(e.DB.raw.prepare("SELECT COUNT(*) c FROM wraps").get().c, 0);
});

test("nadmiarowy rozmiar: 413 także bez Content-Length, nic nie trafia do bazy", async () => {
  const e = env({ MAX_BYTES: "5000" });
  const r = await post(e, big);
  assert.equal(r.status, 413);
  const chunked = new Request("https://api.test/v1/wraps", { method: "POST", headers: { "Content-Type": "application/json", "CF-Connecting-IP": "3.3.3.3" },
    body: new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode(JSON.stringify(big))); c.close(); } }), duplex: "half" });
  assert.equal((await handle(chunked, e, T0)).status, 413);
  assert.equal(e.DB.raw.prepare("SELECT COUNT(*) c FROM wraps").get().c, 0);
});

test("limit tempa: 11. zapis z jednego IP w godzinie dostaje 429, inny IP przechodzi, nowa godzina działa", async () => {
  const e = env({ RATE_PER_HOUR: "10" });
  for (let i = 0; i < 10; i++) assert.equal((await post(e, small)).status, 201);
  const r = await post(e, small);
  assert.equal(r.status, 429);
  assert.ok(+r.headers.get("Retry-After") > 0);
  assert.equal((await post(e, small, { ip: "9.9.9.9" })).status, 201);
  assert.equal((await post(e, small, { now: T0 + 3600000 })).status, 201);
  const keys = e.DB.raw.prepare("SELECT k FROM rl").all().map(x => x.k);
  assert.ok(keys.every(k => !k.includes("1.1.1.1")), "surowe IP nie jest zapisywane");
});

test("limit pojemności chroni koszty", async () => {
  const e = env({ MAX_ACTIVE: "2" });
  assert.equal((await post(e, small, { ip: "a" })).status, 201);
  assert.equal((await post(e, small, { ip: "b" })).status, 201);
  assert.equal((await post(e, small, { ip: "c" })).status, 503);
});

test("wygasanie: 410 po terminie, rekord usunięty; purge czyści resztę", async () => {
  const e = env(), a = await (await post(e, small)).json(), b = await (await post(e, small, { ip: "5.5.5.5" })).json();
  const after = T0 + 30 * 86400000 + 1;
  assert.equal((await get(e, a.id, after - 2)).status, 200);
  assert.equal((await get(e, a.id, after)).status, 410);
  assert.equal(e.DB.raw.prepare("SELECT COUNT(*) c FROM wraps WHERE id=?").get(a.id).c, 0);
  await purge(e, after);
  assert.equal(e.DB.raw.prepare("SELECT COUNT(*) c FROM wraps").get().c, 0);
  assert.equal((await get(e, b.id, after)).status, 404);
});

test("404 dla nieznanego i źle zbudowanego id", async () => {
  const e = env();
  assert.equal((await get(e, newId())).status, 404);
  assert.equal((await get(e, "za-krotkie")).status, 404);
  assert.equal((await get(e, "x".repeat(22) + "'--")).status, 404);
});

test("CORS: odczyt i zapis z Pages, obcy Origin dostaje 403 przy zapisie, preflight", async () => {
  const e = env(), O = "https://ruypex.github.io";
  const r = await post(e, small, { origin: O });
  assert.equal(r.status, 201);
  assert.equal(r.headers.get("Access-Control-Allow-Origin"), O);
  const id = (await r.json()).id;
  assert.equal((await get(e, id, T0, O)).headers.get("Access-Control-Allow-Origin"), O);
  assert.equal((await get(e, id, T0, "https://zly.example")).headers.get("Access-Control-Allow-Origin"), null);
  assert.equal((await post(e, small, { origin: "https://zly.example", ip: "7.7.7.7" })).status, 403);
  const pf = await handle(new Request("https://api.test/v1/wraps", { method: "OPTIONS", headers: { Origin: O, "Access-Control-Request-Method": "POST" } }), e, T0);
  assert.equal(pf.status, 204);
  assert.match(pf.headers.get("Access-Control-Allow-Methods"), /POST/);
});

test("błąd zapisu w bazie nie zwraca url", async () => {
  const e = env();
  const real = e.DB.prepare.bind(e.DB);
  e.DB.prepare = sql => /INSERT INTO wraps/.test(sql) ? { bind: () => ({ run: async () => { throw new Error("D1 down"); } }) } : real(sql);
  const r = await post(e, small);
  assert.equal(r.status, 500);
  assert.equal((await r.json()).url, undefined);
});

test("logi nie zawierają treści: błąd zapisu loguje stały kod", async () => {
  const e = env(), logged = [], orig = console.error;
  console.error = (...a) => logged.push(a.join(" "));
  try {
    const real = e.DB.prepare.bind(e.DB);
    e.DB.prepare = sql => /INSERT INTO wraps/.test(sql) ? { bind: () => ({ run: async () => { throw new Error("boom " + JSON.stringify(small)); } }) } : real(sql);
    await post(e, small);
  } finally { console.error = orig; }
  assert.deepEqual(logged, ["d1_insert_failed"]);
});

test("metody i ścieżki spoza kontraktu", async () => {
  const e = env();
  assert.equal((await handle(new Request("https://api.test/v1/wraps", { method: "GET" }), e, T0)).status, 405);
  assert.equal((await handle(new Request("https://api.test/v1/wraps/" + newId(), { method: "DELETE" }), e, T0)).status, 405);
  assert.equal((await handle(new Request("https://api.test/", { method: "GET" }), e, T0)).status, 404);
});
