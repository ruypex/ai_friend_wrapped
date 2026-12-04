# Usługa krótkich linków (Cloudflare Worker + D1)

Kontrakt: `POST /v1/wraps` (JSON v1, do 256 KB) → `201 {id, url, expires_at, retention_days}` po trwałym zapisie. `GET /v1/wraps/<id>` → `200` JSON, `404` nieznane, `410` wygasłe. Kto ma link, ten odtworzy karty. Identyfikator to 128 losowych bitów (base64url, 22 znaki), adres nie zawiera imienia ani treści.

Ochrona nadużyć i kosztów: limit zapisów na IP na godzinę (`RATE_PER_HOUR`, w D1 jako skrót IP z solą, bez surowego adresu), limit liczby aktywnych rekordów (`MAX_ACTIVE`), limit rozmiaru (`MAX_BYTES`, egzekwowany także dla treści bez `Content-Length`), walidacja `v === 1` i `kind`. CORS wpuszcza przeglądarki tylko ze źródeł z `ALLOWED_ORIGINS`; zapytania bez `Origin` (asystent z narzędziem HTTP) są dozwolone i podlegają limitowi. CORS nie zastępuje limitów. Logi wywołań są wyłączone (`observability`), a kod loguje tylko stałe kody błędów, nigdy treść ani adresy.

## Testy

```bash
cd worker && npm test     # node:test, atrapa D1 na node:sqlite (Node 22.13+)
```

## Wdrożenie (robi właściciel konta Cloudflare)

```bash
cd worker
npx wrangler d1 create ai-friend-wrapped          # wpisz database_id do wrangler.toml
npx wrangler d1 migrations apply ai-friend-wrapped --remote
npx wrangler secret put RATE_SALT                 # opcjonalna sól do skrótu IP
npx wrangler deploy
```

Docelową domenę (np. `api.<domena>`) podepnij w panelu (Custom Domain), a `PAGES_BASE` i `ALLOWED_ORIGINS` w `wrangler.toml` ustaw na adres Pages albo własną domenę odtwarzacza. `RETENTION_DAYS` musi zgadzać się z `zapis.dni` w `ustawienia.json`, bo odtwarzacz i prompty podają ten sam termin.

## Kolejność wydania

1. Wdróż usługę i sprawdź ją publicznie: `POST` z fikcyjną talią → `201`, `GET` → ta sama talia, adres < 150 znaków.
2. Zmerguj PR (kod odtwarzacza jest w nim, ale przy pustym `zapis.api` nic nie włącza), opublikuj paczkę npm (`2.1.0`) i sprawdź serwowaną wersję w jsDelivr i unpkg.
3. Dopiero wtedy ustaw `zapis.api` w `ustawienia.json`, uruchom `python3 zbuduj.py` i wydaj kolejną wersję: wtedy `docs/index.html` pokazuje przycisk, a instrukcje (`docs/instrukcja.txt`, `docs/instructions-en.txt`) kierują do zapisu.
4. Sprawdź w docelowym zwykłym czacie z pamięcią, czy asystent naprawdę ma narzędzie do `POST`. Wdrożenie endpointu tego nie przesądza.

## Retencja i usuwanie

Domyślnie 30 dni. `GET` po terminie zwraca `410` i usuwa rekord, a cron z `wrangler.toml` co godzinę kasuje resztę. Nie ma jeszcze usuwania na żądanie (poza wygaśnięciem).
