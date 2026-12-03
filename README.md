# AI Friend Wrapped 2026

Twój rok w rozmowach z AI jako animowane karty w stylu Spotify Wrapped. Ułożone z tego, co naprawdę wie o Tobie Twój asystent. Zero zmyślonych liczb.

**Start:** https://ruypex.github.io/ai_friend_wrapped/

## Jak to działa (2 kroki)

1. Skopiuj prompt ze strony powyżej (albo z [jeden-prompt-gotowy.txt](jeden-prompt-gotowy.txt)).
2. Wklej go w swoim **zwykłym** czacie Claude, ChatGPT albo Gemini, z włączoną pamięcią.

Asystent zbiera materiał o Twoim roku i od razu pokazuje Wrapped w czacie (artefakt w Claude, Canvas w ChatGPT i Gemini). Pod spodem jest mała strona z Twoimi danymi i jednym skryptem, który ładuje odtwarzacz z [jsDelivr](https://www.jsdelivr.com/) (paczka npm [`ai-friend-wrapped`](https://www.npmjs.com/package/ai-friend-wrapped)). Jeśli czat zablokuje skrypt, strona po kilku sekundach pokaże link do odtwarzacza i dane do wklejenia.

### Dlaczego zwykły czat, a nie GPT, Gem czy artefakt

Tylko zwykły czat widzi Twoją pamięć i wcześniejsze rozmowy. GPT ma osobną pamięć, Gemy według pomocy Google nie korzystają z pamięci rozmów, a artefakt nie ma dostępu do rozmów osoby, która go ogląda. GPT i Gem z tego repozytorium służą więc jako „wejściówki”: dają prompt i obsługują osoby bez pamięci (eksport rozmów albo krótki wywiad).

## Prywatność

- Dane powstają w Twoim czacie i trafiają do jego dostawcy, jak każda rozmowa.
- Odtwarzacz niczego nie wysyła. Z sieci ładuje tylko siebie, fonty Google i bibliotekę animacji GSAP.
- Wklejone na stronie dane zostają w karcie przeglądarki (sessionStorage).
- Prompt każe pomijać tematy wrażliwe (zdrowie, seksualność, religia, polityka, finanse, sprawy prawne, prywatne sprawy innych osób) i pisać formą neutralną płciowo.

## Pliki

| Plik | Do czego |
|---|---|
| [jeden-prompt.md](jeden-prompt.md) | Źródło promptu (z `{{NPM}}` i `{{PAGES}}`) i opis |
| [jeden-prompt-gotowy.txt](jeden-prompt-gotowy.txt) | Prompt do rozdania, z prawdziwymi adresami (generowany) |
| [schemat-danych.md](schemat-danych.md) | Format danych `AIWRAPPED` v1 |
| [docs/index.html](docs/index.html) | Strona startowa i odtwarzacz (GitHub Pages) |
| [dist/player.js](dist/player.js) | Odtwarzacz jako jeden skrypt (npm, generowany) |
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

Prompt ładuje `ai-friend-wrapped@1`, więc każda wersja 1.x trafia do wszystkich (jsDelivr odświeża zakres wersji z opóźnieniem; od razu po wydaniu otwórz `https://purge.jsdelivr.net/npm/ai-friend-wrapped@1/dist/player.js`). Zmiany niezgodne wstecz wydawaj jako 2.0.0 i zaktualizuj prompt.

Kod z tej paczki uruchamia się w czatach wszystkich użytkowników: konto npm z weryfikacją dwuetapową i tylko Ty z uprawnieniem do publikacji.

## Znane ograniczenia

- Artefakty Claude ładują skrypty tylko z `cdn.jsdelivr.net/npm/` (oraz kilku innych CDN), więc odtwarzacz musi być na npm; GitHub Pages sam nie wystarczy.
- W ramce czatu (artefakt, Canvas) pobieranie plików jest zwykle zablokowane, więc „Zapisz PNG” i „Nagraj film” pokazują się tylko na stronie GitHub Pages.
- ChatGPT Canvas: dostęp do sieci w podglądzie zależy od ustawień (w kontach firmowych bywa wyłączony). Gemini Canvas: ładowanie skryptów z CDN niesprawdzone.

## Licencja

MIT, patrz [LICENSE](LICENSE).
