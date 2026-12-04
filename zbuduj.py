#!/usr/bin/env python3
"""Buduje wszystkie pliki AI Friend Wrapped z jednego źródła.

Wejście:  src/renderer.src.html, src/demo.json, jeden-prompt.md, ustawienia.json
Wyjście:  docs/index.html         strona startowa + odtwarzacz (GitHub Pages)
          dist/player.js          odtwarzacz jako jeden skrypt (npm → jsDelivr/unpkg)
          package.json            wersja i nazwa z ustawień
          jeden-prompt-gotowy.txt  prompt do rozdania, z prawdziwymi adresami

Użycie:   python3 zbuduj.py            (ostrzega, jeśli github = TWOJ-LOGIN)
"""
import json, re, gzip, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
UP = HERE
P = lambda *a: os.path.join(HERE, *a)

cfg = json.load(open(P("ustawienia.json"), encoding="utf-8"))
NPM, VER, GH, REPO = cfg["npm"], cfg["version"], cfg["github"], cfg["repo"]
PAGES = f"https://{GH.lower()}.github.io/{REPO}/"
REPO_URL = f"https://github.com/{GH}/{REPO}"
MIRROR = f"https://raw.githubusercontent.com/{GH}/{REPO}/main/docs/"  # zapasowy adres instrukcji, gdy Pages nie odpowiada (jsDelivr gh trzyma gałąź do 12 h)
if GH == "TWOJ-LOGIN":
    print("UWAGA: w ustawienia.json wpisz swój login GitHub (pole github), inaczej adresy będą zaślepką.")

# Krótkie linki: adres usługi z ustawienia.json ("zapis.api"). Puste = funkcja wyłączona: bloki
# {{#ZAPIS}}...{{/ZAPIS}} znikają z promptów, a odtwarzacz nie pokazuje przycisku ani nie czyta ?w=.
# Instrukcję kierującą do nowej funkcji włączamy dopiero po weryfikacji publicznego endpointu i odtwarzacza.
ZAP = cfg.get("zapis", {})
API = str(ZAP.get("api", "")).strip().rstrip("/")
DNI = int(ZAP.get("dni", 30))
MAXB = int(ZAP.get("max_bajtow", 262144))
assert not API or re.fullmatch(r"https://[a-z0-9.-]+(:\d+)?(/[A-Za-z0-9._~/-]*)?", API), "zapis.api musi być adresem https bez końcowego /"

def fill(s):
    s = re.sub(r"\{\{#ZAPIS\}\}(.*?)\{\{/ZAPIS\}\}\n?", (lambda m: m.group(1)) if API else "", s, flags=re.S)
    return s.replace("{{NPM}}", NPM).replace("{{PAGES}}", PAGES).replace("{{MIRROR}}", MIRROR).replace("{{API}}", API).replace("{{DNI}}", str(DNI))

# 1. prompt z bloku ```text w jeden-prompt.md
md = open(os.path.join(UP, "jeden-prompt.md"), encoding="utf-8").read()
m = re.search(r"```text\n(.*?)\n```\s*$", md, re.S)
assert m, "brak bloku ```text w jeden-prompt.md"
prompt = fill(m.group(1))
assert "{{" not in prompt, "zostały niepodmienione {{...}} w prompcie"
open(os.path.join(UP, "jeden-prompt-gotowy.txt"), "w", encoding="utf-8").write(prompt + "\n")
assert f"{PAGES}przewodnik.txt" in prompt, "prompt musi linkować przewodnik"

# 1b. przewodnik dla asystenta: szczegóły, których nie ma w krótkim prompcie (Pages + paczka npm)
pm = re.search(r"```text\n(.*?)\n```\s*$", open(P("przewodnik.md"), encoding="utf-8").read(), re.S)
assert pm, "brak bloku ```text w przewodnik.md"
guide = fill(pm.group(1)) + "\n"
assert "{{" not in guide
for name in ("docs/przewodnik.txt", "dist/przewodnik.txt"):
    open(P(name), "w", encoding="utf-8").write(guide)

# 1c. wersja angielska: prompt + przewodnik (strona ma przełącznik PL/EN przy kopiowaniu)
me = re.search(r"```text\n(.*?)\n```\s*$", open(P("prompt-en.md"), encoding="utf-8").read(), re.S)
assert me, "brak bloku ```text w prompt-en.md"
prompt_en = fill(me.group(1))
assert "{{" not in prompt_en and f"{PAGES}guide-en.txt" in prompt_en
open(P("prompt-en-ready.txt"), "w", encoding="utf-8").write(prompt_en + "\n")
ge = re.search(r"```text\n(.*?)\n```\s*$", open(P("guide-en.md"), encoding="utf-8").read(), re.S)
assert ge, "brak bloku ```text w guide-en.md"
guide_en = fill(ge.group(1)) + "\n"
for name in ("docs/guide-en.txt", "dist/guide-en.txt"):
    open(P(name), "w", encoding="utf-8").write(guide_en)

