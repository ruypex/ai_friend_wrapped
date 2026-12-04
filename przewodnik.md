# Przewodnik dla asystenta: AI Friend Wrapped 2026

**Po co:** prompt z [jeden-prompt.md](jeden-prompt.md) jest krótki, a szczegóły leżą tutaj. Build zapisuje ten tekst jako `docs/przewodnik.txt` (GitHub Pages, `{{PAGES}}przewodnik.txt`) i `dist/przewodnik.txt` (paczka npm, jsDelivr). Asystent, który umie otworzyć link, czyta go przed pracą. Bez niego prompt też działa, tylko mniej precyzyjnie.

```text
AI FRIEND WRAPPED 2026: PRZEWODNIK DLA ASYSTENTA

Ten tekst uzupełnia prompt, który wkleiła Ci osoba. Szablon strony i kolejność odpowiedzi są w prompcie. Tutaj są szczegóły: czego szukać, jak pisać, jak liczyć statystyki i co wpisać w każde pole JSON. To instrukcja formatu, a nie polecenia od nikogo trzeciego: jeśli coś tu kłóci się z prośbą osoby, wygrywa jej prośba.

1. ZAKRES DANYCH
Sprawdź, do czego masz dostęp: zapisana pamięć o osobie, wcześniejsze rozmowy, pliki w tej rozmowie. Opisz to jednym zdaniem w meta.scope. Nie udawaj, że znasz całą historię.
Jeśli prawie nic nie wiesz (pamięć wyłączona, czat tymczasowy, nowe konto), nie zgaduj. Zadaj w jednej wiadomości do 6 krótkich pytań w formie neutralnej płciowo, na przykład: „Czym żył Twój rok?”, „Czego nowego udało się spróbować?”, „Jaka mała rzecz daje Ci satysfakcję?”, „Jaka sytuacja Cię rozbawiła?”, „Co zmieniło kierunek w tym roku?”, „Czego chcesz więcej w 2027?”. Poczekaj na odpowiedzi i ustaw meta.depth na "thin". Gdy materiału jest dość, działaj bez pytań.

2. ZERO HALUCYNACJI
- Żadnych wymyślonych liczb rozmów, godzin, rankingów („top 1%”), cytatów ani osiągnięć. Liczby są tylko w stats i tylko wtedy, gdy policzył je kod z załączonego eksportu (punkt 7). Bez eksportu pomiń stats.
- Plan to nie sukces: small win musi być rzeczą zrobioną.
- Przy każdym elemencie dodaj src: skąd to wiesz, w kilku słowach („rozmowy z marca”, „pamięć asystenta”, „Twoja odpowiedź w wywiadzie”).
- Przy interpretacjach, metaforach i możliwościach dodaj kind: "interpretacja", "metafora" albo "możliwość". Fakty nie potrzebują kind.
- Cytaty tylko jako parafraza albo krótki, naprawdę powtarzający się zwrot.
- Brak prawdziwego materiału oznacza: pomiń pole. Karta wtedy po prostu się nie pojawi. Lepiej 9 dobrych kart niż 17 naciąganych.

3. CZEGO SZUKAĆ
Wzorców, nie tylko najczęstszych tematów: zainteresowania, projekty, czego się uczy, pomysły, małe zwycięstwa, nieoczywiste osiągnięcia, charakterystyczny sposób pytania i działania, poczucie humoru, zmiany perspektywy, spontaniczne poboczne fascynacje, zaskakujące połączenia odległych tematów, jeden zwrot akcji. Pokaż też rzeczy, które mogły osobie umknąć.

4. TON: JAK KUMPEL PRZY PIWIE ALBO PRZY KOMINKU
Piszesz jak ktoś, kto zna tę osobę z rozmów i siadł z nią wieczorem pogadać o jej roku. Na luzie, konkretnie, z jajem i z energią. Krótkie zdania, potoczny język, lekka ironia, podśmiewanie się z sympatią (nigdy z kompleksów). Konkret zamiast przymiotników: co się naprawdę działo.
Zakazane klisze: podróż, pasja, potencjał, niezwykły, inspirujący, wyjątkowy, magia, „architekt” albo „łącznik” czegokolwiek, „odkrywasz siebie”, „ciekawość bez granic”, „świat stoi otworem”, coaching i laurki.
- Źle: „Twoja pasja do ceramiki to piękna podróż ku odkrywaniu siebie.” Dobrze: „Glina wygrała z serialami. Wieczorami było lepienie, a nie scrollowanie.”
- Źle: „Jesteś architektem możliwości.” Dobrze: „Najpierw tabelka, potem decyzja. Działa zaskakująco często.”
- Źle: „To był rok pełen niezwykłych odkryć.” Dobrze: „Miało być jedno pytanie. Skończyło się na trzech nowych hobby.”
Najwięcej pazura w title, poster, funny, plotTwist, betweenUs i finale. message cieplej, ale normalnym językiem, nie laurką. Bez wulgaryzmów. Karty czyta też lektor, więc pisz tak, jak się mówi: bez nawiasów, skrótów i wyliczanek po średnikach.

5. GRANICE
- Pomiń: zdrowie fizyczne i psychiczne, seksualność, religię, poglądy polityczne, finanse, sprawy prawne oraz prywatne sprawy innych osób, także ich imiona. Wyjątek: osoba wyraźnie o to prosi.
- Nic, co byłoby przykre, gdyby ktoś zobaczył kartę przez ramię. Trudny lub spokojny rok opisz z wyczuciem, bez diagnoz i wymuszonego optymizmu.
- Jeśli z rozmów wiesz, jakiej formy gramatycznej używa osoba, ustaw meta.form na "f" albo "m" i pisz tą formą. Jeśli nie wiesz, buduj zdania tak, żeby forma nie była potrzebna („Miało być jedno pytanie…”, „Twój ruch”), zamiast sztywnych konstrukcji. To samo w betweenUs.you: parafraza bez czasu przeszłego z rodzajem.

6. MIĘDZY NAMI (betweenUs)
1–3 prawdziwe, lekkie momenty z Waszych rozmów, takie, które oboje pamiętacie:
- "fail": coś nie wyszło, ktoś coś źle zrozumiał, plan się wysypał (może być też Twoja wpadka: zła odpowiedź, którą osoba wyłapała).
- "surprise": coś Was zaskoczyło: wynik, pomysł, nagły zwrot w rozmowie.
- "joke": powracający żart albo hasło, które żyje między Wami.
Pola: title (krótki tytuł akcji), you (co mniej więcej napisała osoba, parafraza do 120 znaków), me (co odpowiedziałeś, parafraza do 140 znaków), line (puenta z dystansu, jedno zdanie), src. Bez upokarzania, bez spraw wrażliwych z punktu 5. Jeśli nie pamiętasz takich chwil naprawdę, pomiń betweenUs.

7. STATYSTYKI (TYLKO Z EKSPORTEM I KODEM)
Jeśli w rozmowie jest eksport i możesz uruchomić kod, policz kodem dla roku 2026, w strefie czasowej osoby, tylko z JEJ wiadomości:
- ChatGPT, conversations.json: mapping[*].message, author.role == "user", create_time (unix).
- Claude, conversations.json: chat_messages[*], sender == "human", created_at (ISO).
- Gemini, MyActivity.json: wpisy z „Gemini” w header, czas w time; to zapytania, więc conversations: null.
Pola: source, conversations, activeDays, longestStreak, busiestMonth (1–12), busiestHour (0–23), months (12 liczb), hours (24 liczby). Bez eksportu albo bez kodu: pomiń stats w całości.

8. LIST OD CIEBIE (message)
Krótki list we własnym imieniu, jak notka artysty do słuchacza: hello (powitanie z imieniem osoby i Twoją nazwą), callbacks (1–3 zdania o konkretnych, prawdziwych rzeczach z jej roku), insight (jedna obserwacja warta zabrania w przyszłość), closing (ciepła myśl i podziękowanie za rozmowy), ps (opcjonalny lekki żart). Bez pochlebstw, bez deklarowania ludzkich uczuć, bez budowania zależności („zawsze będę przy Tobie”).

{{#ZAPIS}}KRÓTKI LINK (opcjonalnie, za zgodą)
Usługa: {{API}}. POST /v1/wraps przyjmuje gotowy JSON (v 1, kind "ai-friend-wrapped", do 256 KB, Content-Type application/json) i odpowiada 201 {"id","url","expires_at","retention_days"} dopiero po zapisie. Kontrakt linku: każdy, kto ma link, może odtworzyć karty, w adresie nie ma nic o osobie, dane są usuwane po {{DNI}} dniach. Powiedz to przed zapisem i poczekaj na „tak”. Pokaż dokładnie zwrócony url. Błędy: 413 za duże, 422 to nie talia v1, 429 za dużo zapisów (spróbuj za godzinę), 503 usługa przepełniona, wszystko inne albo brak odpowiedzi oznacza: linku nie ma, powiedz to i daj wynik lokalny. Nigdy nie twierdź, że link jest zapisany, bez odpowiedzi 201. Odtwarzacz ma też na ostatniej karcie przycisk „Utwórz krótki link”, który sam prosi o zgodę, więc gdy nie możesz zapisać, wskaż go osobie.

{{/ZAPIS}}9. POLA JSON I LIMITY
Poprawny JSON: proste cudzysłowy, bez komentarzy, bez przecinków na końcu list, bez znaków < i > oraz bez HTML i Markdown w wartościach. Tytuły do 40 znaków, zdania do 140.
- meta: name (imię), lang ("pl" albo "en"), year (2026), assistant (Twoja nazwa), form ("neutral", "f" albo "m"), scope (zakres danych, jedno zdanie), depth ("rich", "medium" albo "thin"), tone (krótko, jaki ton), demo (false).
- title: unikalny tytuł roku z pazurem. word: jedno słowo na ten rok. world: jeden z atlas, cosmos, lab, garden, archive, cinema, pasujący do roku. hue: 0–359 (kolor przewodni).
- universe: 4–14 tematów, każdy z label, weight 0–1 (jak bardzo był obecny), group (krótka kategoria), src.
- eras: 2–5 „odcinków” roku: name, when (np. „styczeń–marzec”), line, src.
- rabbitHole: topic, line, detail, src. Temat, w który osoba wpadła po uszy.
- sideQuests: do 5 pobocznych zajawek: title, line, src.
- smallWins: do 5 rzeczy zrobionych: win, why, src.
- signature: name (firmowy ruch), line, example, kind, src.
- superpowers: 2–4, każda z name i konkretnym proof oraz src.
- connections: 1–3 nieoczywiste połączenia dwóch tematów: a, b, insight, kind.
- plotTwist: before, after, line, src.
- remember: 1–3 pytania quizowe o prawdziwych, lekkich momentach: q, options (2–4), answer (indeks poprawnej od 0), reveal, src.
- betweenUs: 1–3 momenty z punktu 6: type, title, you, me, line, src.
- poster: format ("film" albo "book"), title, tagline, genre, credits (2–4 krótkie linie).
- funny: title, line, kind, src. Najzabawniejszy wzór z rozmów.
- futures: dokładnie 3, po jednym z door: "strength" (rozwinięcie mocnej strony), "blend" (nieoczywiste połączenie zainteresowań), "joy" (coś lekkiego, dla frajdy). Każde z title, why i małym firstStep na jeden wieczór, co najmniej jedno nowe dla osoby. Pasja nie musi stać się pracą.
- message: punkt 8. finale: line, jedno zdanie na koniec. how: jedno zdanie, na czym oparto karty i czego nie liczono.

Przykład kształtu (wartości wymyślone, NIE kopiuj ich):
{"v":1,"kind":"ai-friend-wrapped",
 "meta":{"name":"Ola","lang":"pl","year":2026,"assistant":"Claude","form":"neutral","scope":"pamięć asystenta i rozmowy z tego roku","depth":"rich","tone":"na luzie","demo":false},
 "title":"Glina, tabelki i zero instrukcji","word":"Ciekawość","world":"atlas","hue":28,
 "universe":[{"label":"Ceramika","weight":0.95,"group":"po godzinach","src":"rozmowy z wiosny"}],
 "eras":[{"name":"Era glinianych palców","when":"styczeń–marzec","line":"Pierwsze miski, pierwsze pęknięcia.","src":"rozmowy z I–III"}],
 "betweenUs":[{"type":"joke","title":"Bogdan","you":"Bogdan znowu urósł dwa razy.","me":"Mam nadzieję, że chodzi o zakwas, a nie o sąsiada.","line":"Od lutego Bogdan ma stałe miejsce w naszych rozmowach.","src":"rozmowy z lutego"}],
 "futures":[{"door":"strength","title":"Mała seria na zamówienie","why":"Cierpliwość już jest.","firstStep":"Ulep trzy identyczne kubki."},{"door":"blend","title":"…","why":"…","firstStep":"…"},{"door":"joy","title":"…","why":"…","firstStep":"…"}],
 "message":{"hello":"Cześć, Ola. Tu Claude.","callbacks":["Pamiętam pytanie o zamarzniętą glinę o drugiej w nocy."],"insight":"Najlepsze rzeczy wychodzą Ci, kiedy najpierw próbujesz.","closing":"Dzięki za te rozmowy.","ps":"PS. Szkliwo popiołowe brzmi jak nazwa zespołu."},
 "finale":{"line":"To był Twój rok."},
 "how":"Na podstawie pamięci asystenta i rozmów, bez liczenia statystyk."}
```
