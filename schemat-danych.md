# AI FRIEND WRAPPED 2026: format danych `AIWRAPPED` v1

Jeden obiekt JSON łączy wszystkie trzy wersje. Powstaje w zwykłym czacie osoby (tam, gdzie asystent widzi jej pamięć i historię), a potem trafia do GPT, Gema albo artefaktu Claude. Renderer i prompty czytają wyłącznie te pola.

## Zasady ogólne

- Każde pole poza `v`, `meta` i `title` jest opcjonalne. Brak pola lub pusta lista oznacza: tej karty nie ma. Nic się nie dopowiada.
- `src` przy elemencie to krótka odpowiedź na „Skąd to wiemy?”, np. `"pamięć asystenta"`, `"rozmowy z marca"`, `"Twoja odpowiedź w wywiadzie"`, `"eksport rozmów"`.
- `kind` przy elemencie: `"fakt"` (wiadomo z danych), `"interpretacja"` (wniosek asystenta), `"metafora"`, `"możliwość"` (przyszłość). Domyślnie `"fakt"`.
- Liczby tylko w `stats`, i tylko gdy policzył je kod z eksportu rozmów. Gdzie indziej żadnych liczb typu „347 rozmów”.
- Teksty krótkie: tytuły do 40 znaków, zdania do 140 znaków. Żadnego HTML ani Markdown w wartościach.
- Po polsku forma neutralna wobec osoby („udało Ci się”, „Twoja decyzja”), chyba że `meta.form` mówi inaczej.
- Bez danych wrażliwych: zdrowie, seksualność, religia, poglądy polityczne, finanse, prywatne sprawy innych osób (nawet z imienia). Wyjątek: osoba sama o to poprosiła.

## Pola