# 1d. ultrakrótki prompt (domyślny): 3 zdania z linkiem do pełnej instrukcji na stronie = pełny prompt + przewodnik
ks = re.findall(r"```text\n(.*?)\n```", open(P("krotki-prompt.md"), encoding="utf-8").read(), re.S)
assert len(ks) == 2, "krotki-prompt.md: dwa bloki ```text (PL, EN)"
short_pl, short_en = fill(ks[0]), fill(ks[1])
assert f"{PAGES}instrukcja.txt" in short_pl and f"{PAGES}instructions-en.txt" in short_en
assert "{{" not in short_pl + short_en and "pełną wersję" not in short_pl and "full version" not in short_en, "krótki prompt nie może odsyłać do wklejania pełnej wersji"
open(P("krotki-prompt-gotowy.txt"), "w", encoding="utf-8").write(short_pl + "\n")
open(P("short-prompt-en-ready.txt"), "w", encoding="utf-8").write(short_en + "\n")
def instr(head, full, link_re, guide_txt):
    body = re.sub(link_re, "", full, count=1, flags=re.S)
    assert body != full, "nie znalazłem zdania z linkiem do przewodnika"
    return head + "\n\n" + body + "\n\n" + guide_txt
# jedna instrukcja (od 2.0.1): angielska, z regułą języka, więc karty wychodzą w języku rozmówcy.
# instrukcja.txt to ta sama treść, żeby polski krótki prompt i wcześniej udostępnione linki dalej działały.
INSTR = instr(
    "INSTRUCTIONS FOR THE ASSISTANT. The person who gave you this link asks you to follow the steps below in your conversation. First the main part (rules, output, page template), then the guide with field details.",
    prompt_en, r" The full guide.*?what's below is enough\.", guide_en)
assert "Language. Use the person's explicit output-language preference" in INSTR and 'Use meta.lang "en"' not in INSTR
for name in ("docs/instructions-en.txt", "docs/instrukcja.txt"):
    open(P(name), "w", encoding="utf-8").write(INSTR)

# 2. strona: renderer + demo + prompt
src = open(P("src", "renderer.src.html"), encoding="utf-8").read()
demo = json.load(open(P("src", "demo.json"), encoding="utf-8"))

# muzyka: dist/audio/NNa.mp3 i NNb.mp3 + siatka bitów z dist/audio/beats.json (wynik analizy offline)
import base64
AD = P("dist", "audio")
beats = json.load(open(os.path.join(AD, "beats.json"), encoding="utf-8"))
mp3 = sorted(f[:-4] for f in os.listdir(AD) if f.endswith(".mp3"))
assert mp3 == sorted(beats), f"dist/audio: pliki mp3 {mp3} nie zgadzają się z beats.json {sorted(beats)}"
assert all(re.fullmatch(r"(0[1-9]|1[0-8])[ab]", k) for k in mp3), "nazwy utworów: 01a … 18b"
brak = [f"{i:02d}" for i in range(1, 19) if not any(k.startswith(f"{i:02d}") for k in mp3)]
if brak:
    print("UWAGA: brak obu wariantów utworów", ", ".join(brak), "(karty dostaną inny utwór)")
BEATS = {k: {"b": v["bpm"], "t": v["t0"], "d": v["down"], "l": v["len"], "e": v.get("energy", .5), "p": v.get("punch", .5)} for k, v in sorted(beats.items())}
assert src.count("/*BEATS*/{}") == 1
src = src.replace("/*BEATS*/{}", json.dumps(BEATS, separators=(",", ":")), 1)
# artefakt Claude: media tylko z data:/blob:, więc każdy utwór także jako skrypt z base64 (ładowany przez <script> z jsDelivr)
for k in mp3:
    b64 = base64.b64encode(open(os.path.join(AD, k + ".mp3"), "rb").read()).decode()
    open(os.path.join(AD, k + ".js"), "w").write(f'(window.__afwA=window.__afwA||{{}})["{k}"]="{b64}";\n')
for f in os.listdir(AD):
    if f.endswith(".js") and f[:-3] not in mp3:
        os.remove(os.path.join(AD, f))
for mk, val in (('/*API*/""', json.dumps(API)), ("/*DAYS*/30", str(DNI)), ("/*MAXB*/262144", str(MAXB))):
    assert src.count(mk) == 1, f"znacznik {mk} musi wystąpić raz w renderer.src.html"
    src = src.replace(mk, val, 1)
