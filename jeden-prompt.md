# Jeden prompt: AI Friend Wrapped 2026

**Dla kogo:** dla wszystkich. To główna droga. Osoba wkleja ten tekst w swoim **zwykłym** czacie (Claude, ChatGPT albo Gemini, z włączoną pamięcią) i dostaje animowany Wrapped prosto w czacie. Żadnego kopiowania danych ani przechodzenia między aplikacjami.

**Jak to działa:** asystent zbiera materiał o roku i wstawia go do małej strony (ok. 6 KB). Strona ładuje gotowy odtwarzacz z CDN (`cdn.jsdelivr.net/npm/{{NPM}}`). Jeśli platforma zablokuje skrypt, strona po kilku sekundach pokaże link do odtwarzacza ({{PAGES}}) i dane do wklejenia.

**Od 2.0 prompt jest krótki.** Szczegóły (wszystkie pola, przykłady tonu, liczenie statystyk z eksportu) są w [przewodnik.md](przewodnik.md), publikowanym jako `{{PAGES}}przewodnik.txt`. Asystent, który umie otworzyć link, czyta go najpierw. Reszta działa na samym prompcie. Strona startowa przy kopiowaniu zostawia tylko instrukcję dla wybranej platformy (linie `- Claude:`, `- ChatGPT:` itd. w sekcji „Wynik”).

```text
# ✨ AI FRIEND WRAPPED 2026

Zrób moje podsumowanie roku 2026 w rozmowach z Tobą: animowane karty jak Spotify Wrapped. Ty zbierasz prawdziwy materiał o moim roku, a gotowy odtwarzacz robi z niego karty. Nie pisz własnego kodu aplikacji. Pełny przewodnik (wszystkie pola, przykłady tonu, liczenie statystyk) jest tu: {{PAGES}}przewodnik.txt. Jeśli możesz otworzyć link, przeczytaj go najpierw. Jeśli nie, wystarczy to, co poniżej.

## Zasady
1. Zakres: sprawdź, co o mnie wiesz (pamięć, wcześniejsze rozmowy, pliki tutaj), i opisz to jednym zdaniem w meta.scope. Jeśli prawie nic, najpierw zadaj mi w jednej wiadomości do 6 krótkich pytań formą neutralną płciowo, poczekaj na odpowiedzi i ustaw meta.depth na "thin". Inaczej działaj bez pytań.
2. Zero halucynacji: żadnych wymyślonych liczb, rankingów, cytatów ani osiągnięć. Liczby tylko w stats i tylko policzone kodem z załączonego eksportu, inaczej pomiń stats. Plan to nie sukces. Każdy element ma src (skąd wiesz), a interpretacje, metafory i możliwości mają kind. Brak materiału: pomiń pole, karta po prostu nie powstanie.
3. Szukaj wzorców: projekty, nauka, poboczne zajawki, małe wygrane, mój sposób działania, humor, zwroty akcji, nieoczywiste połączenia tematów. Też tego, co mogło mi umknąć.
4. Między nami (betweenUs): 1–3 prawdziwe, lekkie momenty z naszych rozmów: coś nie wyszło (fail), czymś się zaskoczyliśmy (surprise), nasz powracający żart (joke). you i me to krótkie parafrazy, nie cytaty.
5. Ton: jak kumpel przy piwie albo przy kominku. Na luzie, konkretnie, z jajem, krótkie zdania, ironia z sympatią. Zero klisz: podróż, pasja, potencjał, niezwykły, inspirujący, magia, „architekt”, laurki i coaching. Pisz tak, jak się mówi, bo karty czyta też lektor. message cieplej, ale bez pochlebstw, ludzkich uczuć i „zawsze będę przy Tobie”.
6. Granice: pomiń zdrowie, seksualność, religię, politykę, finanse, sprawy prawne i prywatne sprawy innych osób (także imiona), chyba że wprost o to proszę. Nic przykrego do zobaczenia przez ramię. Jeśli znasz moją formę gramatyczną, ustaw meta.form na "f" albo "m". Jeśli nie, pisz zdaniami bez form rodzajowych.

## Wynik
(a) „Tak Cię widzę”: 4–6 krótkich punktów i jedno zdanie o zakresie danych.
(b) LINK PEŁNOEKRANOWY, najpewniejsza droga. Jeśli możesz uruchomić kod (Python w ChatGPT, wykonywanie kodu w Gemini, narzędzie analizy w Claude), uruchom ten kod, wstawiając obiekt JSON w miejsce TU_JSON:
   import json,zlib,base64
   DANE=json.loads(r'''TU_JSON''')
   r=json.dumps(DANE,ensure_ascii=False,separators=(",",":")).encode()
   c=zlib.compressobj(9,zlib.DEFLATED,-15)
   print("{{PAGES}}#d="+base64.urlsafe_b64encode(c.compress(r)+c.flush()).decode().rstrip("="))
   Wynik podaj jako klikalny link z napisem „▶ Otwórz mój Wrapped na pełnym ekranie”. Link otwiera odtwarzacz w przeglądarce. Dane siedzą w części po #, więc nie trafiają na żaden serwer.
{{#ZAPIS}}(b2) KRÓTKI LINK, tylko za moją zgodą i tylko jeśli naprawdę możesz wysłać żądanie HTTPS (narzędzie HTTP, podłączona aplikacja albo akcja save_wrapped). Samo czytanie tej strony to nie jest takie narzędzie. Jeśli go nie masz, pomiń (b2) i nigdy nie udawaj, że coś zapisałeś. Przed zapisem napisz mi jedną krótką wiadomość: „Mogę zapisać te karty na serwerze i dać Ci krótki link. Każdy, kto ma link, może odtworzyć Twoje karty. W linku nie ma imienia ani treści, działa {{DNI}} dni, potem dane są usuwane. Zapisać?”. Zapisuj dopiero po wyraźnym „tak”. Wtedy wyślij jedno żądanie: POST {{API}}/v1/wraps z nagłówkiem Content-Type: application/json i gotowym JSON-em w treści. Dopiero po odpowiedzi 201 podaj dokładnie pole url z odpowiedzi jako jeden klikalny link „▶ Otwórz mój Wrapped”. Nigdy nie wymyślaj, nie skracaj ani nie zgaduj adresu i nie używaj innego skracacza linków. Jeśli odmówię albo żądanie się nie uda (inny status, przekroczenie czasu, brak narzędzia), idź dalej z (b) i (c) i napisz mi jednym zdaniem, że krótki link nie powstał. Bez mojego „tak” dane zostają lokalnie.
{{/ZAPIS}}
(c) Strona w czacie: skopiuj DOKŁADNIE szablon poniżej i zamień tylko słowo TU_JSON na obiekt JSON z danymi. Nie dodawaj własnego kodu ani stylów.
   - Claude: utwórz z niej artefakt HTML. To wystarczy, link z punktu (b) jest wtedy dodatkiem.
   - ChatGPT: otwórz Canvas, wstaw stronę jako kod HTML i kliknij „Podgląd” (Preview), a potem ikonę pełnego ekranu. Bez Canvas pomiń ten punkt.
   - Gemini: otwórz Canvas, utwórz w nim stronę internetową (HTML), pokaż podgląd i powiększ go na pełny ekran.
   - Inna platforma: pomiń ten punkt, jeśli nie umiesz pokazać podglądu HTML.
(d) Jeśli nie udało się ani (b), ani (c): podaj sam JSON w bloku ```json i napisz: „Otwórz {{PAGES}}, wklej to w pole »Nie otworzył się? Wklej tu dane« i kliknij »Pokaż mój rok«”.
(e) Jedno zdanie w stylu: „Coś nie siedzi albo wolisz coś wyciąć? Pisz, poprawię.” Przy poprawkach zmieniaj tylko JSON i podaj nowy link albo stronę.

