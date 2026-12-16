/**
 * HeritageQuest Educational Games Engine
 * Manages all 6 interactive games + Quizzes + Memory Game + Royal Dress Game
 */

class HeritageGamesEngine {
    constructor() {
        this.currentGameType = null;
        this.currentStepIndex = 0;
        this.score = 0;
        this.difficulty = 'medium';
        this.timer = 120;
        this.timerInterval = null;
        this.data = null;
        this.timerDurations = { easy: 160, medium: 120, hard: 70 };
    }

    setDifficulty(diff) {
        if (!['easy', 'medium', 'hard'].includes(diff)) return;
        this.difficulty = diff;
        this.updateDifficultyUI();
        this.restart();
    }

    updateDifficultyUI() {
        ['easy', 'medium', 'hard'].forEach(d => {
            const btn = document.getElementById(`threeDDiff_${d}`);
            if (btn) {
                if (d === this.difficulty) btn.classList.add('active');
                else btn.classList.remove('active');
            }
        });

        const bestEl = document.getElementById('threeDBestScore');
        if (bestEl && this.currentGameType && window.progressManager) {
            const scoreData = window.progressManager.getHighScore('3d_' + this.currentGameType, this.difficulty);
            bestEl.textContent = scoreData.best || 0;
        }
    }

    start3DGame(gameId) {
        this.currentGameType = gameId;
        this.currentStepIndex = 0;
        this.score = 0;
        this.timer = this.timerDurations[this.difficulty] || 120;

        const modal = document.getElementById('civilization3DModal');
        if (!modal) return;
        modal.classList.add('active');
        modal.setAttribute('data-3d-theme', gameId);

        const gamesData = window.HeritageData?.games;
        let gameConfig = null;

        if (gameId === 'city') gameConfig = gamesData?.cityBuilder;
        else if (gameId === 'temple') gameConfig = gamesData?.templeBuilder;
        else if (gameId === 'artifact') gameConfig = gamesData?.matchArtifact;
        else if (gameId === 'timeline') gameConfig = gamesData?.timelinePuzzle;
        else if (gameId === 'monument' || gameId === 'fort') gameConfig = gamesData?.monumentExplorerGame;
        else if (gameId === 'court' || gameId === 'cultural') gameConfig = gamesData?.culturalIdentifier;
        else gameConfig = gamesData?.cityBuilder;

        this.data = gameConfig;

        if (window.threeSceneManager) {
            window.threeSceneManager.init('threeDCanvas', 'threeDCanvasWrap', gameId);
        }

        this.renderSidebar();
        this.updateDifficultyUI();
        this.startTimer();
        this.showStep();
    }

    renderSidebar() {
        const d = this.data;
        if (!d) return;

        const titleEl = document.getElementById('threeDTitle');
        const goalEl = document.getElementById('threeDGoal');
        const learnEl = document.getElementById('threeDLearn');
        const scoreEl = document.getElementById('threeDScore');
        const bestEl = document.getElementById('threeDBestScore');
        const timeEl = document.getElementById('threeDTime');
        const progressBar = document.getElementById('threeDProgressBar');

        if (titleEl) titleEl.textContent = d.name;
        if (goalEl) goalEl.textContent = d.goal || "Complete all educational challenges.";
        if (learnEl) learnEl.textContent = d.educationalTakeaway || "Historical planning and architecture.";
        if (scoreEl) scoreEl.textContent = "0";
        if (timeEl) timeEl.textContent = this.timer;
        if (progressBar) progressBar.style.width = "0%";

        if (bestEl && this.currentGameType && window.progressManager) {
            const scoreData = window.progressManager.getHighScore('3d_' + this.currentGameType, this.difficulty);
            bestEl.textContent = scoreData.best || 0;
        }

        ['easy', 'medium', 'hard'].forEach(diff => {
            const btn = document.getElementById(`threeDDiff_${diff}`);
            if (btn && !btn._bound) {
                btn._bound = true;
                btn.addEventListener('click', () => this.setDifficulty(diff));
            }
        });

        const hintBtn = document.getElementById('threeDHintPowerup');
        if (hintBtn && !hintBtn._bound) {
            hintBtn._bound = true;
            hintBtn.addEventListener('click', () => this.usePowerupHint());
        }

        const timeBtn = document.getElementById('threeDTimePowerup');
        if (timeBtn && !timeBtn._bound) {
            timeBtn._bound = true;
            timeBtn.addEventListener('click', () => this.usePowerupTime());
        }

        const skipBtn = document.getElementById('threeDSkipPowerup');
        if (skipBtn && !skipBtn._bound) {
            skipBtn._bound = true;
            skipBtn.addEventListener('click', () => this.usePowerupSkip());
        }
    }

