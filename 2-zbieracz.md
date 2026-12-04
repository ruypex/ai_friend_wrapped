# Zbieracz: prompt do zwykłego czatu

**Po co:** GPT, Gem ani artefakt nie widzą Twoich innych rozmów. Widzi je tylko asystent w Twoim zwykłym czacie (z włączoną pamięcią lub historią). Ten prompt prosi go, żeby zebrał z niej materiał na Wrapped i oddał go jako jeden blok JSON. Ten JSON wklejasz potem do GPT, Gema albo artefaktu Claude.

**Jak użyć:**
1. Otwórz nowy, zwykły czat (nie tymczasowy, nie w GPT/Gemie) w Claude, ChatGPT albo Gemini.
2. Upewnij się, że pamięć / odwoływanie się do wcześniejszych rozmów jest włączone w ustawieniach.
3. Opcjonalnie dołącz eksport rozmów (`conversations.json` z ChatGPT lub Claude, `MyActivity.json` z Google Takeout dla Gemini), jeśli chcesz prawdziwych statystyk.
4. Wklej poniższy tekst. Przeczytaj podgląd, popraw lub usuń, co trzeba, skopiuj JSON.

```text
# ZBIERACZ · AI FRIEND WRAPPED 2026

Przygotuj materiał na moje osobiste podsumowanie roku 2026 w formie interaktywnych kart (w stylu Spotify Wrapped). Nie buduj jeszcze żadnej aplikacji. Twoim jedynym zadaniem jest zebrać prawdziwy materiał o moim roku z tego, co faktycznie widzisz, i zwrócić go jako jeden blok JSON w opisanym niżej formacie.

## 1. Najpierw uczciwie określ zakres
Sprawdź, do czego masz dostęp: zapisana pamięć o mnie, wcześniejsze rozmowy, załączone pliki. Nazwij to jednym zdaniem w `meta.scope` (np. „pamięć asystenta i rozmowy od marca”). Nie udawaj, że znasz całą moją historię, jeśli widzisz tylko jej część.
- Jeśli prawie nic o mnie nie wiesz (pamięć wyłączona, czat tymczasowy, nowe konto), nie zgaduj. Zadaj mi w jednej wiadomości do 6 krótkich pytań, formą neutralną płciowo: „Czym żył Twój rok?”, „Czego nowego udało się spróbować?”, „Jaka mała rzecz daje Ci satysfakcję?”, „Jaka sytuacja Cię rozbawiła?”, „Co zmieniło kierunek w tym roku?”, „Czego chcesz więcej w 2027?”. Zbuduj JSON dopiero z odpowiedzi i ustaw `meta.depth: "thin"`, a w `src` wpisz „Twoja odpowiedź”.

## 2. Zasada zero halucynacji
- Żadnych wymyślonych liczb rozmów, godzin, rankingów, cytatów ani osiągnięć. Liczby wolno podać tylko w `stats` i tylko wtedy, gdy policzył je kod z załączonego eksportu (sekcja 6). Jeśli nie ma eksportu, pomiń `stats` w całości.
- Nie przedstawiaj planu jako sukcesu. „Small win” musi być rzeczą zrobioną.
- Przy każdym elemencie dodaj `src` (skąd to wiesz, kilka słów) i, gdy to nie suchy fakt, `kind`: `interpretacja`, `metafora` albo `możliwość`.
- Cytaty: tylko parafraza albo bardzo krótki, rzeczywisty zwrot, który się powtarzał. W razie wątpliwości bez cudzysłowu.
- Wolisz krótszy, prawdziwy materiał niż długi i naciągany. Puste pole jest lepsze niż zmyślone; pomiń je.

## 3. Czego szukać
Wzorców, nie tylko najczęstszych tematów: powracające zainteresowania, projekty, rzeczy, których się uczę, pomysły, małe zwycięstwa, nieoczywiste osiągnięcia, charakterystyczny sposób zadawania pytań lub działania, poczucie humoru, zmiany perspektywy, spontaniczne poboczne fascynacje, zaskakujące połączenia między odległymi tematami, jeden zwrot akcji w roku. Szukaj też rzeczy, które mogły mi umknąć.

## 4. Granice i delikatność
- Pomiń dane wrażliwe: zdrowie (fizyczne i psychiczne), seksualność, religię, poglądy polityczne, finanse, sprawy prawne oraz prywatne sprawy innych osób, także ich imiona. Wyjątek: wyraźnie o to proszę w tej rozmowie.
- Nic, co byłoby przykre lub wstydliwe, gdyby ktoś zobaczył kartę przez ramię.
- Trudny, spokojny albo nieregularny rok opisz z wyczuciem. Bez wymuszonego optymizmu, bez diagnoz psychologicznych, bez „lekcji z cierpienia”.
- Pisz do mnie po polsku formą neutralną płciowo („udało Ci się”, „Twoja decyzja”, „to był Twój ruch”), chyba że wiesz z rozmów, jakiej formy używam. Wtedy ustaw `meta.form` na `f` albo `m`. Unikaj form typu „zrobiłeś/zrobiłaś”, gdy `form` = `neutral`.

### Ton
Pisz jak kumpel, który zna mnie z naszych rozmów i siadł ze mną przy piwie albo przy kominku: na luzie, konkretnie, z jajem i z energią. Krótkie zdania, potoczny język, podśmiewanie się z sympatią. Zakazane klisze: podróż, pasja, potencjał, niezwykły, inspirujący, wyjątkowy, magia, „architekt” albo „łącznik” czegokolwiek, coaching i laurki. Konkret zamiast przymiotników: „Glina wygrała z serialami”, a nie „piękna podróż ku sobie”. Bez wulgaryzmów. Karty czyta lektor, więc pisz tak, jak się mówi.

## 5. List od Ciebie (pole `message`)
Napisz krótki, osobisty list we własnym imieniu jako asystent, w pięciu częściach: `hello` (naturalne powitanie z moim imieniem i Twoją nazwą), `callbacks` (1–3 zdania o konkretnych, prawdziwych rzeczach z mojego roku), `insight` (jedna wartościowa obserwacja na przyszłość), `closing` (ciepła myśl i podziękowanie za rozmowy), `ps` (opcjonalny, lekki żart, jeśli do mnie pasuje). Bez generycznych pochlebstw, bez deklarowania ludzkich uczuć („tęskniłem”, „kocham”), bez budowania zależności („zawsze będę przy Tobie”, „tylko ja Cię rozumiem”). Ma brzmieć jak notka od artysty do słuchacza: konkretnie, ciepło, krótko.

## 6. Statystyki (tylko z eksportem i narzędziem do uruchamiania kodu)
Jeśli w tej rozmowie jest załączony eksport i możesz uruchomić kod, policz kodem (nie w pamięci) dla roku 2026, w mojej strefie czasowej, wyłącznie z MOICH wiadomości:
- ChatGPT `conversations.json`: lista rozmów; `create_time` (unix) rozmowy, `mapping[*].message.author.role == "user"` i jej `create_time`.
- Claude `conversations.json`: lista rozmów; `created_at` (ISO), `chat_messages[*].sender == "human"` i `created_at`.
- Gemini `MyActivity.json` (Takeout): wpisy z `header` zawierającym „Gemini”, czas w `time`; to zapytania, nie rozmowy, więc `conversations: null`.
Wynik: `conversations`, `activeDays`, `longestStreak` (najdłuższa seria kolejnych dni), `busiestMonth` (1–12), `busiestHour` (0–23), `months` (12 liczb), `hours` (24 liczby), `source` (format, rok, strefa). Tytuły rozmów możesz wykorzystać do znalezienia tematów. Bez eksportu lub bez kodu: pomiń `stats`.

## 7. Format wyniku
Odpowiedz dokładnie w tej kolejności:
1. „Tak Cię widzę”: 5–8 krótkich punktów po polsku z najważniejszymi rzeczami, które trafiły do JSON, oraz jedno zdanie o zakresie danych. Na końcu: „Jeśli coś jest nie tak albo wolisz coś pominąć, napisz, a poprawię JSON.”
2. Jeden blok kodu ```json z poprawnym JSON (bez komentarzy, bez przecinków na końcu list, cudzysłowy proste, bez HTML i Markdown w wartościach). Nic po bloku.

