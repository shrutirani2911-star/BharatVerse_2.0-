const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');
const heritageData = require('./data/heritageData');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ==========================================
// API ROUTES
// ==========================================

// 1. All Content & Eras
app.get('/api/content', (req, res) => {
    res.json({
        success: true,
        data: heritageData
    });
});

// 2. 3D Artifacts
app.get('/api/artifacts', (req, res) => {
    res.json({
        success: true,
        artifacts: heritageData.artifacts3D
    });
});

// 3. 3D Monuments & Hotspots
app.get('/api/monuments', (req, res) => {
    res.json({
        success: true,
        monuments: heritageData.learningToys3D.monumentExplorer
    });
});

// 4. Interactive Timeline Data
app.get('/api/timeline', (req, res) => {
    res.json({
        success: true,
        timeline: heritageData.timeline
    });
});

// 5. User Progress (XP, Level, Badges)
app.get('/api/progress', (req, res) => {
    const userId = req.query.userId || 'explorer_default';

    db.get('SELECT * FROM user_progress WHERE user_id = ?', [userId], (err, row) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        if (!row) {
            const defaultProgress = {
                user_id: userId,
                xp: 0,
                level: 1,
                coins: 50,
                completed_challenges: [],
                unlocked_badges: []
            };
            return res.json({ success: true, progress: defaultProgress });
        }

        res.json({
            success: true,
            progress: {
                user_id: row.user_id,
                xp: row.xp,
                level: row.level,
                coins: row.coins !== undefined ? row.coins : 50,
                completed_challenges: JSON.parse(row.completed_challenges || '[]'),
                unlocked_badges: JSON.parse(row.unlocked_badges || '[]')
            }
        });
    });
});

// 6. Update User Progress / Award XP / Coins
app.post('/api/progress', (req, res) => {
    const { userId = 'explorer_default', xpGained = 0, coinsGained = 0, challengeId, badgeId } = req.body;

    db.get('SELECT * FROM user_progress WHERE user_id = ?', [userId], (err, row) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }

        let currentXP = row ? row.xp : 0;
        let currentCoins = row && row.coins !== undefined ? row.coins : 50;
        let challenges = row ? JSON.parse(row.completed_challenges || '[]') : [];
        let badges = row ? JSON.parse(row.unlocked_badges || '[]') : [];

        currentXP += Number(xpGained);
        currentCoins += Number(coinsGained);
        const calculatedLevel = Math.floor(currentXP / 100) + 1;

        if (challengeId && !challenges.includes(challengeId)) {
            challenges.push(challengeId);
        }
        if (badgeId && !badges.includes(badgeId)) {
            badges.push(badgeId);
        }

        const sql = `
            INSERT INTO user_progress (user_id, xp, level, coins, completed_challenges, unlocked_badges, last_active)
            VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(user_id) DO UPDATE SET
                xp = excluded.xp,
                level = excluded.level,
                coins = excluded.coins,
                completed_challenges = excluded.completed_challenges,
                unlocked_badges = excluded.unlocked_badges,
                last_active = CURRENT_TIMESTAMP
        `;

        db.run(sql, [userId, currentXP, calculatedLevel, currentCoins, JSON.stringify(challenges), JSON.stringify(badges)], function(updateErr) {
            if (updateErr) {
                return res.status(500).json({ success: false, error: updateErr.message });
            }
            res.json({
                success: true,
                progress: {
                    user_id: userId,
                    xp: currentXP,
                    level: calculatedLevel,
                    coins: currentCoins,
                    completed_challenges: challenges,
                    unlocked_badges: badges,
                    xpGained,
                    coinsGained
                }
            });
        });
    });
});

// 7. Save Game Score
app.post('/api/game-score', (req, res) => {
    const { userId = 'explorer_default', gameId, score, maxScore = 100, timeSpent = 0 } = req.body;

    if (!gameId || score === undefined) {
        return res.status(400).json({ success: false, error: 'gameId and score are required.' });
    }

    db.run(
        'INSERT INTO game_scores (user_id, game_id, score, max_score, time_spent) VALUES (?, ?, ?, ?, ?)',
        [userId, gameId, score, maxScore, timeSpent],
        function(err) {
            if (err) {
                return res.status(500).json({ success: false, error: err.message });
            }

            // Award XP proportional to score (e.g. 50% of score earned as XP)
            const earnedXP = Math.round(score * 0.5);
            res.json({
                success: true,
                scoreId: this.lastID,
                earnedXP
            });
        }
    );
});

// 8. Achievements List
app.get('/api/achievements', (req, res) => {
    res.json({
        success: true,
        achievements: heritageData.achievements
    });
});

// 9. Leaderboard
app.get('/api/leaderboard', (req, res) => {
    db.all(
        'SELECT user_id, xp, level FROM user_progress ORDER BY xp DESC LIMIT 10',
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({ success: false, error: err.message });
            }
            res.json({ success: true, leaderboard: rows });
        }
    );
});

// 10. Authentication & Profile Routes
app.post('/api/auth/register', (req, res) => {
    const { username, name, email, password, avatar = 'maharaja' } = req.body;
    if (!username || !name) {
        return res.status(400).json({ success: false, error: 'Username and Name are required.' });
    }

    const userId = 'exp_' + username.toLowerCase().replace(/[^a-z0-9_]/g, '');

    db.run(
        'INSERT INTO users (id, username, email, name, password_hash, avatar) VALUES (?, ?, ?, ?, ?, ?)',
        [userId, username.toLowerCase(), email || '', name, password || '', avatar],
        function(err) {
            if (err) {
                if (err.message.includes('UNIQUE')) {
                    return res.status(409).json({ success: false, error: 'Username or email already exists.' });
                }
                return res.status(500).json({ success: false, error: err.message });
            }

            // Create initial progress record
            db.run(
                `INSERT OR IGNORE INTO user_progress (user_id, xp, level, coins, completed_challenges, unlocked_badges)
                 VALUES (?, 120, 1, 50, '["intro_tour"]', '["curious_explorer"]')`,
                [userId],
                (progErr) => {
                    res.json({
                        success: true,
                        user: {
                            id: userId,
                            username: username.toLowerCase(),
                            name,
                            email,
                            avatar,
                            xp: 120,
                            level: 1,
                            coins: 50,
                            role: 'Novice Explorer'
                        }
                    });
                }
            );
        }
    );
});