    startTimer() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        const timeEl = document.getElementById('threeDTime');

        this.timerInterval = setInterval(() => {
            this.timer--;
            if (timeEl) timeEl.textContent = this.timer;
            if (this.timer <= 0) {
                clearInterval(this.timerInterval);
                if (window.showToast) window.showToast("Time's up! Calculating your score.");
                this.completeGame();
            }
        }, 1000);
    }

    usePowerupHint() {
        if (!window.progressManager?.usePerk('hints')) return;
        const d = this.data;
        const steps = d?.steps || d?.questions || d?.challenges || d?.events || [];
        const step = steps[this.currentStepIndex];
        if (!step) return;

        const correctIdx = step.correctOptionIndex !== undefined ? step.correctOptionIndex : (step.correctIndex !== undefined ? step.correctIndex : 0);
        const optionBtns = Array.from(document.querySelectorAll('#threeDOptions .three-d-option'));
        
        let removed = 0;
        optionBtns.forEach((btn, idx) => {
            if (idx !== correctIdx && removed < 2 && !btn.disabled) {
                btn.style.opacity = '0.35';
                btn.disabled = true;
                btn.innerHTML += ' ❌';
                removed++;
            }
        });

        this.showHint();
    }

    usePowerupTime() {
        if (!window.progressManager?.usePerk('timeBoosts')) return;
        this.timer += 30;
        const timeEl = document.getElementById('threeDTime');
        if (timeEl) timeEl.textContent = this.timer;
        if (window.showToast) window.showToast("⏳ +30 Seconds Time Boost Added!");
    }

    usePowerupSkip() {
        if (!window.progressManager?.usePerk('skips')) return;
        const stepPts = this.difficulty === 'hard' ? 35 : (this.difficulty === 'easy' ? 20 : 25);
        this.score += stepPts;
        const scoreEl = document.getElementById('threeDScore');
        if (scoreEl) scoreEl.textContent = this.score;
        if (window.showToast) window.showToast(`⏭️ Step auto-solved! +${stepPts} pts`);
        this.nextStep();
    }

    showStep() {
        const d = this.data;
        if (!d) return;

        const steps = d.steps || d.questions || d.challenges || d.events;
        if (!steps || this.currentStepIndex >= steps.length) {
            this.completeGame();
            return;
        }

        const step = steps[this.currentStepIndex];
        const taskLabel = document.getElementById('threeDTaskLabel');
        const questionEl = document.getElementById('threeDQuestion');
        const optionsEl = document.getElementById('threeDOptions');
        const progressBar = document.getElementById('threeDProgressBar');
        const hierarchyEl = document.getElementById('threeDHierarchy');

        if (taskLabel) taskLabel.textContent = `Task ${this.currentStepIndex + 1} of ${steps.length} (${this.difficulty.toUpperCase()})`;
        if (progressBar) progressBar.style.width = `${((this.currentStepIndex) / steps.length) * 100}%`;

        const promptText = step.instruction || step.question || step.clue || step.prompt || "Examine the 3D model:";
        if (questionEl) questionEl.textContent = promptText;

        if (hierarchyEl) {
            hierarchyEl.textContent = "Drag mouse or touch to rotate 3D view. Click elements to inspect.";
        }

        if (optionsEl) {
            optionsEl.innerHTML = "";
            const choices = step.options || [];

            if (choices.length > 0) {
                choices.forEach((opt, idx) => {
                    const btn = document.createElement('button');
                    btn.className = 'three-d-option';
                    btn.textContent = opt;
                    btn.addEventListener('click', () => this.handleAnswer(idx, step, btn));
                    optionsEl.appendChild(btn);
                });
            } else if (step.correctHotspot) {
                const hintBtn = document.createElement('button');
                hintBtn.className = 'three-d-option';
                hintBtn.textContent = `Inspect: ${step.correctHotspot}`;
                hintBtn.addEventListener('click', () => {
                    const pts = this.difficulty === 'hard' ? 45 : (this.difficulty === 'easy' ? 25 : 30);
                    this.score += pts;
                    if (window.progressManager) window.progressManager.playSound('correct');
                    if (window.showToast) window.showToast(`Found! +${pts} points: ${step.rewardText || 'Correct!'}`);
                    this.nextStep();
                });
                optionsEl.appendChild(hintBtn);
            }
        }
    }

    handleAnswer(selectedIndex, step, clickedBtn) {
        const correctIndex = step.correctOptionIndex !== undefined ? step.correctOptionIndex : (step.correctIndex !== undefined ? step.correctIndex : 0);
        const options = document.querySelectorAll('#threeDOptions .three-d-option');
        options.forEach(b => b.disabled = true);

        const scoreEl = document.getElementById('threeDScore');
        const hierarchyEl = document.getElementById('threeDHierarchy');
        const stepPts = this.difficulty === 'hard' ? 35 : (this.difficulty === 'easy' ? 20 : 25);

        if (selectedIndex === correctIndex) {
            clickedBtn.style.background = "#2e7d32";
            clickedBtn.style.borderColor = "#66bb6a";
            this.score += stepPts;
            if (scoreEl) scoreEl.textContent = this.score;

            if (hierarchyEl) {
                hierarchyEl.innerHTML = `<strong><i class="fa-solid fa-check"></i> Correct!</strong> ${step.explanation || 'Great historical deduction!'}`;
            }
            if (window.progressManager) window.progressManager.playSound('correct');
            if (window.showToast) window.showToast(`Correct! +${stepPts} points`);
        } else {
            clickedBtn.style.background = "#c62828";
            clickedBtn.style.borderColor = "#ef5350";
            if (options[correctIndex]) {
                options[correctIndex].style.background = "#2e7d32";
            }
            if (hierarchyEl) {
                hierarchyEl.innerHTML = `<strong><i class="fa-solid fa-lightbulb"></i> Explanation:</strong> ${step.explanation || 'Review the highlighted historical fact.'}`;
            }
            
            if (this.difficulty === 'hard') {
                this.score = Math.max(0, this.score - 10);
                if (scoreEl) scoreEl.textContent = this.score;
            }

            if (window.progressManager) window.progressManager.playSound('wrong');
            if (window.showToast) window.showToast(this.difficulty === 'hard' ? "Incorrect! -10 pts (Hard mode)" : "Review the educational explanation.");
        }
    }

    nextStep() {
        const d = this.data;
        const steps = d?.steps || d?.questions || d?.challenges || d?.events || [];
        if (this.currentStepIndex < steps.length - 1) {
            this.currentStepIndex++;
            this.showStep();
        } else {
            this.completeGame();
        }
    }

    showHint() {
        const d = this.data;
        const steps = d?.steps || d?.questions || d?.challenges || d?.events || [];
        const step = steps[this.currentStepIndex];
        const hierarchyEl = document.getElementById('threeDHierarchy');

        if (hierarchyEl && step) {
            const hint = step.explanation || "Examine the central 3D structure and review historical planning concepts.";
            hierarchyEl.innerHTML = `<strong><i class="fa-solid fa-wand-magic-sparkles"></i> Clue:</strong> ${hint}`;
        }
        if (window.showToast) window.showToast("Historical clue revealed in the feedback panel!");
    }

    restart() {
        this.currentStepIndex = 0;
        this.score = 0;
        this.timer = this.timerDurations[this.difficulty] || 120;
        const scoreEl = document.getElementById('threeDScore');
        if (scoreEl) scoreEl.textContent = "0";
        this.startTimer();
        this.showStep();
    }

    completeGame() {
        if (this.timerInterval) clearInterval(this.timerInterval);

        const questionEl = document.getElementById('threeDQuestion');
        const optionsEl = document.getElementById('threeDOptions');
        const hierarchyEl = document.getElementById('threeDHierarchy');
        const progressBar = document.getElementById('threeDProgressBar');

        if (progressBar) progressBar.style.width = "100%";

        const d = this.data;
        const badgeId = d?.badge ? d.id : "harappan_explorer";

        const coinsReward = this.difficulty === 'hard' ? 55 : (this.difficulty === 'easy' ? 20 : 35);
        const xpReward = this.difficulty === 'hard' ? 100 : (this.difficulty === 'easy' ? 40 : 60);

        let scoreStats = { isNewBest: false, bestScore: this.score, prevScore: 0 };
        if (window.progressManager) {
            scoreStats = window.progressManager.recordGameScore('3d_' + this.currentGameType, this.difficulty, this.score, this.score > 0);
            window.progressManager.addXP(this.score + xpReward, `completed_${this.currentGameType}`, badgeId);
            window.progressManager.addCoins(coinsReward, `3D ${d.name} (${this.difficulty.toUpperCase()})`);
            window.progressManager.playSound('victory');
        }

        const steps = d?.steps || d?.questions || d?.challenges || d?.events || [1, 2, 3];
        const stepPts = this.difficulty === 'hard' ? 35 : (this.difficulty === 'easy' ? 20 : 25);
        const maxScore = steps.length * stepPts;
        const ratio = maxScore > 0 ? this.score / maxScore : 1;
        const stars = ratio >= 0.8 ? "⭐⭐⭐" : (ratio >= 0.5 ? "⭐⭐" : "⭐");

        if (questionEl) {
            questionEl.innerHTML = `
                <div class="completion-celebration">
                    <div class="completion-stars">${stars}</div>
                    <div class="completion-score-line">
                        Final Score: <strong>${this.score} pts</strong>
                        ${scoreStats.isNewBest ? '<span class="new-best-pill">🏆 New Best!</span>' : `<small style="color:var(--muted); margin-left:8px;">(Best: ${scoreStats.bestScore})</small>`}
                    </div>
                    <div class="completion-rewards-pills">
                        <span class="reward-pill xp"><i class="fa-solid fa-bolt"></i> +${this.score + xpReward} XP</span>
                        <span class="reward-pill coins"><i class="fa-solid fa-coins"></i> +${coinsReward} Coins</span>
                    </div>
                </div>
            `;
        }

        if (optionsEl) {
            optionsEl.innerHTML = `
                <div style="display:flex; gap:8px; width:100%; margin-top:10px;">
                    <button class="primary-btn" style="flex:1;" id="playAgainBtn">
                        <i class="fa-solid fa-rotate-left"></i> Play Again
                    </button>
                    ${this.difficulty !== 'hard' ? `
                    <button class="primary-btn" style="flex:1; background: linear-gradient(135deg, #f97316, #ef4444);" id="tryHarderBtn">
                        <i class="fa-solid fa-fire"></i> Try Harder (1.5x Rewards)
                    </button>
                    ` : ''}
                </div>
            `;
            const playAgainBtn = document.getElementById('playAgainBtn');
            if (playAgainBtn) playAgainBtn.addEventListener('click', () => this.restart());

            const tryHarderBtn = document.getElementById('tryHarderBtn');
            if (tryHarderBtn) {
                tryHarderBtn.addEventListener('click', () => {
                    this.setDifficulty(this.difficulty === 'easy' ? 'medium' : 'hard');
                });
            }
        }

        if (hierarchyEl) {
            hierarchyEl.innerHTML = `
                <div style="background: rgba(102, 187, 106, 0.15); border: 1px solid #66bb6a; border-radius: 12px; padding: 12px;">
                    <strong><i class="fa-solid fa-graduation-cap"></i> Educational Achievement</strong>
                    <p style="margin-top: 6px; font-size: 0.92rem;">${d?.educationalTakeaway || 'You have deepened your understanding of Indian heritage and civilizational achievement!'}</p>
                    <small style="color: #ffb703; font-weight: 600;">+${coinsReward} Coins & +${xpReward} Explorer XP Awarded to your profile!</small>
                </div>
            `;
        }
    }

    closeModal() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        const modal = document.getElementById('civilization3DModal');
        if (modal) modal.classList.remove('active');

        if (window.threeSceneManager) {
            window.threeSceneManager.dispose();
        }
    }
}

window.heritageGamesEngine = new HeritageGamesEngine();

// Hook 3D game UI buttons
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('close3DGame');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => window.heritageGamesEngine.closeModal());
    }

    const nextBtn = document.getElementById('threeDNext');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => window.heritageGamesEngine.nextStep());
    }

    const restartBtn = document.getElementById('threeDRestart');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => window.heritageGamesEngine.restart());
    }

    const hintBtn = document.getElementById('threeDHint');
    if (hintBtn) {
        hintBtn.addEventListener('click', () => window.heritageGamesEngine.showHint());
    }
});
