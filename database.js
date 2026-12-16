const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, 'heritage.db');
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('Error connecting to SQLite database:', err.message);
    } else {
        console.log('Connected to HeritageQuest SQLite database at:', DB_PATH);
    }
});

// Initialize tables
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS user_progress (
            user_id TEXT PRIMARY KEY,
            xp INTEGER DEFAULT 0,
            level INTEGER DEFAULT 1,
            coins INTEGER DEFAULT 50,
            completed_challenges TEXT DEFAULT '[]',
            unlocked_badges TEXT DEFAULT '[]',
            last_active DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Add coins column gracefully if table already exists
    db.run(`ALTER TABLE user_progress ADD COLUMN coins INTEGER DEFAULT 50`, (err) => {
        // Ignored if column already exists
    });

    db.run(`
        CREATE TABLE IF NOT EXISTS game_scores (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            game_id TEXT NOT NULL,
            score INTEGER NOT NULL,
            max_score INTEGER DEFAULT 100,
            time_spent INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS achievements (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            badge_id TEXT NOT NULL,
            badge_title TEXT NOT NULL,
            badge_icon TEXT,
            earned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(user_id, badge_id)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            username TEXT UNIQUE NOT NULL,
            email TEXT,
            name TEXT NOT NULL,
            password_hash TEXT,
            avatar TEXT DEFAULT 'maharaja',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS feedbacks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT,
            name TEXT NOT NULL,
            email TEXT,
            device_type TEXT,
            rating INTEGER DEFAULT 5,
            category TEXT,
            message TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Ensure default demo user exists
    db.run(`
        INSERT OR IGNORE INTO user_progress (user_id, xp, level, completed_challenges, unlocked_badges)
        VALUES ('explorer_default', 120, 1, '["intro_tour"]', '["curious_explorer"]')
    `);
});

module.exports = db;
