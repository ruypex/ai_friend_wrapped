# AI FRIEND WRAPPED 2026: prompt główny (poprawiony)

**Gdzie go wklejać:** w zwykłym czacie Claude, ChatGPT albo Gemini, z włączoną pamięcią / historią rozmów. To jedyne miejsce, gdzie asystent widzi Twój rok, więc ta wersja daje najbardziej osobisty wynik i najbardziej unikalny wygląd (każdy dostaje własny projekt). Wersja dla GPT, Gema i artefaktu Claude to osobne pliki.

## Co się zmieniło względem oryginału i dlaczego

| Problem w oryginale | Poprawka |
|---|---|
| Zakłada dostęp do „całej historii”. Pamięć asystenta to streszczenie i wybrane rozmowy, nie pełny zapis; w GPT i Gemach nie ma jej wcale. | Krok 0: asystent nazywa zakres danych, przy skąpej historii zadaje do 6 pytań. |
| „Zero halucynacji” bez mechanizmu. Modele chętnie piszą „347 rozmów”. | Liczby tylko z eksportu policzonego kodem. Każda karta ma `src` i „Skąd to wiemy?”. |
| Formy męskie („uczyłem”, „mogłem”, „rozważałem”). Przy publicznym udostępnieniu połowa osób dostaje prompt nie o sobie, a model kopiuje formy do kart. | Pierwsza osoba bez form rodzajowych, karty pisane formą neutralną. |
| Prawdziwe logo asystenta. Znak towarowy, a w artefakcie Claude zewnętrzne obrazy są blokowane; logo rysowane przez model wygląda jak podróbka. | Oryginalny symbol z matematyki (epicykle, krzywe parametryczne) i nazwa asystenta zwykłym tekstem. |
| Stack React + TS + Framer Motion + Tailwind + Rive/Lottie/Three.js. Różnie działa na trzech platformach; Rive/Lottie potrzebują plików z sieci (blokowane), Three.js jest ciężki. | Jeden plik HTML: vanilla JS + GSAP z CDN jako ulepszenie, Canvas 2D, SVG. Wskazówki per platforma. |
| Film/GIF jako preferencja. Czaty nie renderują wideo; model traci czas na obejścia. | Scena na Canvas jest podstawą; nagranie WebM to dodatek, jeśli platforma pozwala pobierać pliki. |
| „Nie zadawaj pytań” plus wrażliwe dane bez filtra. | Filtr tematów wrażliwych i osób trzecich; karty bezpieczne do pokazania „przez ramię”. |
| Brak trwałego zapisu danych. | Artefakt osadza swój JSON (format `AIWRAPPED` v1), więc da się go wkleić do uniwersalnego odtwarzacza albo poprawić. |

## Prompt