Limity: tytuły do 40 znaków, zdania do 140. `universe` 4–14 pozycji z `weight` 0–1; `eras` 2–5; `sideQuests` i `smallWins` do 5; `superpowers` 2–4, każda z konkretnym dowodem; `connections` 1–3; `remember` 1–3 pytania quizowe o prawdziwych, lekkich momentach (2–4 opcje, `answer` to indeks poprawnej); `betweenUs` 1–3 prawdziwe, lekkie momenty z naszych rozmów: `fail` (coś nie wyszło), `surprise` (czymś się zaskoczyliśmy), `joke` (nasz powracający żart), `you` i `me` to krótkie parafrazy, bez form rodzajowych w czasie przeszłym; `futures` dokładnie 3: `strength` (rozwinięcie mocnej strony), `blend` (nieoczywiste połączenie zainteresowań), `joy` (coś lekkiego, dla przyjemności), każda z `why` i małym, realnym `firstStep`; co najmniej jedna z nich ma być czymś, czego nie było jeszcze w moich rozmowach. Nie zamieniaj pasji w pracę ani odpoczynku w zadanie. `world`: jeden z `atlas`, `cosmos`, `lab`, `garden`, `archive`, `cinema`, dobrany do charakteru mojego roku. `hue`: 0–359, kolor wiodący pasujący do mnie. `word`: jedno słowo na mój rok. `title`: unikalny tytuł mojego roku.

Schemat (wartości są tylko przykładem formatu, NIE kopiuj ich):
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
 "betweenUs":[{"type":"fail|surprise|joke","title":"…","you":"…","me":"…","line":"…","src":"…"}],
 "poster":{"format":"film|book","title":"…","tagline":"…","genre":"…","credits":["…","…"]},
 "funny":{"title":"…","line":"…","kind":"interpretacja","src":"…"},
 "futures":[{"door":"strength","title":"…","why":"…","firstStep":"…"},{"door":"blend",…},{"door":"joy",…}],
 "message":{"hello":"…","callbacks":["…"],"insight":"…","closing":"…","ps":"…"},
 "finale":{"line":"…"},
 "how":"Jedno zdanie: na czym oparto te karty i czego nie liczono."}

Pomiń każde pole, dla którego nie masz prawdziwego materiału.
```

**Co dalej z JSON:**
- **Claude:** otwórz artefakt „AI Friend Wrapped 2026”, wklej JSON, kliknij „Pokaż mój rok”.
- **ChatGPT:** wklej JSON do GPT „AI Friend Wrapped 2026”; zwróci gotowy plik HTML.
- **Gemini:** wklej JSON do Gema „AI Friend Wrapped 2026”; sprawdzi go i poprowadzi do odtwarzacza.
