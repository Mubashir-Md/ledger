import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from "path";

const dbPath = path.resolve(process.cwd(), "ledger.db");

let dbInstance: Database | null = null;

export async function getDb() {
  if (dbInstance) return dbInstance;

  dbInstance = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  await dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      raw_text TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      source TEXT DEFAULT 'chat'
    );

    CREATE TABLE IF NOT EXISTS commitments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      type TEXT CHECK(type IN ('yearly', 'monthly', 'weekly', 'daily')),
      status TEXT DEFAULT 'active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS event_commitments (
      event_id INTEGER,
      commitment_id INTEGER,
      FOREIGN KEY(event_id) REFERENCES events(id),
      FOREIGN KEY(commitment_id) REFERENCES commitments(id),
      PRIMARY KEY(event_id, commitment_id)
    );

    CREATE TABLE IF NOT EXISTS reflections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      honored_commitments TEXT NOT NULL,
      pending_commitments TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return dbInstance;
}
