
export async function initializeDatabase(db) {
    await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS terms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      term TEXT NOT NULL,
      pronunciation TEXT,
      category_id INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );

    CREATE TABLE IF NOT EXISTS translations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      term_id INTEGER NOT NULL,
      language TEXT NOT NULL,
      translation TEXT NOT NULL,
      FOREIGN KEY (term_id) REFERENCES terms(id) ON DELETE CASCADE,
      UNIQUE(term_id, language)
    );

    CREATE TABLE IF NOT EXISTS definitions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      term_id INTEGER NOT NULL,
      language TEXT NOT NULL,
      definition TEXT,
      simple_explanation TEXT,
      FOREIGN KEY (term_id) REFERENCES terms(id) ON DELETE CASCADE,
      UNIQUE(term_id, language)
    );

    CREATE TABLE IF NOT EXISTS examples (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      term_id INTEGER NOT NULL,
      language TEXT NOT NULL,
      content TEXT NOT NULL,
      FOREIGN KEY (term_id) REFERENCES terms(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS related_terms (
      term_id INTEGER NOT NULL,
      related_term_id INTEGER NOT NULL,
      PRIMARY KEY (term_id, related_term_id),
      FOREIGN KEY (term_id) REFERENCES terms(id) ON DELETE CASCADE,
      FOREIGN KEY (related_term_id) REFERENCES terms(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS favorites (
      term_id INTEGER PRIMARY KEY,
      saved_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (term_id) REFERENCES terms(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS recent_terms (
      term_id INTEGER PRIMARY KEY,
      viewed_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (term_id) REFERENCES terms(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS learning_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      study_date TEXT NOT NULL UNIQUE,
      terms_learned INTEGER DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_terms_category
    ON terms(category_id);

    CREATE INDEX IF NOT EXISTS idx_translations_term
    ON translations(term_id);

    CREATE INDEX IF NOT EXISTS idx_terms_name
    ON terms(term);
  `);

    await db.execAsync('PRAGMA foreign_keys = ON;');
}
