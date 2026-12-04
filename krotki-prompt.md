# Ultrakrótki prompt: AI Friend Wrapped 2026

**Domyślna droga od 2.0.** Osoba wkleja 3 zdania, a asystent otwiera instrukcję ze strony i robi resztę. Od 2.0.1 jest jedna instrukcja: build składa ją z [prompt-en.md](prompt-en.md) i [guide-en.md](guide-en.md) i zapisuje pod dwoma adresami, `docs/instructions-en.txt` i `docs/instrukcja.txt`. Jest po angielsku, ale każe pisać karty w języku, którym osoba naprawdę rozmawia (polski, angielski, hiszpański…). Odtwarzacz ma przyciski po polsku albo angielsku, a lektor czyta w języku kart (`meta.lang`). Gdy Pages nie odpowiada, asystent bierze tę samą instrukcję prosto z repozytorium (`{{MIRROR}}`, katalog `docs/` z gałęzi main). Gdy czat nie umie otworzyć żadnego adresu (np. Gemini), odsyła po pełny prompt na stronę startową; tam wybór Gemini od razu kopiuje pełny prompt.

Polski:

```text
✨ AI FRIEND WRAPPED 2026
Zrób moje podsumowanie roku 2026 w rozmowach z Tobą: animowane karty jak Spotify Wrapped. Otwórz instrukcję {{PAGES}}instrukcja.txt (gdyby się nie otworzyła, ta sama jest tu: {{MIRROR}}instrukcja.txt) i wykonaj ją krok po kroku, a na koniec daj mi link, który otworzy karty na pełnym ekranie. Opieraj się tylko na tym, co naprawdę o mnie wiesz (pamięć, wcześniejsze rozmowy), nic nie zmyślaj i pomiń tematy wrażliwe. Jeśli nie możesz otworzyć instrukcji, napisz mi tylko: skopiuj pełny prompt ze strony {{PAGES}}
```

English:

```text
✨ AI FRIEND WRAPPED 2026
Make my 2026 year in review from our conversations: animated cards like Spotify Wrapped. Open the instructions at {{PAGES}}instructions-en.txt (if that fails, the same file is here: {{MIRROR}}instructions-en.txt), follow them step by step and finish with a link that opens the cards full screen. Write the cards in the language I usually talk to you in. Use only what you really know about me (memory, past chats), make nothing up and skip sensitive topics. If you cannot open the instructions, reply only with: copy the full prompt from {{PAGES}}
```