app.post('/api/auth/login', (req, res) => {
    const { identifier, password } = req.body;
    if (!identifier) {
        return res.status(400).json({ success: false, error: 'Username or email required.' });
    }

    const query = 'SELECT * FROM users WHERE username = ? OR email = ?';
    db.get(query, [identifier.toLowerCase(), identifier.toLowerCase()], (err, user) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        if (!user) {
            return res.status(404).json({ success: false, error: 'Explorer account not found.' });
        }

        // Fetch user progress
        db.get('SELECT * FROM user_progress WHERE user_id = ?', [user.id], (pErr, prog) => {
            const xp = prog ? prog.xp : 120;
            const level = prog ? prog.level : Math.floor(xp / 100) + 1;
            const coins = prog && prog.coins !== undefined ? prog.coins : 50;

            res.json({
                success: true,
                user: {
                    id: user.id,
                    username: user.username,
                    name: user.name,
                    email: user.email,
                    avatar: user.avatar,
                    xp,
                    level,
                    coins,
                    role: level >= 5 ? 'Royal Chronicler' : level >= 3 ? 'Monument Detective' : 'Novice Explorer',
                    completed_challenges: prog ? JSON.parse(prog.completed_challenges || '[]') : [],
                    unlocked_badges: prog ? JSON.parse(prog.unlocked_badges || '[]') : []
                }
            });
        });
    });
});

app.post('/api/auth/profile', (req, res) => {
    const { userId, name, avatar } = req.body;
    if (!userId) {
        return res.status(400).json({ success: false, error: 'User ID is required.' });
    }

    db.run(
        'UPDATE users SET name = COALESCE(?, name), avatar = COALESCE(?, avatar) WHERE id = ?',
        [name, avatar, userId],
        function(err) {
            if (err) {
                return res.status(500).json({ success: false, error: err.message });
            }
            res.json({ success: true, updated: { name, avatar } });
        }
    );
});

// 10. Submit Feedback
app.post('/api/feedback', (req, res) => {
    const { userId = 'explorer_default', name, email, deviceType, rating = 5, category = 'General', message } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).json({ success: false, error: 'Name is required' });
    }
    if (!message || !message.trim()) {
        return res.status(400).json({ success: false, error: 'Feedback message is required' });
    }

    const cleanRating = Math.max(1, Math.min(5, parseInt(rating, 10) || 5));

    db.run(
        `INSERT INTO feedbacks (user_id, name, email, device_type, rating, category, message)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, name.trim(), email ? email.trim() : null, deviceType || 'Desktop', cleanRating, category, message.trim()],
        function(err) {
            if (err) {
                return res.status(500).json({ success: false, error: err.message });
            }

            const feedbackId = this.lastID;
            const xpGained = 25;
            const coinsGained = 10;

            db.get('SELECT * FROM user_progress WHERE user_id = ?', [userId], (pErr, row) => {
                let currentXP = row ? row.xp : 0;
                let currentCoins = row && row.coins !== undefined ? row.coins : 50;
                let challenges = row ? JSON.parse(row.completed_challenges || '[]') : [];
                let badges = row ? JSON.parse(row.unlocked_badges || '[]') : [];

                currentXP += xpGained;
                currentCoins += coinsGained;
                const calculatedLevel = Math.floor(currentXP / 100) + 1;

                if (!challenges.includes('community_feedback')) {
                    challenges.push('community_feedback');
                }
                if (currentXP >= 150 && !badges.includes('heritage_patron')) {
                    badges.push('heritage_patron');
                }

                db.run(
                    `INSERT INTO user_progress (user_id, xp, level, coins, completed_challenges, unlocked_badges, last_active)
                     VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
                     ON CONFLICT(user_id) DO UPDATE SET
                        xp = ?, level = ?, coins = ?, completed_challenges = ?, unlocked_badges = ?, last_active = CURRENT_TIMESTAMP`,
                    [
                        userId, currentXP, calculatedLevel, currentCoins, JSON.stringify(challenges), JSON.stringify(badges),
                        currentXP, calculatedLevel, currentCoins, JSON.stringify(challenges), JSON.stringify(badges)
                    ],
                    (updateErr) => {
                        res.json({
                            success: true,
                            feedbackId: feedbackId,
                            message: 'Feedback recorded successfully! 25 XP & 10 Coins awarded.',
                            xpAwarded: xpGained,
                            coinsAwarded: coinsGained,
                            newXP: currentXP,
                            newCoins: currentCoins,
                            newLevel: calculatedLevel
                        });
                    }
                );
            });
        }
    );
});

// 11. Get Recent Feedback
app.get('/api/feedback', (req, res) => {
    db.all(
        `SELECT id, user_id, name, device_type, rating, category, message, created_at
         FROM feedbacks
         ORDER BY id DESC LIMIT 10`,
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({ success: false, error: err.message });
            }
            res.json({ success: true, feedbacks: rows || [] });
        }
    );
});

// Start Server
app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(` HeritageQuest Platform is running at:`);
    console.log(` http://localhost:${PORT}`);
    console.log(` SQLite Database connected and ready`);
    console.log(`====================================================`);
});
