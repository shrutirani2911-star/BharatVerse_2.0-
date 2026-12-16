/**
 * HeritageQuest Progress & Gamification Manager
 * Tracks XP, Level, Badges, and synchronizes with SQLite backend or LocalStorage
 */

class ProgressManager {
    constructor() {
        this.userId = localStorage.getItem('hq_user_id') || 'explorer_' + Math.random().toString(36).substr(2, 6);
        localStorage.setItem('hq_user_id', this.userId);

        this.xp = parseInt(localStorage.getItem('hq_xp') || '120', 10);
        this.level = Math.floor(this.xp / 100) + 1;
        this.completedChallenges = JSON.parse(localStorage.getItem('hq_challenges') || '["intro_tour"]');
        this.unlockedBadges = JSON.parse(localStorage.getItem('hq_badges') || '["curious_explorer"]');

        this.coins = parseInt(localStorage.getItem('hq_coins') !== null ? localStorage.getItem('hq_coins') : '50', 10);
        this.stats = JSON.parse(localStorage.getItem('hq_stats') || JSON.stringify({
            gamesPlayed: 0,
            gamesWon: 0,
            streak: 0,
            bestStreak: 0
        }));
        this.highScores = JSON.parse(localStorage.getItem('hq_highscores') || '{}');
        this.perks = JSON.parse(localStorage.getItem('hq_perks') || JSON.stringify({
            hints: 2,
            lives: 1,
            timeBoosts: 1,
            skips: 0
        }));
        this.soundEnabled = localStorage.getItem('hq_sound') !== 'false';
        this.audioCtx = null;
        this.levelTitles = [
            "Novice Explorer",
            "Heritage Apprentice",
            "Monument Detective",
            "Royal Chronicler",
            "Temple Architect",
            "Master Historian",
            "Heritage Legend"
        ];
        this.backendAvailable = true;

        this.init();
    }

    async init() {
        this.renderUI();
        this.updateGameCardBadges();
        await this.syncWithBackend();
    }

    async syncWithBackend() {
        try {
            const res = await fetch(`/api/progress?userId=${this.userId}`, { signal: AbortSignal.timeout(2500) });
            if (res.ok) {
                const data = await res.json();
                if (data.success && data.progress) {
                    this.xp = Math.max(this.xp, data.progress.xp || 0);
                    this.level = Math.floor(this.xp / 100) + 1;
                    this.completedChallenges = Array.from(new Set([...this.completedChallenges, ...(data.progress.completed_challenges || [])]));
                    this.unlockedBadges = Array.from(new Set([...this.unlockedBadges, ...(data.progress.unlocked_badges || [])]));
                    this.saveLocal();
                    this.renderUI();
                }
            }
        } catch (e) {
            this.backendAvailable = false;
        }
    }

    saveLocal() {
        localStorage.setItem('hq_xp', this.xp);
        localStorage.setItem('hq_level', this.level);
        localStorage.setItem('hq_challenges', JSON.stringify(this.completedChallenges));
        localStorage.setItem('hq_badges', JSON.stringify(this.unlockedBadges));
        localStorage.setItem('hq_coins', this.coins);
        localStorage.setItem('hq_stats', JSON.stringify(this.stats));
        localStorage.setItem('hq_highscores', JSON.stringify(this.highScores));
        localStorage.setItem('hq_perks', JSON.stringify(this.perks));
        localStorage.setItem('hq_sound', this.soundEnabled);
    }

    addCoins(amount, reason = "") {
        this.coins += amount;
        this.saveLocal();
        this.renderUI();
        this.playSound('coin');
        if (reason && window.showToast) {
            window.showToast(`🪙 +${amount} Heritage Coins! ${reason}`);
        }
    }

    spendCoins(amount, purpose = "") {
        if (this.coins >= amount) {
            this.coins -= amount;
            this.saveLocal();
            this.renderUI();
            this.playSound('powerup');
            if (purpose && window.showToast) {
                window.showToast(`🪙 Used ${amount} Coins: ${purpose}`);
            }
            return true;
        } else {
            this.playSound('wrong');
            if (window.showToast) {
                window.showToast(`⚠️ Need ${amount} Coins (You have ${this.coins}). Win games to earn more!`);
            }
            return false;
        }
    }

