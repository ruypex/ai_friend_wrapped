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
if GH == "TWOJ-LOGIN":
    print("UWAGA: w ustawienia.json wpisz swój login GitHub (pole github), inaczej adresy będą zaślepką.")

def fill(s):
    return s.replace("{{NPM}}", NPM).replace("{{PAGES}}", PAGES)

# 1. prompt z bloku ```text w jeden-prompt.md
md = open(os.path.join(UP, "jeden-prompt.md"), encoding="utf-8").read()
m = re.search(r"```text\n(.*?)\n```\s*$", md, re.S)
assert m, "brak bloku ```text w jeden-prompt.md"
prompt = fill(m.group(1))
assert "{{" not in prompt, "zostały niepodmienione {{...}} w prompcie"
open(os.path.join(UP, "jeden-prompt-gotowy.txt"), "w", encoding="utf-8").write(prompt + "\n")

# 2. strona: renderer + demo + prompt
src = open(P("src", "renderer.src.html"), encoding="utf-8").read()
demo = json.load(open(P("src", "demo.json"), encoding="utf-8"))
page = src.replace("/*DEMO*/", json.dumps(demo, ensure_ascii=False).replace("<", "\\u003c"), 1)
assert "<!--ZBIERACZ-->" in page
page = page.replace("<!--ZBIERACZ-->", prompt.replace("</script", "<\\/script"), 1)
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
markup = re.sub(r"<!--(?!ZBIERACZ).*?-->", "", body[:i], flags=re.S).strip()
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

# muzyka: 15 instrumentali w dist/audio (publikowane w paczce npm, ładowane z jsDelivr)
mp3 = sorted(f for f in os.listdir(P("dist", "audio")) if f.endswith(".mp3"))
assert mp3 == [f"{i:02d}.mp3" for i in range(1, 16)], "w dist/audio musi być 01.mp3 … 15.mp3"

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
print("prompt:", len(prompt), "znaków | strona:", PAGES, "| CDN:", f"https://cdn.jsdelivr.net/npm/{NPM}@{VER.split('.')[0]}/dist/player.js")
