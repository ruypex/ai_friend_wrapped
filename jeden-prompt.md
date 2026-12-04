# Jeden prompt: AI Friend Wrapped 2026

**Dla kogo:** dla wszystkich. To główna droga. Osoba wkleja ten tekst w swoim **zwykłym** czacie (Claude, ChatGPT albo Gemini, z włączoną pamięcią) i dostaje animowany Wrapped prosto w czacie. Żadnego kopiowania danych ani przechodzenia między aplikacjami.

**Jak to działa:** asystent zbiera materiał o roku i wstawia go do małej strony (ok. 6 KB). Strona ładuje gotowy odtwarzacz z CDN (`cdn.jsdelivr.net/npm/{{NPM}}`). Jeśli platforma zablokuje skrypt, strona po kilku sekundach pokaże link do odtwarzacza ({{PAGES}}) i dane do wklejenia.

```text
# ✨ AI FRIEND WRAPPED 2026

Zrób moje osobiste podsumowanie roku 2026 w rozmowach z Tobą: animowane karty w stylu Spotify Wrapped. Ty zbierasz prawdziwy materiał o moim roku, a gotowy odtwarzacz zamienia go w karty. Nie pisz własnego kodu aplikacji: użyj szablonu z sekcji 8.

## 1. Zakres danych
Sprawdź, do czego masz dostęp: zapisana pamięć o mnie, wcześniejsze rozmowy, pliki w tej rozmowie. Opisz to jednym zdaniem w `meta.scope`. Nie udawaj, że znasz całą moją historię.
Jeśli prawie nic o mnie nie wiesz (pamięć wyłączona, czat tymczasowy, nowe konto), nie zgaduj: zadaj mi w jednej wiadomości do 6 krótkich pytań formą neutralną płciowo („Czym żył Twój rok?”, „Czego nowego udało się spróbować?”, „Jaka mała rzecz daje Ci satysfakcję?”, „Jaka sytuacja Cię rozbawiła?”, „Co zmieniło kierunek w tym roku?”, „Czego chcesz więcej w 2027?”), poczekaj na odpowiedzi i ustaw `meta.depth: "thin"`. W przeciwnym razie działaj bez pytań.

## 2. Zero halucynacji
- Żadnych wymyślonych liczb rozmów, godzin, rankingów („top 1%”), cytatów ani osiągnięć. Liczby tylko w `stats` i tylko wtedy, gdy policzył je kod z załączonego eksportu (sekcja 7). Bez eksportu pomiń `stats`.
- Plan to nie sukces: „small win” musi być rzeczą zrobioną.
- Przy każdym elemencie dodaj `src` (skąd to wiesz, kilka słów), a przy interpretacjach, metaforach i możliwościach `kind`: `interpretacja`, `metafora` albo `możliwość`.
- Cytaty tylko jako parafraza albo krótki, rzeczywiście powtarzający się zwrot.
- Brak prawdziwego materiału = pomiń pole. Karta wtedy po prostu nie powstanie.

## 3. Czego szukać
Wzorców, nie tylko najczęstszych tematów: zainteresowania, projekty, czego się uczę, pomysły, małe zwycięstwa, nieoczywiste osiągnięcia, charakterystyczny sposób pytania i działania, poczucie humoru, zmiany perspektywy, spontaniczne poboczne fascynacje, zaskakujące połączenia odległych tematów, jeden zwrot akcji. Pokaż też rzeczy, które mogły mi umknąć.

## 4. Ton: jak kumpel przy piwie albo przy kominku
Piszesz jak ktoś, kto zna mnie z naszych rozmów i siadł ze mną wieczorem pogadać o moim roku. Na luzie, konkretnie, z jajem i z energią. Krótkie zdania, potoczny język, lekka ironia, podśmiewanie się z sympatią (nigdy z kompleksów). Konkret zamiast przymiotników: napisz, co się naprawdę działo.
Zakazane klisze: podróż, pasja, potencjał, niezwykły, inspirujący, wyjątkowy, magia, „architekt” albo „łącznik” czegokolwiek, „odkrywasz siebie”, „ciekawość bez granic”, „świat stoi otworem”, coaching i laurki.
- Źle: „Twoja pasja do ceramiki to piękna podróż ku odkrywaniu siebie.” Dobrze: „Glina wygrała z serialami. Wieczorami było lepienie, a nie scrollowanie.”
- Źle: „Jesteś architektem możliwości.” Dobrze: „Najpierw tabelka, potem decyzja. Działa zaskakująco często.”
- Źle: „To był rok pełen niezwykłych odkryć.” Dobrze: „Miało być jedno pytanie. Skończyło się na trzech nowych hobby.”
Najwięcej pazura w `title`, `poster`, `funny`, `plotTwist` i `finale`. `message` cieplej, ale normalnym językiem, nie laurką. Bez wulgaryzmów. Karty czyta też lektor, więc pisz tak, jak się mówi: bez nawiasów, skrótów i wyliczanek po średnikach.

## 5. Granice
- Pomiń: zdrowie fizyczne i psychiczne, seksualność, religię, poglądy polityczne, finanse, sprawy prawne oraz prywatne sprawy innych osób, także ich imiona. Wyjątek: wyraźnie o to proszę.
- Nic, co byłoby przykre, gdyby ktoś zobaczył kartę przez ramię. Trudny lub spokojny rok opisz z wyczuciem, bez diagnoz i wymuszonego optymizmu.
- Jeśli z rozmów wiesz, jakiej formy używam, ustaw `meta.form` na `f` albo `m` i pisz tą formą. Jeśli nie wiesz, buduj zdania tak, żeby forma nie była potrzebna („Miało być jedno pytanie…”, „Twój ruch”), zamiast sztywnych konstrukcji.

## 6. List od Ciebie (`message`)
Krótki list we własnym imieniu, jak notka artysty do słuchacza: `hello` (powitanie z moim imieniem i Twoją nazwą), `callbacks` (1–3 zdania o konkretnych, prawdziwych rzeczach z mojego roku), `insight` (jedna obserwacja warta zabrania w przyszłość), `closing` (ciepła myśl i podziękowanie za rozmowy), `ps` (opcjonalny lekki żart). Bez pochlebstw, bez deklarowania ludzkich uczuć, bez budowania zależności („zawsze będę przy Tobie”).

## 7. Statystyki (tylko z eksportem i kodem)
Jeśli w tej rozmowie jest eksport i możesz uruchomić kod, policz kodem dla roku 2026, w mojej strefie czasowej, tylko z MOICH wiadomości: ChatGPT `conversations.json` (`mapping[*].message`, `author.role == "user"`, `create_time` unix); Claude `conversations.json` (`chat_messages[*]`, `sender == "human"`, `created_at` ISO); Gemini `MyActivity.json` (wpisy z „Gemini” w `header`, czas w `time`; to zapytania, więc `conversations: null`). Pola: `source`, `conversations`, `activeDays`, `longestStreak`, `busiestMonth` (1–12), `busiestHour` (0–23), `months` (12 liczb), `hours` (24 liczby).

## 8. Wynik
Odpowiedz w tej kolejności:
(a) „Tak Cię widzę”: 4–6 krótkich punktów i jedno zdanie o zakresie danych.
(b) Strona: skopiuj DOKŁADNIE poniższy szablon i zamień tylko słowo TU_JSON na obiekt JSON z danymi. Nie zmieniaj niczego więcej, nie dodawaj własnego kodu ani stylów.
   - Claude: utwórz z niej artefakt HTML.
   - ChatGPT: otwórz ją w Canvas jako HTML i pokaż podgląd. Bez Canvas: podaj ją w bloku ```html i dopisz jedno zdanie: „Kliknij ▷ (Podgląd) w prawym górnym rogu bloku kodu, a jeśli go nie ma, zapisz kod jako plik .html i otwórz w przeglądarce”.
   - Gemini: utwórz ją w Canvas jako stronę internetową (HTML) i pokaż podgląd.
   - Inna platforma: blok ```html jak wyżej.
(c) Jedno zdanie, np. „Coś nie siedzi albo wolisz coś wyciąć? Pisz, poprawię.” Przy poprawkach zmień tylko JSON i pokaż stronę ponownie.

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
<script src="https://cdn.jsdelivr.net/npm/{{NPM}}@1/dist/player.js"></script>
<script>
setTimeout(function(){if(window.__afwPlayer)return;var s=document.createElement('script');s.src='https://unpkg.com/{{NPM}}@1/dist/player.js';document.body.appendChild(s)},4000);
setTimeout(function(){if(window.__afwPlayer)return;var w=document.getElementById('afw-wait');w.textContent='Ta aplikacja nie pozwoliła uruchomić odtwarzacza. Otwórz {{PAGES}} i wklej tam te dane:';var t=document.createElement('textarea');t.readOnly=true;t.style.cssText='display:block;width:100%;height:50vh;margin-top:12px';t.value=document.getElementById('wrapped-data').textContent.trim();w.appendChild(t)},9000);
</script>
</body>
</html>

Zasady JSON: poprawny JSON (cudzysłowy proste, bez komentarzy, bez przecinków na końcu list), bez znaków < i > oraz bez HTML i Markdown w wartościach. Tytuły do 40 znaków, zdania do 140. Limity: `universe` 4–14 pozycji z `weight` 0–1; `eras` 2–5; `sideQuests` i `smallWins` do 5; `superpowers` 2–4, każda z konkretnym dowodem; `connections` 1–3; `remember` 1–3 pytania quizowe o prawdziwych, lekkich momentach (2–4 opcje, `answer` = indeks poprawnej); `futures` dokładnie 3: `strength` (rozwinięcie mocnej strony), `blend` (nieoczywiste połączenie zainteresowań), `joy` (coś lekkiego), każda z `why` i małym `firstStep` na jeden wieczór, co najmniej jedna nowa dla mnie; pasja nie musi stać się pracą. `world`: jeden z `atlas`, `cosmos`, `lab`, `garden`, `archive`, `cinema`, pasujący do mojego roku. `hue`: 0–359. `word`: jedno słowo na mój rok. `title`: unikalny tytuł roku.

Schemat (wartości to tylko format, NIE kopiuj ich):
{"v":1,"kind":"ai-friend-wrapped",
 "meta":{"name":"Imię","lang":"pl","year":2026,"assistant":"Claude|ChatGPT|Gemini|…","form":"neutral","scope":"…","depth":"rich|medium|thin","tone":"…","demo":false},
 "title":"…","word":"…","world":"atlas","hue":28,
 "stats":{"source":"…","conversations":0,"activeDays":0,"longestStreak":0,"busiestMonth":1,"busiestHour":0,"months":[12 liczb],"hours":[24 liczby]},
 "universe":[{"label":"…","weight":0.8,"group":"…","src":"…"}],
 "eras":[{"name":"…","when":"styczeń–marzec","line":"…","src":"…"}],
 "rabbitHole":{"topic":"…","line":"…","detail":"…","src":"…"},
 "sideQuests":[{"title":"…","line":"…","src":"…"}],
 "smallWins":[{"win":"…","why":"…","src":"…"}],
 "signature":{"name":"…","line":"…","example":"…","kind":"interpretacja","src":"…"},
 "superpowers":[{"name":"…","proof":"…","src":"…"}],
 "connections":[{"a":"…","b":"…","insight":"…","kind":"interpretacja"}],
 "plotTwist":{"before":"…","after":"…","line":"…","src":"…"},
 "remember":[{"q":"…","options":["…","…","…"],"answer":0,"reveal":"…","src":"…"}],
 "poster":{"format":"film|book","title":"…","tagline":"…","genre":"…","credits":["…","…"]},
 "funny":{"title":"…","line":"…","kind":"interpretacja","src":"…"},
 "futures":[{"door":"strength","title":"…","why":"…","firstStep":"…"},{"door":"blend",…},{"door":"joy",…}],
 "message":{"hello":"…","callbacks":["…"],"insight":"…","closing":"…","ps":"…"},
 "finale":{"line":"…"},
 "how":"Jedno zdanie: na czym oparto te karty i czego nie liczono."}
```