    usePerk(perkType) {
        const costs = { hints: 10, lives: 15, timeBoosts: 15, skips: 20 };
        const names = { hints: '50:50 Hint', lives: 'Extra Life', timeBoosts: '+30s Time Boost', skips: 'Question Skip' };

        if (this.perks[perkType] && this.perks[perkType] > 0) {
            this.perks[perkType]--;
            this.saveLocal();
            this.renderUI();
            this.playSound('powerup');
            if (window.showToast) {
                window.showToast(`⚡ Activated ${names[perkType]}! (${this.perks[perkType]} remaining)`);
            }
            return true;
        }

        const cost = costs[perkType] || 10;
        if (this.spendCoins(cost, names[perkType])) {
            return true;
        }
        return false;
    }

    buyPerk(perkType) {
        const costs = { hints: 10, lives: 15, timeBoosts: 15, skips: 20 };
        const names = { hints: '50:50 Hint', lives: 'Extra Life', timeBoosts: '+30s Time Boost', skips: 'Question Skip' };
        const cost = costs[perkType] || 10;

        if (this.spendCoins(cost, `Bought ${names[perkType]}`)) {
            this.perks[perkType] = (this.perks[perkType] || 0) + 1;
            this.saveLocal();
            this.renderUI();
            return true;
        }
        return false;
    }

