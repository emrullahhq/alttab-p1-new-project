// Eski şemayla oluşturulmuş veritabanının otomatik güncellenmesi.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Database from "better-sqlite3";
import { afterEach, expect, test } from "vitest";
import { closeDb } from "@/lib/db";
import { getEventDetail } from "@/lib/services";
import { unwrap } from "./helpers";

let folder: string;

afterEach(() => {
  closeDb();
  rmSync(folder, { recursive: true });
});

test("description kolonu olmayan veritabanına kolon eklenir", () => {
  folder = mkdtempSync(join(tmpdir(), "etkinlik-kayit-"));
  process.env.DATABASE_PATH = join(folder, "old.db");
  const old = new Database(process.env.DATABASE_PATH);
  old.exec(`
    CREATE TABLE events (
      id INTEGER PRIMARY KEY, title TEXT NOT NULL, date TEXT NOT NULL,
      location TEXT NOT NULL, capacity INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );
    INSERT INTO events VALUES (1, 'Eski', '2030-01-01', 'Ankara', 5, 'x');
  `);
  old.close();

  expect(unwrap(getEventDetail(1)).event.description).toBe("");
});
