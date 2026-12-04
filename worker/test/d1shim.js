// Minimalna atrapa D1 na node:sqlite, tylko do testów (prepare/bind/run/first).
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

export function makeDB() {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../migrations/0001_init.sql", import.meta.url), "utf8"));
  return {
    raw: db,
    prepare(sql) {
      return { bind: (...a) => ({
        run: async () => { db.prepare(sql).run(...a); return { success: true }; },
        first: async () => db.prepare(sql).get(...a) ?? null,
      }) };
    },
  };
}