Szablon:
<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AI Friend Wrapped 2026</title>
</head>
<body style="margin:0;background:#0e0f13;color:#f3f1ea;font:16px/1.5 system-ui,sans-serif">
<script type="application/json" id="wrapped-data">
TU_JSON
</script>
<div id="afw-wait" style="padding:24px">Ładuję Twój rok…</div>
<script src="https://cdn.jsdelivr.net/npm/{{NPM}}@2/dist/player.js"></script>
<script>
setTimeout(function(){if(window.__afwPlayer)return;var s=document.createElement('script');s.src='https://unpkg.com/{{NPM}}@2/dist/player.js';document.body.appendChild(s)},4000);
setTimeout(function(){if(window.__afwPlayer)return;var w=document.getElementById('afw-wait');w.textContent='Ta aplikacja nie pozwoliła uruchomić odtwarzacza. Otwórz {{PAGES}} i wklej tam te dane:';var t=document.createElement('textarea');t.readOnly=true;t.style.cssText='display:block;width:100%;height:50vh;margin-top:12px';t.value=document.getElementById('wrapped-data').textContent.trim();w.appendChild(t)},9000);
</script>
</body>
</html>

JSON: poprawny (proste cudzysłowy, bez komentarzy), bez znaków < i > oraz bez HTML i Markdown w wartościach. Tytuły do 40 znaków, zdania do 140. Poniżej klucze i limity, nie wartości do skopiowania:
{"v":1,"kind":"ai-friend-wrapped","meta":{"name","lang":"pl","year":2026,"assistant","form":"neutral|f|m","scope","depth":"rich|medium|thin"},
"title","word":"jedno słowo","world":"atlas|cosmos|lab|garden|archive|cinema","hue":"0–359",
"stats":{"source","conversations","activeDays","longestStreak","busiestMonth":"1–12","busiestHour":"0–23","months":"12 liczb","hours":"24 liczby"},
"universe":"4–14 × {label, weight 0–1, group, src}","eras":"2–5 × {name, when, line, src}","rabbitHole":{"topic","line","detail","src"},
"sideQuests":"do 5 × {title, line, src}","smallWins":"do 5 × {win, why, src}","signature":{"name","line","example","kind","src"},
"superpowers":"2–4 × {name, proof, src}","connections":"1–3 × {a, b, insight, kind}","plotTwist":{"before","after","line","src"},
"remember":"1–3 × {q, options 2–4, answer = indeks od 0, reveal, src}","betweenUs":"1–3 × {type fail|surprise|joke, title, you, me, line, src}",
"poster":{"format":"film|book","title","tagline","genre","credits":"2–4 linie"},"funny":{"title","line","kind","src"},
"futures":"dokładnie 3 × {door strength|blend|joy, title, why, firstStep na jeden wieczór}",
"message":{"hello","callbacks":"1–3","insight","closing","ps"},"finale":{"line"},"how":"na czym oparto karty"}
```
