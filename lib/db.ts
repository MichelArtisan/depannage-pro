import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data_db')
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })

const db = new Database(path.join(DATA_DIR, 'crm.db'))

db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS visitors (
    id TEXT PRIMARY KEY,
    ip TEXT,
    city TEXT DEFAULT 'Inconnu',
    country TEXT DEFAULT 'Inconnu',
    region TEXT DEFAULT 'Inconnu',
    device TEXT DEFAULT 'desktop',
    browser TEXT DEFAULT 'Inconnu',
    os TEXT DEFAULT 'Inconnu',
    referrer TEXT DEFAULT '',
    first_visit DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_visit DATETIME DEFAULT CURRENT_TIMESTAMP,
    visit_count INTEGER DEFAULT 1,
    lat REAL DEFAULT NULL,
    lng REAL DEFAULT NULL,
    geo_accuracy REAL DEFAULT NULL
  );

  CREATE TABLE IF NOT EXISTS page_views (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    visitor_id TEXT NOT NULL,
    page TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS clicks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    visitor_id TEXT NOT NULL,
    element TEXT NOT NULL,
    element_text TEXT DEFAULT '',
    page TEXT DEFAULT '/',
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`)

export default db