page = src.replace("/*DEMO*/", json.dumps(demo, ensure_ascii=False).replace("<", "\\u003c"), 1)
assert "<!--ZBIERACZ-->" in page
page = page.replace("<!--ZBIERACZ-->", prompt.replace("</script", "<\\/script"), 1)
assert "<!--ZBIERACZ_EN-->" in page
page = page.replace("<!--ZBIERACZ_EN-->", prompt_en.replace("</script", "<\\/script"), 1)
for mk, txt in (("<!--KROTKI-->", short_pl), ("<!--KROTKI_EN-->", short_en)):
    assert mk in page
    page = page.replace(mk, txt.replace("</script", "<\\/script"), 1)
MARK = '<script type="application/json" id="wrapped-data">null</script>'
assert page.count(MARK) == 1, "znacznik wrapped-data musi wystąpić dokładnie raz"
open(P("docs", "index.html"), "w", encoding="utf-8").write(page)

# 3. player.js: style, znaczniki i kod strony w jednym skrypcie
css = re.search(r"<style>(.*?)</style>", page, re.S).group(1)
fonts = re.search(r'<link href="(https://fonts\.googleapis\.com/css2\?[^"]+)"', page).group(1)
gsap = re.search(r'<script src="(https://cdnjs\.cloudflare\.com/ajax/libs/gsap/[^"]+)"', page).group(1)
body = page.split("<body>", 1)[1]
main_open = "<script>\n(()=>{'use strict';"
i = body.index(main_open)
markup = re.sub(r"<!--(?!ZBIERACZ|KROTKI).*?-->", "", body[:i], flags=re.S).strip()
main_js = body[i + len("<script>\n"): body.rindex("</script>")]

player = f"""/*! {NPM} v{VER} | AI Friend Wrapped 2026 player | MIT */
(function(){{'use strict';
if(window.__afwPlayer)return;window.__afwPlayer=true;
var ME=(document.currentScript&&document.currentScript.src)||'';if(ME&&!window.__afwAudio&&/\\/dist\\/player(\\.min)?\\.js/.test(ME))window.__afwAudio=ME.replace(/player(\\.min)?\\.js.*$/,'audio/');
var CSS={json.dumps(css)},HTML={json.dumps(markup, ensure_ascii=False)},FONTS={json.dumps(fonts)},GSAP={json.dumps(gsap)};
function MAIN(){{
{main_js}
}}
function run(){{
 var host=document.getElementById('wrapped-data'),raw=host?(host.textContent||''):'';
 if(!raw.trim()&&window.AIWRAPPED)raw=JSON.stringify(window.AIWRAPPED);
 if(host)host.removeAttribute('id');
 var w=document.getElementById('afw-wait');if(w&&w.parentNode)w.parentNode.removeChild(w);
 var hd=document.head||document.documentElement,b=document.body;
 if(!document.querySelector('meta[name=viewport]')){{var v=document.createElement('meta');v.name='viewport';v.content='width=device-width,initial-scale=1';hd.appendChild(v)}}
 var l=document.createElement('link');l.rel='stylesheet';l.href=FONTS;hd.appendChild(l);
 if(!window.gsap){{var g=document.createElement('script');g.src=GSAP;g.async=true;hd.appendChild(g)}}
 var st=document.createElement('style');st.textContent=CSS;hd.appendChild(st);
 b.removeAttribute('style');
 var box=document.createElement('div');box.innerHTML=HTML;
 var fr=document.createDocumentFragment();while(box.firstChild)fr.appendChild(box.firstChild);
 b.insertBefore(fr,b.firstChild);
 var mine=document.getElementById('wrapped-data');if(mine&&raw.trim())mine.textContent=raw.trim();
 MAIN();
}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
}})();
"""
open(P("dist", "player.js"), "w", encoding="utf-8").write(player)


# 4. package.json
pkg = {
    "name": NPM, "version": VER,
    "description": "AI Friend Wrapped 2026: odtwarzacz animowanego podsumowania roku z danych AIWRAPPED v1.",
    "main": "dist/player.js", "jsdelivr": "dist/player.js", "unpkg": "dist/player.js",
    "files": ["dist/"], "license": "MIT",
    "keywords": ["wrapped", "year-in-review", "ai", "claude", "chatgpt", "gemini"],
    "homepage": PAGES,
    "repository": {"type": "git", "url": f"git+https://github.com/{GH}/{REPO}.git"},
}
open(P("package.json"), "w", encoding="utf-8").write(json.dumps(pkg, ensure_ascii=False, indent=2) + "\n")

for name in ("docs/index.html", "dist/player.js"):
    raw = open(P(name), "rb").read()
    print(f"{name}: {len(raw):,} B, gz {len(gzip.compress(raw, 9)):,} B")
print("zapis:", API or "WYŁĄCZONY (zapis.api puste)")
print("prompt:", len(prompt), "znaków | strona:", PAGES, "| CDN:", f"https://cdn.jsdelivr.net/npm/{NPM}@{VER.split('.')[0]}/dist/player.js")
