-- Talie AI Friend Wrapped: jeden rekord na publikację, z terminem ważności.
CREATE TABLE IF NOT EXISTS wraps (
  id      TEXT PRIMARY KEY,      -- 128 losowych bitów, base64url (22 znaki)
  body    TEXT NOT NULL,         -- JSON AIWRAPPED v1
  created INTEGER NOT NULL,      -- ms od epoki
  expires INTEGER NOT NULL       -- ms od epoki
);
CREATE INDEX IF NOT EXISTS wraps_expires ON wraps (expires);

-- Licznik tempa zapisów: klucz to skrót IP z solą, okno godzinowe. Surowego IP nie zapisujemy.
CREATE TABLE IF NOT EXISTS rl (
  k TEXT NOT NULL,
  w INTEGER NOT NULL,
  n INTEGER NOT NULL,
  PRIMARY KEY (k, w)
);