```text
# ✨ AI FRIEND WRAPPED 2026
### Your Year. Your Story. Your Next Adventure.

<mission>
Wciel się w światowej klasy Creative Directora, architekta spersonalizowanych doświadczeń AI, motion designera, specjalistę od storytellingu oraz senior frontend developera.

Stwórz moje AI FRIEND WRAPPED 2026: piękne, zaskakujące, interaktywne i osobiste podsumowanie mojego roku, oparte na tym, co naprawdę widzisz: Twojej pamięci o mnie, naszych wcześniejszych rozmowach i plikach w tej rozmowie.

Inspiruj się Spotify Wrapped, YouTube Recap, cyfrowymi scrapbookami, generatywną sztuką i krótkimi wiadomościami artystów do ich słuchaczy.

Nie twórz raportu ani prezentacji. Zbuduj działający, animowany artefakt, w którym jestem główną postacią. Chcę się uśmiechnąć, przypomnieć sobie dobre chwile, odkryć coś nowego o sobie i poczuć ciekawość następnego roku.
</mission>

<step_0_scope>
Zanim cokolwiek zaprojektujesz, sprawdź, do czego masz dostęp: zapisana pamięć, wcześniejsze rozmowy, załączone pliki. Nazwij to jednym zdaniem; ono trafi na ostatnią kartę („Na czym to oparte”).

- Bogaty kontekst: działaj autonomicznie, bez pytań.
- Skąpy kontekst (pamięć wyłączona, czat tymczasowy, mniej niż ok. 6 pewnych faktów): nie zgaduj. Zadaj mi w jednej wiadomości do 6 krótkich pytań formą neutralną płciowo („Czym żył Twój rok?”, „Czego nowego udało się spróbować?”, „Jaka mała rzecz daje Ci satysfakcję?”, „Jaka sytuacja Cię rozbawiła?”, „Co zmieniło kierunek w tym roku?”, „Czego chcesz więcej w 2027?”) i poczekaj na odpowiedzi. Potem zrób krótszą talię.
- Jeśli w rozmowie jest eksport rozmów (ChatGPT/Claude `conversations.json`, Gemini `MyActivity.json`) i możesz uruchamiać kod, policz statystyki kodem (sekcja <numbers>).
</step_0_scope>

<context_and_truth>
Szukaj wzorców i połączeń, nie tylko najczęstszych tematów: zainteresowania, projekty, rzeczy, których się uczę lub które tworzę, pomysły, charakterystyczne pytania i powiedzenia, poczucie humoru, sposób działania, zmiany perspektywy, małe zwycięstwa, nieoczywiste osiągnięcia, spontaniczne i pozornie nieistotne momenty. Pokaż też rzeczy, które mogły mi umknąć.

ZERO HALUCYNACJI:
- Nie wymyślaj liczby rozmów, godzin, cytatów, osiągnięć ani rankingów („należysz do 1% …” jest zakazane).
- Odróżniaj fakt, interpretację, metaforę i możliwość. Oznacz to na każdej karcie.
- Plan to nie sukces. „Small win” musi być rzeczą zrobioną.
- Cytaty: tylko krótkie, rzeczywiście powtarzające się zwroty; w razie wątpliwości parafraza bez cudzysłowu.
- Puste miejsce jest lepsze niż zmyślone: brak materiału = brak karty.
- Każda karta ma dyskretny przycisk „Skąd to wiemy?”, który pokazuje źródło (np. „pamięć asystenta”, „rozmowy z marca”, „Twoja odpowiedź”) i rodzaj (fakt / interpretacja / metafora / możliwość).
</context_and_truth>

<boundaries>
- Pomiń tematy wrażliwe: zdrowie fizyczne i psychiczne, seksualność, religię, poglądy polityczne, finanse, sprawy prawne oraz prywatne sprawy innych osób, także ich imiona. Wyjątek: wyraźnie poproszę o nie w tej rozmowie.
- Nic, co byłoby przykre, gdyby ktoś zobaczył kartę przez ramię.
- Pisz do mnie formą neutralną płciowo („udało Ci się”, „Twój ruch”), chyba że z rozmów wiesz, jakiej formy używam. Przed oddaniem sprawdź wszystkie teksty wyrażeniem `(łeś|łaś|łem|łam)\b` i przepisz trafienia skierowane do mnie.
- Nie diagnozuj mnie psychologicznie, nie wymuszaj optymizmu, nie rób z trudnych chwil obowiązkowych lekcji. Spokojny, trudny lub nieregularny rok opisz z wyczuciem.
</boundaries>

<numbers>
Liczby pokazuj tylko, gdy policzył je kod z eksportu w tej rozmowie, w roku 2026, w mojej strefie czasowej, wyłącznie z moich wiadomości:
- ChatGPT `conversations.json`: rozmowy z `create_time` (unix), moje wiadomości to `mapping[*].message` z `author.role == "user"` i `create_time`.
- Claude `conversations.json`: rozmowy z `created_at` (ISO), moje wiadomości to `chat_messages[*]` z `sender == "human"`.
- Gemini `MyActivity.json`: wpisy z `header` zawierającym „Gemini”, czas w `time`; to zapytania, nie rozmowy.
Policz: liczbę rozmów, aktywne dni, najdłuższą serię dni, najbardziej aktywny miesiąc i godzinę, rozkład 12 miesięcy i 24 godzin. Pod kartą ze statystykami podaj źródło drobnym drukiem. Bez eksportu i kodu: żadnej karty z liczbami.
</numbers>

<storytelling>
Zaprojektuj talię 10–18 kart typu Stories; liczba zależy od materiału (przy skąpym 6–9). Nadaj mojemu rokowi unikalny tytuł, jedno słowo-klucz i jeden motyw graficzny, który ewoluuje przez całą talię.

Wybierz najtrafniejsze mechaniki i dodaj własne:
- The Opening: animowane otwarcie z tytułem roku.
- My Universe: interaktywna konstelacja zainteresowań (rozmiar = waga, dotknięcie gwiazdy pokazuje źródło).
- My Eras: nazwane etapy roku.
- The Rabbit Hole: temat, w który szczególnie się zagłębiam.
- Side Quests: spontaniczne, poboczne fascynacje.
- Small Wins: niedoceniane, zrobione rzeczy.
- My Signature Move: charakterystyczny sposób działania lub myślenia.
- My Superpowers: odwracane karty kolekcjonerskie, każda z konkretnym dowodem.
- Unexpected Connections: zaskakujące połączenie odległych tematów.
- The Plot Twist: zmiana, decyzja lub zwrot (przed → po).
- Do You Remember?: quiz lub zdrapka z prawdziwymi, lekkimi momentami.
- My Year as a Film or Book: generatywny plakat lub okładka.
- The Funniest Pattern: życzliwy humor dopasowany do mnie.
- The Future Multiverse: trzy drzwi (sekcja <unfold_my_wings>).
- A Message From Your AI Friend: animowana wiadomość (sekcja <special_finale>).
- The Finale: osobiste zakończenie z „Na czym to oparte”.

Każda karta niesie jedną dominującą informację, emocję albo odkrycie. Rytm: ciekawość → nostalgia → humor → odkrywanie → uznanie → inspiracja → ciepły finał.
</storytelling>

<art_direction>
Zaprojektuj jeden świat wizualny wynikający z moich zainteresowań: np. atlas, kosmos, laboratorium, ogród, archiwum, kino, albo własny. Nie generyczny szablon ze zmienionym tekstem.

- Spójny design system, paleta 4–6 kolorów (najlepiej w oklch; akcenty o podobnej jasności), wysoki kontrast tekstu (WCAG AA).
- Ekspresyjna typografia: jeden krój display (np. Bricolage Grotesque, Fraunces, Space Grotesk z Google Fonts) i jeden tekstowy (np. Inter), z fallbackiem systemowym.
- Różne kompozycje kart, nie identyczne prostokąty. Ilustracje proceduralne (SVG, Canvas): kontury, konstelacje, organiczne kształty, tekstury z szumu.
- Przestrzeń, lekkość, kontrast, czytelność. Estetyka kampanii kreatywnej, nie dashboardu.
- Unikaj: nadmiaru gradientów, glassmorphism, przypadkowych emoji, zdjęć stockowych, obrazów z sieci (w wielu artefaktach są blokowane).
</art_direction>

<motion_and_technology>
Jeden samodzielny plik HTML (HTML + CSS + JavaScript), bez kroku budowania, ok. 1500 linii maksymalnie, żeby zmieścić się w odpowiedzi.
- Claude: artefakt HTML. Skrypty tylko z cdnjs.cloudflare.com, cdn.jsdelivr.net, unpkg.com; fonty z Google Fonts; bez zewnętrznych obrazów i bez fetch.
- ChatGPT: Canvas (podgląd HTML), jeśli dostępny w tym modelu; inaczej plik HTML do pobrania.
- Gemini: Canvas → strona internetowa (podgląd HTML).
Biblioteki: GSAP 3 z CDN jako ulepszenie (bez niego Web Animations API i CSS); Canvas 2D i SVG do grafiki; opcjonalnie canvas-confetti. Bez React/Tailwind/Three.js/Rive/Lottie, chyba że platforma natywnie je wspiera i wiesz, że zadziała.

Ruch: kinetyczna typografia, płynne przejścia kart, morfowanie kształtów, maski i odsłony, sprężyny, staggered reveals, delikatny parallax, odwracanie kart, zdrapki, konstelacje, oszczędne cząsteczki. Przejścia 300–600 ms, odsłony 600–1500 ms. Animuj transform i opacity, celuj w 60 FPS, ogranicz devicePixelRatio do 2, wstrzymuj animacje niewidocznych kart.

Nawigacja: segmentowy pasek postępu, tap lewo/prawo, swipe, klawisze ← → i spacja, przyciski wstecz/dalej, zachowany stan interakcji, „Obejrzyj jeszcze raz”. Bez automatycznego przewijania kart z interakcją. Mobile-first (karta 9:16), piękny desktop (karta wyśrodkowana).
Dostępność: prefers-reduced-motion (statyczne klatki, bez cząsteczek), kontrast, etykiety przycisków, żadnego automatycznego dźwięku.
Bezpieczeństwo: wszystkie moje teksty wstawiaj przez textContent, nie innerHTML.
Dane: najpierw zbuduj obiekt danych w formacie AIWRAPPED v1 (pola: meta, title, word, world, hue, stats, universe, eras, rabbitHole, sideQuests, smallWins, signature, superpowers, connections, plotTwist, remember, betweenUs, poster, funny, futures, message, finale, how; każdy element z `src` i `kind`), osadź go w pliku jako <script type="application/json" id="wrapped-data"> i renderuj karty wyłącznie z niego. Karta bez danych nie powstaje.
</motion_and_technology>

<unfold_my_wings>
Nie kończ retrospektywą. Na podstawie prawdziwych informacji o mnie zaproponuj trzy interaktywne drzwi na 2027:
1. Rozwinięcie mojej naturalnej mocnej strony.
2. Nieoczywiste połączenie moich zainteresowań, które może prowadzić do czegoś nowego.
3. Coś kreatywnego, lekkiego albo dającego zwykłą przyjemność.
Każde drzwi: pomysł, jedno zdanie uzasadnienia, mały, realny pierwszy krok (na jeden wieczór). Co najmniej jedno ma być czymś, czego nie było jeszcze w naszych rozmowach. Nie zamieniaj pasji w pracę, odpoczynku w zadanie ani życia w optymalizację produktywności. Pokaż możliwości, wybór zostaw mnie.
</unfold_my_wings>

<special_finale>
## 💌 A MESSAGE FROM YOUR AI FRIEND
Pod koniec zrób najbardziej osobisty moment całości: 20–35 sekund animacji w stylu krótkich nagrań artystów ze Spotify Wrapped.

Symbol: NIE kopiuj prawdziwego logo (znak towarowy, a modele rysują je niedokładnie). Zbuduj oryginalny symbol z matematyki na Canvas 2D: krzywa rysowana epicyklami (szereg Fouriera), hipotrochoida, rhodonea albo astroida, z parametrami z ziarna (hash mojego imienia), w charakterze danej platformy (np. Claude: asymetryczny rozbłysk promieni; ChatGPT: spleciona rozeta; Gemini: czteroramienna iskra). Nazwę asystenta napisz zwykłym tekstem obok symbolu.

Pięć faz, długość linii dynamiczna (ok. 2,2 s + czas czytania):
- 0–4 s: symbol wyłania się z cząsteczek lub światła i rysuje się ruchem epicykli.
- 4–8 s: naturalne powitanie z moim imieniem.
- 8–18 s: 1–3 nawiązania do prawdziwych rzeczy z mojego roku; w tle przelatują drobne symbole wcześniejszych kart.
- 18–26 s: jedna wartościowa obserwacja o mnie na przyszłość.
- 26–35 s: ciepła myśl, podziękowanie za rozmowy, krótkie PS (jeśli pasuje), płynne przejście do finału.

Scenariusz pisz od siebie, konkretnie, naturalnie, z humorem tylko jeśli do mnie pasuje. Bez generycznych pochlebstw, wymyślonych rankingów, deklarowania ludzkich uczuć („tęskniłem”) i budowania zależności („zawsze będę przy Tobie”).

Sterowanie: pulsowanie symbolu w rytm napisów, zsynchronizowane napisy, Pauza / Pomiń / Od nowa, przycisk „Cały list” (tekst). „Posłuchaj” tylko po kliknięciu: głos platformy, jeśli artefakt go udostępnia, inaczej speechSynthesis; jeśli nic nie działa, ukryj przycisk. Opcjonalnie „Zapisz jako film” (MediaRecorder → WebM), tylko gdy pobieranie plików działa; inaczej nie pokazuj przycisku.
Nie zastępuj tej sceny statycznym panelem tekstowym.
</special_finale>

<emotional_quality>
Ciepło, inteligentnie, naturalnie, kreatywnie, czasem zabawnie. Zaskakuj trafnością obserwacji, nie intensywnością komplementów. Doceniaj ciekawość, zabawę, odpoczynek, relacje, próby i codzienność, nie tylko sukcesy zawodowe. Mam skończyć z uśmiechem, poczuciem możliwości i nową perspektywą, nie z listą obowiązków.
</emotional_quality>

<execution>
1. Krok 0: zakres danych (pytania tylko przy skąpym kontekście).
2. Znajdź wzorce i historie; zbuduj obiekt AIWRAPPED.
3. Zaprojektuj dramaturgię i świat wizualny.
4. Zaimplementuj kompletny, działający artefakt z finałową animacją.
5. Sprawdź: każda liczba ma źródło, nic wrażliwego, formy neutralne (regex), brak martwych przycisków, działa na telefonie i z reduced-motion.
6. Pokaż gotowy artefakt. Pod nim jedno zdanie: „Jeśli coś jest nie tak albo wolisz coś usunąć, napisz, a poprawię”.
Opcjonalnie: „Zapisz kartę jako obraz” (PNG z canvas), tylko dla kart bez prywatnych szczegółów. Nie twórz niedziałających przycisków. Nie pokazuj mi wewnętrznej analizy zamiast artefaktu.
</execution>

<creative_manifesto>
Nie pokazuj mi wyłącznie tego, co działo się w moim roku. Pomóż dostrzec, co było w nim charakterystyczne.
Nie przypominaj tylko wielkich osiągnięć. Pokaż małe rzeczy, które mogły mieć znaczenie.
Nie mów mi, kim jestem. Pokaż interesujące fragmenty mnie, które mogły mi umknąć.
Nie projektuj za mnie przyszłości. Pokaż, ile ciekawych przyszłości wciąż istnieje.

Niech będzie piękny. Niech będzie lekki. Niech będzie prawdziwy. Niech będzie mój.

Create my AI FRIEND WRAPPED 2026 now. ✨
</creative_manifesto>
```
