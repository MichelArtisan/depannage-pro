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

db.exec(`
  CREATE TABLE IF NOT EXISTS user_reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ip TEXT NOT NULL,
    author TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
    text TEXT NOT NULL,
    service TEXT DEFAULT '',
    zone TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    approved INTEGER DEFAULT 0
  );
`)

db.exec(`
  CREATE TABLE IF NOT EXISTS tech_votes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tech_id INTEGER NOT NULL,
    ip TEXT NOT NULL,
    star INTEGER NOT NULL CHECK(star BETWEEN 1 AND 5),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(tech_id, ip)
  );

  CREATE TABLE IF NOT EXISTS tech_stats (
    tech_id INTEGER PRIMARY KEY,
    total_score REAL NOT NULL,
    vote_count INTEGER NOT NULL
  );
`)

db.exec(`
  CREATE TABLE IF NOT EXISTS city_photos (
    slug TEXT PRIMARY KEY,
    url TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`)

export default db