    recordGameScore(gameId, difficulty = "medium", score = 0, isWin = true) {
        this.stats.gamesPlayed = (this.stats.gamesPlayed || 0) + 1;
        if (isWin) {
            this.stats.gamesWon = (this.stats.gamesWon || 0) + 1;
            this.stats.streak = (this.stats.streak || 0) + 1;
            if (this.stats.streak > (this.stats.bestStreak || 0)) {
                this.stats.bestStreak = this.stats.streak;
            }
        } else {
            this.stats.streak = 0;
        }

        if (!this.highScores[gameId]) {
            this.highScores[gameId] = {};
        }
        if (!this.highScores[gameId][difficulty]) {
            this.highScores[gameId][difficulty] = { best: 0, prev: 0 };
        }

        const currentEntry = this.highScores[gameId][difficulty];
        const prevScore = currentEntry.best;
        currentEntry.prev = score;
        const isNewBest = score > currentEntry.best;
        if (isNewBest) {
            currentEntry.best = score;
        }

        this.saveLocal();
        this.renderUI();
        this.updateGameCardBadges();

        try {
            fetch('/api/game-score', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: this.userId,
                    gameId: `${gameId}_${difficulty}`,
                    score,
                    maxScore: 100
                })
            });
        } catch (e) {}

        return {
            isNewBest,
            prevScore,
            bestScore: currentEntry.best,
            score
        };
    }

    getHighScore(gameId, difficulty = "medium") {
        if (this.highScores[gameId] && this.highScores[gameId][difficulty]) {
            return this.highScores[gameId][difficulty];
        }
        return { best: 0, prev: 0 };
    }

    getBestOverallScore(gameId) {
        const entry = this.highScores[gameId];
        if (!entry) return 0;
        let max = 0;
        ['easy', 'medium', 'hard'].forEach(diff => {
            if (entry[diff] && entry[diff].best > max) {
                max = entry[diff].best;
            }
        });
        return max;
    }

    getPlayerTitle() {
        const idx = Math.min(Math.max(this.level - 1, 0), this.levelTitles.length - 1);
        return this.levelTitles[idx];
    }

    getOverallProgress() {
        const uniqueGames = Object.keys(this.highScores).length;
        const totalGames = 15;
        const gameProgress = Math.min(uniqueGames / totalGames, 1) * 60;
        const badgeProgress = Math.min((this.unlockedBadges?.length || 1) / 6, 1) * 25;
        const levelProgress = Math.min(this.level / 10, 1) * 15;
        return Math.round(gameProgress + badgeProgress + levelProgress);
    }

    async addXP(points, challengeId = null, badgeId = null) {
        const oldLevel = this.level;
        this.xp += points;
        this.level = Math.floor(this.xp / 100) + 1;

        if (challengeId && !this.completedChallenges.includes(challengeId)) {
            this.completedChallenges.push(challengeId);
        }
        if (badgeId && !this.unlockedBadges.includes(badgeId)) {
            this.unlockedBadges.push(badgeId);
            this.showBadgeModal(badgeId);
        }

        this.saveLocal();
        this.renderUI();

        if (this.level > oldLevel) {
            this.playSound('levelup');
            this.addCoins(25, "Level Up Bonus!");
            if (window.showToast) {
                window.showToast(`🎉 Level Up! You are now Level ${this.level}: ${this.getPlayerTitle()}! (+25 Coins Bonus)`);
            }
        }

        try {
            await fetch('/api/progress', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: this.userId,
                    xpGained: points,
                    challengeId,
                    badgeId
                })
            });
        } catch (e) {}
    }

    initAudio() {
        if (!this.audioCtx && typeof window.AudioContext !== 'undefined') {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playSound(type) {
        if (!this.soundEnabled) return;
        try {
            this.initAudio();
            if (!this.audioCtx) return;
            if (this.audioCtx.state === 'suspended') {
                this.audioCtx.resume();
            }

            const ctx = this.audioCtx;
            const now = ctx.currentTime;

            if (type === 'click') {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(600, now);
                osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.linearRampToValueAtTime(0.01, now + 0.05);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 0.05);
            } else if (type === 'correct') {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(523.25, now);
                osc.frequency.setValueAtTime(659.25, now + 0.08);
                osc.frequency.setValueAtTime(783.99, now + 0.16);
                gain.gain.setValueAtTime(0.12, now);
                gain.gain.linearRampToValueAtTime(0.01, now + 0.35);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 0.35);
            } else if (type === 'wrong') {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(220, now);
                osc.frequency.linearRampToValueAtTime(150, now + 0.2);
                gain.gain.setValueAtTime(0.12, now);
                gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 0.25);
            } else if (type === 'coin') {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(987.77, now);
                osc.frequency.setValueAtTime(1318.51, now + 0.08);
                gain.gain.setValueAtTime(0.15, now);
                gain.gain.linearRampToValueAtTime(0.01, now + 0.4);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 0.4);
            } else if (type === 'powerup') {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(440, now);
                osc.frequency.exponentialRampToValueAtTime(880, now + 0.2);
                gain.gain.setValueAtTime(0.15, now);
                gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 0.25);
            } else if (type === 'victory' || type === 'levelup') {
                const notes = [523.25, 659.25, 783.99, 1046.50];
                notes.forEach((freq, i) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(freq, now + i * 0.1);
                    gain.gain.setValueAtTime(0.15, now + i * 0.1);
                    gain.gain.linearRampToValueAtTime(0.01, now + i * 0.1 + 0.35);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now + i * 0.1);
                    osc.stop(now + i * 0.1 + 0.35);
                });
            }
        } catch (e) {}
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        this.saveLocal();
        this.renderUI();
        if (window.showToast) {
            window.showToast(this.soundEnabled ? "🔊 Sound Effects: ON" : "🔇 Sound Effects: MUTED");
        }
    }

    renderUI() {
        const xpEl = document.getElementById('userXP');
        const levelEl = document.getElementById('userLevel');
        const xpBarEl = document.getElementById('userXPBar');
        const coinsEl = document.getElementById('userCoins');

        if (xpEl) xpEl.textContent = `${this.xp} XP`;
        if (levelEl) levelEl.textContent = `Lvl ${this.level}`;
        if (coinsEl) coinsEl.textContent = this.coins;
        if (xpBarEl) {
            const currentLevelXP = this.xp % 100;
            xpBarEl.style.width = `${currentLevelXP}%`;
        }

        const hubTitle = document.getElementById('hubPlayerTitle');
        const hubLevel = document.getElementById('hubLevel');
        const hubXPText = document.getElementById('hubXPText');
        const hubXPBar = document.getElementById('hubXPBar');
        const hubCoins = document.getElementById('hubCoins');
        const hubPlayed = document.getElementById('hubGamesPlayed');
        const hubWon = document.getElementById('hubGamesWon');
        const hubMastery = document.getElementById('hubMastery');
        const hubStreak = document.getElementById('hubStreak');
        const soundBtn = document.getElementById('soundToggleBtn');

        if (hubTitle) hubTitle.textContent = this.getPlayerTitle();
        if (hubLevel) hubLevel.textContent = `Level ${this.level}`;
        if (hubXPText) hubXPText.textContent = `${this.xp % 100} / 100 XP to Level ${this.level + 1}`;
        if (hubXPBar) hubXPBar.style.width = `${this.xp % 100}%`;
        if (hubCoins) hubCoins.textContent = this.coins;
        if (hubPlayed) hubPlayed.textContent = this.stats.gamesPlayed || 0;
        if (hubWon) hubWon.textContent = this.stats.gamesWon || 0;
        if (hubStreak) hubStreak.textContent = `${this.stats.streak || 0} 🔥`;
        if (hubMastery) hubMastery.textContent = `${this.getOverallProgress()}%`;

        const pHints = document.getElementById('perkCountHints');
        const pLives = document.getElementById('perkCountLives');
        const pTime = document.getElementById('perkCountTime');
        const pSkips = document.getElementById('perkCountSkips');

        if (pHints) pHints.textContent = this.perks.hints || 0;
        if (pLives) pLives.textContent = this.perks.lives || 0;
        if (pTime) pTime.textContent = this.perks.timeBoosts || 0;
        if (pSkips) pSkips.textContent = this.perks.skips || 0;

        if (soundBtn) {
            soundBtn.innerHTML = this.soundEnabled ? '<i class="fa-solid fa-volume-high"></i>' : '<i class="fa-solid fa-volume-xmark"></i>';
            soundBtn.title = this.soundEnabled ? "Mute game sounds" : "Enable game sounds";
        }
    }

    updateGameCardBadges() {
        const cards = document.querySelectorAll('.game-card');
        cards.forEach(card => {
            const playBtn = card.querySelector('.play-btn');
            const play3dBtn = card.querySelector('.play-3d-btn');
            const gameId = playBtn?.dataset.game || play3dBtn?.dataset['3d'];
            if (!gameId) return;

            const best = this.getBestOverallScore(gameId);
            let badge = card.querySelector('.card-best-score-badge');
            if (!badge) {
                badge = document.createElement('div');
                badge.className = 'card-best-score-badge';
                const cardIcon = card.querySelector('.game-card-icon') || card.querySelector('.three-d-card-preview');
                if (cardIcon && cardIcon.nextSibling) {
                    card.insertBefore(badge, cardIcon.nextSibling);
                } else {
                    card.appendChild(badge);
                }
            }
            if (best > 0) {
                badge.innerHTML = `<i class="fa-solid fa-trophy"></i> Best: <strong>${best} pts</strong>`;
                badge.style.display = 'inline-flex';
            } else {
                badge.innerHTML = `<i class="fa-solid fa-play"></i> Ready to play`;
                badge.style.display = 'inline-flex';
            }
        });
    }

    showBadgeModal(badgeId) {
        const badges = (window.HeritageData && window.HeritageData.achievements) ? window.HeritageData.achievements : [
            { id: "harappan_explorer", title: "Harappan Explorer", icon: "🏺", desc: "Constructed a planned Bronze Age city!" },
            { id: "temple_architect", title: "Temple Architect", icon: "🛕", desc: "Mastered sacred stone temple anatomy!" },
            { id: "artifact_detective", title: "Artifact Detective", icon: "🔍", desc: "Identified ancient historical artifacts!" },
            { id: "timeline_master", title: "Timeline Master", icon: "⏳", desc: "Mastered Indian historical chronology!" },
            { id: "monument_detective", title: "Monument Detective", icon: "🏰", desc: "Uncovered structural secrets of Indian monuments!" },
            { id: "culture_virtuoso", title: "Culture Virtuoso", icon: "🎨", desc: "Discovered living folk arts & traditions!" }
        ];

        const badge = badges.find(b => b.id === badgeId) || {
            title: "Heritage Explorer",
            icon: "🏆",
            desc: "Completed an important historical challenge!"
        };

        this.playSound('victory');
        this.addCoins(30, "Badge Trophy Award!");
        if (window.showToast) {
            window.showToast(`🏅 Badge Unlocked: ${badge.icon} ${badge.title}! (+50 XP & +30 Coins)`);
        }
    }
}

window.progressManager = new ProgressManager();