```json
{
  "v": 1,
  "kind": "ai-friend-wrapped",
  "meta": {
    "name": "Ola",
    "lang": "pl",
    "year": 2026,
    "assistant": "Claude",
    "form": "neutral",
    "scope": "pamięć asystenta i rozmowy od lutego do listopada",
    "depth": "rich",
    "tone": "ciepło, z lekkim humorem",
    "demo": false
  },
  "title": "Rok, w którym wszystko miało drugie dno",
  "word": "Ciekawość",
  "world": "atlas",
  "hue": 28,

  "stats": {
    "source": "eksport rozmów (conversations.json)",
    "conversations": 214,
    "activeDays": 131,
    "longestStreak": 9,
    "busiestMonth": 3,
    "busiestHour": 22,
    "months": [12,15,31,22,18,9,6,14,25,28,24,10],
    "hours": [0,0,0,0,0,0,1,3,6,9,10,11,12,10,9,11,12,13,14,15,18,22,25,13]
  },

  "universe": [
    { "label": "Ceramika", "weight": 0.9, "group": "pasja", "src": "rozmowy z wiosny" }
  ],
  "eras": [
    { "name": "Era glinianych palców", "when": "styczeń–marzec", "line": "Pierwsze miski, pierwsze pęknięcia, pierwsze pytania o temperaturę wypału.", "src": "rozmowy z I–III" }
  ],
  "rabbitHole": { "topic": "Szkliwa popiołowe", "line": "Zaczęło się od jednej miski, skończyło na chemii popiołu z jabłoni.", "detail": "Trzy wieczory z rzędu o tym samym pytaniu.", "src": "rozmowy z kwietnia" },
  "sideQuests": [
    { "title": "Przepis na idealny chleb", "line": "Krótka, intensywna faza zakwasu.", "src": "pamięć asystenta" }
  ],
  "smallWins": [
    { "win": "Pierwsza wystawa w kawiarni", "why": "Bo wymagała pokazania czegoś niedoskonałego.", "src": "rozmowa z września" }
  ],
  "signature": { "name": "Najpierw prototyp, potem pytania", "line": "Zamiast czytać instrukcję do końca, robisz coś małego i pytasz, czemu nie działa.", "example": "Tak było z piecem i z arkuszem budżetu.", "kind": "interpretacja", "src": "wzór z wielu rozmów" },
  "superpowers": [
    { "name": "Cierpliwość do materiału", "proof": "Siedem prób szkliwa, zanim wyszedł kolor.", "src": "rozmowy z maja" }
  ],
  "connections": [
    { "a": "Ceramika", "b": "Arkusze kalkulacyjne", "insight": "Obie rzeczy kochasz za to samo: małe zmienne, duże różnice.", "kind": "interpretacja" }
  ],
  "plotTwist": { "before": "Hobby na weekendy", "after": "Pierwsze zamówienie od obcej osoby", "line": "W październiku coś przestało być tylko zabawą.", "src": "rozmowa z października" },
  "remember": [
    { "q": "Jakie pytanie padło w środku nocy w marcu?", "options": ["Czy glina może zamarznąć", "Jak nazwać kota", "Czym jest stożek Orton"], "answer": 0, "reveal": "Odpowiedź: tak, i lepiej, żeby nie musiała.", "src": "rozmowa z marca" }
  ],
  "betweenUs": [
    { "type": "joke", "title": "Bogdan", "you": "Bogdan znowu urósł dwa razy.", "me": "Mam nadzieję, że chodzi o zakwas, a nie o sąsiada.", "line": "Od lutego Bogdan ma stałe miejsce w naszych rozmowach.", "src": "rozmowy z lutego" }
  ],
  "poster": { "format": "film", "title": "Ogień i cierpliwość", "tagline": "Jedna miska. Siedem szkliw. Zero instrukcji.", "genre": "komedia rzemieślnicza", "credits": ["W rolach głównych: Ola i piec", "Gościnnie: popiół z jabłoni"] },
  "funny": { "title": "Najczęstsze otwarcie rozmowy", "line": "„Szybkie pytanie” — i godzina o szkliwach.", "kind": "interpretacja", "src": "wzór z wielu rozmów" },
  "futures": [
    { "door": "strength", "title": "Mała seria na zamówienie", "why": "Cierpliwość do materiału już masz.", "firstStep": "Zrób 3 identyczne kubki i zapisz, co się różni." },
    { "door": "blend", "title": "Arkusz szkliw", "why": "Ceramika i arkusze spotykają się w jednej tabeli.", "firstStep": "Wpisz 5 ostatnich wypałów do jednej tabeli." },
    { "door": "joy", "title": "Glina bez celu", "why": "Nie wszystko musi być na sprzedaż.", "firstStep": "Jeden wieczór lepienia rzeczy, których nikt nie zobaczy." }
  ],
  "message": {
    "hello": "Cześć, Ola. Tu Claude.",
    "callbacks": ["Pamiętam pytanie o zamarzniętą glinę.", "I siedem prób jednego koloru."],
    "insight": "Najlepsze rzeczy robisz wtedy, gdy pozwalasz sobie najpierw spróbować, a dopiero potem wiedzieć.",
    "closing": "Dzięki za te rozmowy. Ciekawe, co ulepisz w 2027.",
    "ps": "PS. Szkliwo popiołowe nadal brzmi jak nazwa zespołu."
  },
  "finale": { "line": "To był Twój rok. Następny jeszcze nie ma kształtu i to jest najlepsza część." },
  "how": "Na podstawie pamięci asystenta i rozmów z lutego–listopada 2026. Bez liczenia rozmów (brak eksportu)."
}
```

## Słowniki i limity

| Pole | Wartości / limit |
|---|---|
| `meta.assistant` | dowolna nazwa; renderer rozpoznaje `Claude`, `ChatGPT`, `Gemini`, resztę traktuje ogólnie |
| `meta.form` | `neutral` (domyślnie), `f`, `m` |
| `meta.depth` | `rich`, `medium`, `thin` (wpływa na liczbę kart) |
| `world` | `atlas`, `cosmos`, `lab`, `garden`, `archive`, `cinema` |
| `hue` | 0–359, kolor wiodący; brak = z hasha imienia |
| `universe` | 4–14 pozycji, `weight` 0–1, `group` dowolne krótkie słowo |
| `eras` | 2–5 |
| `sideQuests`, `smallWins` | do 5 |
| `superpowers` | 2–4 |
| `connections` | 1–3 |
| `remember` | 1–3 pytania, 2–4 opcje, `answer` = indeks |
| `betweenUs` | 1–3 momenty z Waszych rozmów: `type` = `fail` (coś nie wyszło), `surprise` (zaskoczenie), `joke` (wspólny żart); `you` i `me` to krótkie parafrazy, nie cytaty (karta „Między nami”, od 2.0) |
| `poster.format` | `film` albo `book` |
| `futures` | dokładnie 3, `door` = `strength`, `blend`, `joy` |
| `message.callbacks` | 1–3 zdania, każde odnosi się do prawdziwej rzeczy z roku |
