# AI Friend Wrapped 2026: prawdziwe statystyki z eksportu rozmów.
# Czyta: ChatGPT (conversations.json), Claude (conversations.json), Gemini (Takeout: MyActivity.json).
# Liczy tylko z wiadomości/aktywności osoby. Wynik: obiekt "stats" do AIWRAPPED + lista tytułów do analizy tematów.
# Użycie: python3 statystyki_z_eksportu.py PLIK_LUB_KATALOG [--year 2026] [--tz Europe/Warsaw]
import json, sys, os, zipfile, io, argparse
from datetime import datetime, timezone, timedelta
from collections import Counter
try:
    from zoneinfo import ZoneInfo
except ImportError:
    ZoneInfo = None

def load_all(path):
    """Zwraca listę (nazwa, obiekt JSON) z pliku .json, .zip albo katalogu."""
    out = []
    def want(n):
        b = os.path.basename(n).lower()
        return b in ("conversations.json", "myactivity.json") or b.startswith("conversations")
    if os.path.isdir(path):
        for root, _, files in os.walk(path):
            for f in files:
                if want(f):
                    with open(os.path.join(root, f), encoding="utf-8") as fh:
                        out.append((f, json.load(fh)))
    elif path.lower().endswith(".zip"):
        with zipfile.ZipFile(path) as z:
            for n in z.namelist():
                if want(n):
                    out.append((n, json.load(io.TextIOWrapper(z.open(n), encoding="utf-8"))))
    else:
        with open(path, encoding="utf-8") as fh:
            out.append((path, json.load(fh)))
    return out

def parse_iso(s):
    try:
        return datetime.fromisoformat(s.replace("Z", "+00:00"))
    except Exception:
        return None

def extract(name, data):
    """Zwraca (lista (czas, id_rozmowy) wiadomości osoby, lista (czas, tytuł) rozmów, format)."""
    msgs, convs = [], []
    if not isinstance(data, list):
        return msgs, convs, "nieznany"
    sample = next((x for x in data if isinstance(x, dict)), {})
    if "mapping" in sample:  # ChatGPT
        for i, c in enumerate(data):
            if not isinstance(c, dict):
                continue
            ct = c.get("create_time")
            if ct:
                convs.append((datetime.fromtimestamp(ct, timezone.utc), c.get("title") or ""))
            for node in (c.get("mapping") or {}).values():
                m = (node or {}).get("message") or {}
                if (m.get("author") or {}).get("role") == "user" and m.get("create_time"):
                    msgs.append((datetime.fromtimestamp(m["create_time"], timezone.utc), i))
        return msgs, convs, "ChatGPT"
    if "chat_messages" in sample:  # Claude
        for i, c in enumerate(data):
            if not isinstance(c, dict):
                continue
            t = parse_iso(c.get("created_at") or "")
            if t:
                convs.append((t, c.get("name") or ""))
            for m in c.get("chat_messages") or []:
                if m.get("sender") == "human":
                    t = parse_iso(m.get("created_at") or "")
                    if t:
                        msgs.append((t, i))
        return msgs, convs, "Claude"
    if "header" in sample and "time" in sample:  # Gemini (Google Takeout, Moja aktywność)
        for i, a in enumerate(data):
            if isinstance(a, dict) and "Gemini" in (a.get("header") or ""):
                t = parse_iso(a.get("time") or "")
                if t:
                    msgs.append((t, i))
                    convs.append((t, a.get("title") or ""))
        return msgs, convs, "Gemini"
    return msgs, convs, "nieznany"

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--year", type=int, default=2026)
    ap.add_argument("--tz", default="Europe/Warsaw")
    a = ap.parse_args()
    tz = ZoneInfo(a.tz) if ZoneInfo else timezone(timedelta(hours=1))
    msgs, convs, fmts = [], [], set()
    for name, data in load_all(a.path):
        m, c, f = extract(name, data)
        msgs += m; convs += c; fmts.add(f)
    msgs = [(t.astimezone(tz), i) for t, i in msgs if t.astimezone(tz).year == a.year]
    convs = [(t.astimezone(tz), ttl) for t, ttl in convs if t.astimezone(tz).year == a.year]
    if not msgs:
        print(json.dumps({"stats": None, "powód": "brak wiadomości z roku %d w tym pliku" % a.year}, ensure_ascii=False))
        return
    days = sorted({t.date() for t, _ in msgs})
    best = run = 1
    for p, q in zip(days, days[1:]):
        run = run + 1 if (q - p).days == 1 else 1
        best = max(best, run)
    months = [0] * 12; hours = [0] * 24
    for t, _ in msgs:
        months[t.month - 1] += 1; hours[t.hour] += 1
    gemini = fmts == {"Gemini"}
    stats = {
        "source": "eksport rozmów (%s), rok %d, strefa %s" % (", ".join(sorted(fmts)), a.year, a.tz),
        "conversations": None if gemini else len(convs),
        "activeDays": len(days),
        "longestStreak": best,
        "busiestMonth": months.index(max(months)) + 1,
        "busiestHour": hours.index(max(hours)),
        "months": months,
        "hours": hours,
    }
    if gemini:
        stats["source"] += "; Gemini liczy zapytania, nie rozmowy"
    titles = [ttl for _, ttl in sorted(convs) if ttl][:400]
    print(json.dumps({"stats": stats, "messagesFromPerson": len(msgs), "titles": titles}, ensure_ascii=False))

if __name__ == "__main__":
    main()
