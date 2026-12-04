# AI Friend Wrapped 2026

Twój rok w rozmowach z AI jako animowane karty w stylu Spotify Wrapped. Ułożone z tego, co naprawdę wie o Tobie Twój asystent. Zero zmyślonych liczb.

**Start:** https://ruypex.github.io/ai_friend_wrapped/

## Jak to działa (2 kroki)

1. Skopiuj krótki prompt ze strony powyżej (albo z [krotki-prompt-gotowy.txt](krotki-prompt-gotowy.txt), po angielsku [short-prompt-en-ready.txt](short-prompt-en-ready.txt)). To 3 zdania z linkiem: asystent sam czyta pełną instrukcję ze strony (`instrukcja.txt`). Dla czatów bez dostępu do internetu jest pełna wersja [jeden-prompt-gotowy.txt](jeden-prompt-gotowy.txt). Na stronie wybierz platformę, a prompt będzie krótszy o instrukcje dla pozostałych.
2. Wklej go w swoim **zwykłym** czacie Claude, ChatGPT albo Gemini, z włączoną pamięcią.

Na koniec asystent daje **link pełnoekranowy**: kod w czacie pakuje dane do części linku po `#` (przeglądarka nie wysyła jej na serwer), a strona otwiera z nich Wrapped na cały ekran. To najlepsza droga na telefonie, gdzie ChatGPT i Gemini nie mają wygodnego podglądu HTML. W Claude działa też artefakt prosto w czacie.

Instrukcja, którą otwiera krótki prompt, jest jedna i po angielsku, ale asystent pisze karty w języku, w którym osoba z nim rozmawia. Przyciski odtwarzacza są po polsku albo po angielsku (inne języki dostają angielskie), a lektor czyta w języku kart.

