const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');

function openDatabase() {
  const root = __dirname;
  const dataDirectory = path.resolve(process.env.CIPA_DATA_DIR || path.join(root, 'data'));
  fs.mkdirSync(dataDirectory, { recursive: true });

  const database = new Database(path.join(dataDirectory, 'portal-cipa.sqlite'));
  database.pragma('journal_mode = WAL');
  database.pragma('foreign_keys = ON');
  database.pragma('busy_timeout = 5000');
  database.exec(`
    CREATE TABLE IF NOT EXISTS content (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      payload TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS users (
      username TEXT PRIMARY KEY COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  const seed = fs.readFileSync(path.join(root, 'data', 'content.json'), 'utf8');
  database.prepare(`
    INSERT OR IGNORE INTO content (id, payload, updated_at)
    VALUES (1, ?, ?)
  `).run(seed, new Date().toISOString());

  return database;
}

module.exports = { openDatabase };