Asystent zbiera materiał o Twoim roku i od razu pokazuje Wrapped w czacie (artefakt w Claude, Canvas w ChatGPT i Gemini). Karty lecą same i każda ma własną muzykę. Teksty wchodzą na bity, karta zmienia się na „raz”, a tło powoli obraca się w tempie utworu. Można też włączyć lektora, który czyta karty. Pod spodem jest mała strona z Twoimi danymi i jednym skryptem, który ładuje odtwarzacz z [jsDelivr](https://www.jsdelivr.com/) (paczka npm [`ai-friend-wrapped`](https://www.npmjs.com/package/ai-friend-wrapped)). Jeśli czat zablokuje skrypt, strona po kilku sekundach pokaże link do odtwarzacza i dane do wklejenia.

### Dlaczego zwykły czat, a nie GPT, Gem czy artefakt

Tylko zwykły czat widzi Twoją pamięć i wcześniejsze rozmowy. GPT ma osobną pamięć, Gemy według pomocy Google nie korzystają z pamięci rozmów, a artefakt nie ma dostępu do rozmów osoby, która go ogląda. GPT i Gem z tego repozytorium służą więc jako „wejściówki”: dają prompt i obsługują osoby bez pamięci (eksport rozmów albo krótki wywiad).

## Prywatność

- Dane powstają w Twoim czacie i trafiają do jego dostawcy, jak każda rozmowa.
- Domyślnie odtwarzacz niczego nie wysyła (wyjątek: opcjonalne krótkie linki, niżej). Z sieci ładuje tylko siebie, muzykę (z tej samej paczki na jsDelivr), fonty Google i bibliotekę animacji GSAP.
- Lektor używa głosu przeglądarki albo funkcji „tts” Claude. Tekst kart nie trafia nigdzie poza nie.
- Wklejone na stronie dane zostają w karcie przeglądarki (sessionStorage).
- **Krótki link to świadome wyjątki od zasady „nic nie wysyłamy”.** Dane trafiają na serwer tylko po wyraźnej zgodzie: gdy klikniesz „Utwórz krótki link” na ostatniej karcie albo gdy asystent z narzędziem HTTP zapyta Cię i dostanie „tak”. Wtedy **każdy, kto ma link, może odtworzyć Twoje karty**. W adresie nie ma imienia ani treści (to 128 losowych bitów), link działa 30 dni, potem rekord jest usuwany z serwera, a odczyt po terminie zwraca 410. Usługa nie loguje treści ani adresów dostępowych. Wariant lokalny (`#d=`, artefakt, wklejenie JSON-a) działa jak dotąd i niczego nie wysyła.
- Prompt każe pomijać tematy wrażliwe (zdrowie, seksualność, religia, polityka, finanse, sprawy prawne, prywatne sprawy innych osób) i pisać formą neutralną płciowo.

## Krótkie linki (opcjonalne)

Problem, który to rozwiązuje: po wygenerowaniu danych użytkownik dostaje link z całą talią w części `#d=` (w przykładzie 4222 znaki), a na telefonie nie powinien musieć kopiować JSON-a ani pobierać HTML-a. Krótki link ma stałą długość (około 70 znaków) niezależnie od rozmiaru talii:

```
https://ruypex.github.io/ai_friend_wrapped/?w=<22 znaki base64url>
```

- Usługa: [worker/](worker/) (Cloudflare Worker + D1, bez zależności). `POST /v1/wraps` przyjmuje JSON v1 i zwraca `201 {id, url, expires_at, retention_days}` dopiero po trwałym zapisie. `GET /v1/wraps/<id>` zwraca JSON, `410` po terminie, `404` dla nieznanego id.
- Odtwarzacz (`docs/` na Pages) czyta `?w=<id>`, pobiera talię z usługi i używa zwykłej normalizacji. Jawny `?w=` ma pierwszeństwo przed danymi poprzedniego seansu, a `#karta-N` działa jak zawsze (odświeżenie wraca na tę samą kartę). Brak wyniku, wygaśnięcie i awaria sieci mają osobne komunikaty z ponowieniem.
- Zapis z odtwarzacza: przycisk „Utwórz krótki link” na ostatniej karcie. Okno przed zapisem tłumaczy dostęp i czas ważności, zapis rusza dopiero po kliknięciu, a pokazany adres pochodzi wyłącznie z odpowiedzi `201`. Gdy zapis się nie uda (np. podgląd w artefakcie blokuje sieć), jest przycisk kopiowania danych do wklejenia na stronie odtwarzacza.
- Zapis z czatu: instrukcja (blok `{{#ZAPIS}}` w promptach) każe asystentowi zapytać o zgodę i wysłać `POST` **tylko jeśli ma narzędzie HTTP lub akcję `save_wrapped`**. Samo czytanie instrukcji z GitHub Pages ani paczka npm takiej możliwości nie dają zwykłemu czatowi, więc bez narzędzia asystent zostaje przy linku `#d=` i artefakcie.
- Włączenie: `zapis.api` w [ustawienia.json](ustawienia.json). Puste (stan domyślny) oznacza, że build nie dodaje do promptów instrukcji o zapisie, a odtwarzacz nie pokazuje przycisku. Adres wpisuje się **dopiero po** wdrożeniu usługi i weryfikacji publicznej wersji odtwarzacza.
- Wdrożenie i kolejność wydania: [worker/README.md](worker/README.md).

## Pliki

| Plik | Do czego |
|---|---|
| [jeden-prompt.md](jeden-prompt.md) | Źródło promptu (z `{{NPM}}` i `{{PAGES}}`) i opis |
| [jeden-prompt-gotowy.txt](jeden-prompt-gotowy.txt) | Prompt do rozdania, z prawdziwymi adresami (generowany) |
| [przewodnik.md](przewodnik.md) | Pełny przewodnik dla asystenta (wszystkie pola, ton, statystyki). Build publikuje go jako `docs/przewodnik.txt` i `dist/przewodnik.txt`, a krótki prompt linkuje do niego |
| [schemat-danych.md](schemat-danych.md) | Format danych `AIWRAPPED` v1 |
| [docs/index.html](docs/index.html) | Strona startowa i odtwarzacz (GitHub Pages) |
| [dist/player.js](dist/player.js) | Odtwarzacz jako jeden skrypt (npm, generowany) |
| [dist/audio/](dist/audio/) | 18 instrumentali, po jednym na kartę (pętle 40–55 s), siatka bitów `beats.json` i wersje `.js` dla artefaktów (generowane) |
| [src/](src/) | Źródło odtwarzacza i dane demo |
| [zbuduj.py](zbuduj.py), [ustawienia.json](ustawienia.json) | Budowanie `docs/`, `dist/`, `package.json` i gotowego promptu |
| [statystyki_z_eksportu.py](statystyki_z_eksportu.py) | Prawdziwe statystyki z eksportu ChatGPT / Claude / Gemini |
| [1-prompt-glowny.md](1-prompt-glowny.md) | Wariant, w którym asystent projektuje własny, unikalny wygląd (więcej czekania, mniej przewidywalny) |
| [2-zbieracz.md](2-zbieracz.md) | Wariant „tylko dane”: zwraca JSON do wklejenia gdzie indziej |
| [gpt-instrukcje.txt](gpt-instrukcje.txt), [gem-instrukcje.txt](gem-instrukcje.txt) | Konfiguracja GPT i Gema |

## GPT w ChatGPT

GPT Builder → Configure:
- **Name:** AI Friend Wrapped 2026
- **Description:** Twój rok w rozmowach z AI jako animowane karty w stylu Wrapped. Prawdziwe dane, zero zmyślonych liczb.
- **Instructions:** zawartość [gpt-instrukcje.txt](gpt-instrukcje.txt) (ok. 5 900 znaków z limitu 8 000)
- **Conversation starters:** „Daj mi prompt do zwykłego czatu”, „Wgrywam eksport rozmów (conversations.json)”, „Nie mam pamięci, zróbmy krótki wywiad”, „Mam gotowy JSON”
- **Knowledge:** `jeden-prompt-gotowy.txt`, `docs/index.html`, `schemat-danych.md`, `statystyki_z_eksportu.py`, `2-zbieracz.md`
- **Capabilities:** Code Interpreter & Data Analysis włączone; reszta wyłączona; pamięć GPT wyłączona

## Gem w Gemini

Gems → New Gem:
- **Nazwa:** AI Friend Wrapped 2026
- **Instrukcje:** zawartość [gem-instrukcje.txt](gem-instrukcje.txt)
- **Wiedza:** `jeden-prompt-gotowy.txt`, `schemat-danych.md`, `statystyki_z_eksportu.py`, `2-zbieracz.md`, `1-prompt-glowny.md`

## Rozwój i wydanie

```bash
python3 zbuduj.py
```

Zmiana w odtwarzaczu: edytuj `src/renderer.src.html`, podnieś `version` w `ustawienia.json` (np. 1.0.1), zbuduj, zrób commit i:

```bash
npm publish --access public
```

Prompt od wersji 2.0 ładuje `ai-friend-wrapped@2`, więc każda wersja 2.x trafia do wszystkich (jsDelivr odświeża zakres wersji z opóźnieniem; od razu po wydaniu otwórz `https://purge.jsdelivr.net/npm/ai-friend-wrapped@2/dist/player.js`). Stare prompty z `@1` dalej działają na wersji 1.x. Zmiany niezgodne wstecz wydawaj jako 3.0.0 i zaktualizuj prompt.

Po wydaniu wyczyść też cache muzyki, jeśli podmieniono pliki (`https://purge.jsdelivr.net/npm/ai-friend-wrapped@2/dist/audio/01a.mp3` i `01a.js` itd.).

Kod z tej paczki uruchamia się w czatach wszystkich użytkowników: konto npm z weryfikacją dwuetapową i tylko Ty z uprawnieniem do publikacji.

## Muzyka

18 instrumentali wygenerowanych w [Suno](https://suno.com) (plan Pro) specjalnie do tego projektu, po jednym na kartę: mocny, nieoczywisty, eksperymentalny bit. Z każdego utworu skrypt analizy wycina najmocniejszy fragment o długości pełnych fraz (16–32 takty, 40–55 s), zaczynający się na „raz”, i wyrównuje głośność do −15 LUFS. Fragment gra w pętli.

Odtwarzacz zna tempo i siatkę bitów każdego pliku (`dist/audio/beats.json`, build wstawia ją do kodu). Teksty wchodzą na bity, auto-przewijanie zmienia kartę na „raz”, nowy utwór startuje od swojego pierwszego mocnego bitu, a tło obraca się w tempie. Pod lektorem muzyka cichnie.

| Plik | Utwór | Karta | BPM |
|---|---|---|---|
| 01a.mp3 | Otwarcie | otwarcie | 129 |
| 02a.mp3 | Liczby | liczby | 94 |
| 03a.mp3 | Wszechświat | kosmos tematów | 136 |
| 04a.mp3 | Ery | ery | 132 |
| 05a.mp3 | Nora | nora bez dna | 128 |
| 06a.mp3 | Quiz | quiz | 140 |
| 07a.mp3 | Questy | questy poboczne | 115 |
| 08a.mp3 | To było dobre | „to było dobre” | 129 |
| 09a.mp3 | Plakat | plakat | 130 |
| 10a.mp3 | Twój styl | firmowy ruch | 91 |
| 11a.mp3 | Połączenia | połączenia | 126 |
| 12a.mp3 | Zwrot akcji | zwrot akcji | 119 |
| 13a.mp3 | Małe wygrane | małe wygrane | 125 |
| 14a.mp3 | Supermoce | supermoce | 144 |
| 15a.mp3 | Trzy drzwi | trzy drzwi | 133 |
| 16a.mp3 | Między nami | między nami | 119 |
| 17a.mp3 | List | list | 89 |
| 18a.mp3 | Finał | finał | 132 |

Warianty: każdy utwór może mieć drugi wariant `NNb.mp3`. Jeśli jest, odtwarzacz gra warianty na zmianę (przy kolejnych seansach w tej samej karcie przeglądarki). Dodanie utworu: pełny utwór z Suno jako `NNx.mp3` albo `.wav` do jednego folderu, potem `python3 -I beats2.py FOLDER dist/audio NNx` ([beats2.py](beats2.py) w repozytorium, wymaga ffmpeg i numpy), build i wydanie. Przypisanie kart do numerów jest w `TRK` w `src/renderer.src.html`.

**Licencja muzyki:** pliki z `dist/audio/` nie są objęte licencją MIT. Wolno ich używać razem z tym odtwarzaczem. Inne użycie tylko za zgodą autora repozytorium.

## Znane ograniczenia

- Przeglądarki nie pozwalają grać dźwięku bez kliknięcia, dlatego Wrapped zaczyna się od ekranu „Odpalamy” (albo „Bez dźwięku”).

- Artefakty Claude ładują skrypty tylko z `cdn.jsdelivr.net/npm/` (oraz kilku innych CDN), więc odtwarzacz musi być na npm; GitHub Pages sam nie wystarczy.
- W artefakcie Claude dźwięk wolno brać tylko z adresów `data:` i `blob:`. Dlatego każdy utwór jest też w paczce jako skrypt `NNx.js` z base64 (build generuje go z MP3), a odtwarzacz robi z niego `blob:`. To ok. 1,3 raza więcej danych niż sam MP3.
- W ramce czatu (artefakt, Canvas) pobieranie plików jest zwykle zablokowane, więc „Zapisz PNG” i „Nagraj film” pokazują się tylko na stronie GitHub Pages.
- ChatGPT Canvas: dostęp do sieci w podglądzie zależy od ustawień (w kontach firmowych bywa wyłączony). Gemini Canvas: ładowanie skryptów z CDN niesprawdzone.

## Licencja

Kod: MIT, patrz [LICENSE](LICENSE). Muzyka w `dist/audio/`: patrz sekcja „Muzyka”.
