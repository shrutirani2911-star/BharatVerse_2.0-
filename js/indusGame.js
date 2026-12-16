/**
 * ============================================================================
 * INDUS VALLEY 3D GAME: MASTER GAME ENGINE & CONTROLLER (ENHANCED)
 * "Architect of the Lost Citadel & Lothal Port"
 * HeritageQuest Interactive Educational Platform
 * ============================================================================
 * Key Features:
 * - State Machine: LOADING -> MENU -> TUTORIAL -> PLAYING -> PAUSED ->
 *                  SUCCESS/GAME OVER -> HISTORICAL SUMMARY -> QUIZ ->
 *                  RESULT -> LEARNING ANALYSIS
 * - 3 Interactive Mini-Games:
 *   1. Citadel Wall Rebuilding Challenge (1:2:4 burnt bricks bond alignment)
 *   2. Great Bath Hydraulic Waterproofing (bitumen tar application on 6 sectors)
 *   3. Harappan Script Deciphering Chamber (matching 4 iconic steatite seals)
 * - Continuous Web Audio API Procedural Ambient Drone & Sitar-like Chimes
 * - Immediate Visual & Audio Feedback: Floating +XP & Coin Burst Animations
 * - Dual Input (WASD/Keyboard + Touch Virtual Joystick with visible base & knob)
 * - Auto-scaling sleek HUD with Lives (❤️❤️❤️), XP bar, level score, & mission checkboxes
 * - Graphics Quality Manager (High / Medium / Low) with 60 FPS optimization
 * - Full synchronization with window.progressManager & SQLite backend
 */

class IndusGameEngine {
    constructor() {
        this.isActive = false;
        this.isPaused = false;
        this.gameState = 'INIT';

        // Three.js Core
        this.container = null;
        this.canvas = null;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.clock = new THREE.Clock();
        this.animationId = null;

        // Subsystems
        this.world = null;
        this.audio = null;

        // Player & Physics
        this.player = null;
        this.playerLimbMeshes = {};
        this.playerVelocity = new THREE.Vector3();
        this.playerSpeed = 8.5;
        this.isGrounded = true;
        this.gravity = -24;
        this.jumpForce = 10.0;
        this.walkCycle = 0;
        this.keys = { forward: false, backward: false, left: false, right: false, jump: false, interact: false };

        // 3rd Person Follow Camera
        this.cameraDistance = 7.5;
        this.cameraMinDist = 3.5;
        this.cameraMaxDist = 16.0;
        this.cameraAngleH = 0;
        this.cameraAngleV = 0.32;
        this.isMouseDown = false;
        this.previousMousePosition = { x: 0, y: 0 };

        // Mobile Touch Virtual Joystick
        this.touchJoystick = {
            active: false,
            startX: 0,
            startY: 0,
            currentX: 0,
            currentY: 0,
            vector: new THREE.Vector2(0, 0)
        };
        this.touchCamera = {
            active: false,
            lastX: 0,
            lastY: 0
        };

        // Game State & Metrics
        this.currentLevelIndex = 0;
        this.score = 0;
        this.lives = 3;
        this.timer = 120;
        this.timerInterval = null;
        this.completedTasksThisLevel = new Set();
        this.collectedRelics = new Set();
        this.totalCorrectActions = 0;
        this.totalAttemptedActions = 0;
        this.levelStartTime = 0;

        // Interactive Proximity & Mini-Games
        this.nearbyTask = null;
        this.nearbyRelic = null;
        this.miniGameState = {
            brickPlaced: 0,
            bitumenSectorsCoated: new Set(),
            scriptCurrentIdx: 0,
            scriptScore: 0
        };

        // Quiz State
        this.quizCurrentIndex = 0;
        this.quizScore = 0;

        // Footstep timing
        this.footstepTimer = 0;

        // Bound Event Handlers
        this._onKeyDown = this.onKeyDown.bind(this);
        this._onKeyUp = this.onKeyUp.bind(this);
        this._onMouseDown = this.onMouseDown.bind(this);
        this._onMouseMove = this.onMouseMove.bind(this);
        this._onMouseUp = this.onMouseUp.bind(this);
        this._onWheel = this.onWheel.bind(this);
        this._onResize = this.onResize.bind(this);
        this._onTouchStart = this.onTouchStart.bind(this);
        this._onTouchMove = this.onTouchMove.bind(this);
        this._onTouchEnd = this.onTouchEnd.bind(this);
    }

    /* ------------------------------------------------------------------------
       1. INITIALIZATION & LIFECYCLE
       ------------------------------------------------------------------------ */
    start() {
        this.container = document.getElementById('indusGameModal');
        this.canvas = document.getElementById('indusCanvas');

        if (!this.container || !this.canvas) {
            console.error('IndusGameEngine: Canvas or Modal container not found in DOM.');
            return;
        }

        this.container.classList.add('active');
        this.isActive = true;
        this.isPaused = false;

        if (!this.audio) {
            this.audio = new IndusAudioEngine();
        }

        if (!this.checkWebGL()) {
            this.showWebGLError();
            return;
        }

        this.setGameState('LOADING');
        this.simulateLoading(() => {
            this.setupThreeCore();
            this.setGameState('MENU');
            this.audio.startAmbience();
        });
    }

    checkWebGL() {
        try {
            const testCanvas = document.createElement('canvas');
            return !!(window.WebGLRenderingContext && (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')));
        } catch (e) {
            return false;
        }
    }

    showWebGLError() {
        const errorBox = document.getElementById('indusLoadingTitle');
        if (errorBox) {
            errorBox.innerHTML = '<span style="color:#d9383a;"><i class="fa-solid fa-triangle-exclamation"></i> WebGL Not Supported</span><br><small style="font-size:0.9rem; color:#ccc;">Please enable WebGL in your browser to experience the 3D historical world.</small>';
        }
    }

    simulateLoading(onComplete) {
        const barFill = document.getElementById('indusLoadingBarFill');
        const factText = document.getElementById('indusLoadingFact');
        const facts = [
            "Indus brick architecture strictly maintained a 1:2:4 ratio across 1.5 million square kilometers.",
            "Lothal dockyard in Gujarat operated the world's first known tidal sluice basin.",
            "Mohenjo-daro had over 700 brick-lined freshwater wells and covered street drains.",
            "Harappan merchants traded carnelian beads and cotton textiles directly with ancient Mesopotamia."
        ];

        let progress = 0;
        let factIdx = 0;
        if (factText) factText.textContent = facts[0];

        const interval = setInterval(() => {
            progress += 14;
            if (barFill) barFill.style.width = `${progress}%`;

            if (progress % 28 === 0 && factText) {
                factIdx = (factIdx + 1) % facts.length;
                factText.textContent = facts[factIdx];
            }

            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(onComplete, 350);
            }
        }, 100);
    }

    setupThreeCore() {
        if (this.renderer) {
            this.renderer.dispose();
            this.renderer = null;
        }

        this.scene = new THREE.Scene();

        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;

        this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 500);
        this.camera.position.set(0, 5, 10);

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.15;

        this.world = new IndusGameWorld(this.scene, this.camera, this.renderer);
        this.bindEvents();
    }

    /* ------------------------------------------------------------------------
       2. STATE MACHINE & SCREEN SWITCHER
       ------------------------------------------------------------------------ */
    setGameState(state) {
        this.gameState = state;

        const overlays = [
            'indusLoadingScreen', 'indusMainMenuModal', 'indusTutorialModal',
            'indusHistoricalContextModal', 'indusPauseModal', 'indusGameOverModal',
            'indusSuccessModal', 'indusSummaryModal', 'indusQuizModal', 'indusAnalysisModal',
            'indusSettingsModal', 'indusBrickMiniGameModal', 'indusBitumenMiniGameModal', 'indusScriptMiniGameModal'
        ];
        overlays.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.remove('active');
        });

        const hud = document.getElementById('indusGameHUD');

        switch (state) {
            case 'LOADING':
                document.getElementById('indusLoadingScreen')?.classList.add('active');
                if (hud) hud.style.display = 'none';
                break;

            case 'MENU':
                document.getElementById('indusMainMenuModal')?.classList.add('active');
                if (hud) hud.style.display = 'none';
                this.audio.playBell();
                break;

            case 'TUTORIAL':
                document.getElementById('indusTutorialModal')?.classList.add('active');
                if (hud) hud.style.display = 'none';
                this.audio.playClick();
                break;

            case 'HISTORICAL_CONTEXT':
                document.getElementById('indusHistoricalContextModal')?.classList.add('active');
                if (hud) hud.style.display = 'none';
                this.audio.playClick();
                break;

            case 'PLAYING':
                if (hud) hud.style.display = 'block';
                this.isPaused = false;
                break;

            case 'PAUSED':
                document.getElementById('indusPauseModal')?.classList.add('active');
                this.isPaused = true;
                this.audio.playClick();
                break;

            case 'GAMEOVER':
                document.getElementById('indusGameOverModal')?.classList.add('active');
                if (hud) hud.style.display = 'none';
                this.audio.playError();
                break;

            case 'SUCCESS':
                document.getElementById('indusSuccessModal')?.classList.add('active');
                if (hud) hud.style.display = 'none';
                this.audio.playVictory();
                this.renderLevelSuccessScreen();
                break;

            case 'SUMMARY':
                document.getElementById('indusSummaryModal')?.classList.add('active');
                if (hud) hud.style.display = 'none';
                this.renderHistoricalSummary();
                this.audio.playClick();
                break;

            case 'QUIZ':
                document.getElementById('indusQuizModal')?.classList.add('active');
                if (hud) hud.style.display = 'none';
                this.startQuiz();
                break;

            case 'ANALYSIS':
                document.getElementById('indusAnalysisModal')?.classList.add('active');
                if (hud) hud.style.display = 'none';
                this.renderLearningAnalysis();
                this.audio.playVictory();
                break;
        }
    }

    /* ------------------------------------------------------------------------
       3. LEVEL MANAGEMENT & STARTING GAMEPLAY
       ------------------------------------------------------------------------ */
    startLevel(levelIdx = 0) {
        this.currentLevelIndex = levelIdx;
        const levelData = window.IndusGameData.levels[levelIdx];

        if (!levelData) {
            console.error('Invalid level index:', levelIdx);
            return;
        }

        this.timer = levelData.timeLimit;
        this.completedTasksThisLevel.clear();
        this.levelStartTime = Date.now();

        if (levelIdx === 0) this.world.buildLevel1World();
        else if (levelIdx === 1) this.world.buildLevel2World();
        else if (levelIdx === 2) this.world.buildLevel3World();

        this.spawnPlayer(0, 2.5, 6);

        this.updateHUDLabels();
        this.updateHeartsUI();
        this.updateScoreUI();
        this.updateXPBarUI();

        this.startTimer();
        this.setGameState('PLAYING');

        this.clock.start();
        if (!this.animationId) {
            this.animate();
        }

        this.audio.playBell();
        if (window.showToast) {
            window.showToast(`Starting ${levelData.name}!`);
        }
    }

    startTimer() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        const timerEl = document.getElementById('indusHUDTimer');

        this.timerInterval = setInterval(() => {
            if (this.isPaused || this.gameState !== 'PLAYING') return;

            this.timer--;
            if (timerEl) {
                const mins = Math.floor(this.timer / 60);
                const secs = (this.timer % 60).toString().padStart(2, '0');
                timerEl.textContent = `${mins}:${secs}`;
                if (this.timer <= 20) timerEl.style.color = '#ff4d4d';
                else timerEl.style.color = '#ffffff';
            }

            if (this.timer <= 0) {
                clearInterval(this.timerInterval);
                this.handleGameOver('Time Expired! The floodwaters or shifting desert winds engulfed the excavation site.');
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    /* ------------------------------------------------------------------------
       4. PLAYER AVATAR & PHYSICS
       ------------------------------------------------------------------------ */
    spawnPlayer(x, y, z) {
        if (this.player) {
            this.scene.remove(this.player);
        }

        const playerGroup = new THREE.Group();

        // Torso: Cotton/Linen draped Harappan tunic
        const torsoGeo = new THREE.CylinderGeometry(0.35, 0.4, 1.1, 10);
        const torsoMat = new THREE.MeshStandardMaterial({ color: 0xdecbb7, roughness: 0.85 });
        const torso = new THREE.Mesh(torsoGeo, torsoMat);
        torso.position.y = 1.1;
        torso.castShadow = true;
        playerGroup.add(torso);

        // Head with Harappan headband fillet & medallion
        const headGeo = new THREE.SphereGeometry(0.28, 12, 12);
        const headMat = new THREE.MeshStandardMaterial({ color: 0xb58156, roughness: 0.7 });
        const head = new THREE.Mesh(headGeo, headMat);
        head.position.y = 1.95;
        head.castShadow = true;
        playerGroup.add(head);

        const filletGeo = new THREE.TorusGeometry(0.29, 0.04, 8, 16);
        const filletMat = new THREE.MeshStandardMaterial({ color: 0xcca040, metalness: 0.6 });
        const fillet = new THREE.Mesh(filletGeo, filletMat);
        fillet.rotation.x = Math.PI / 2;
        fillet.position.y = 2.0;
        playerGroup.add(fillet);

        // Arms
        const armGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.75, 8);
        const armMat = new THREE.MeshStandardMaterial({ color: 0xb58156, roughness: 0.8 });

        const leftArm = new THREE.Mesh(armGeo, armMat);
        leftArm.position.set(-0.48, 1.25, 0);
        leftArm.castShadow = true;
        playerGroup.add(leftArm);

        const rightArm = new THREE.Mesh(armGeo, armMat);
        rightArm.position.set(0.48, 1.25, 0);
        rightArm.castShadow = true;
        playerGroup.add(rightArm);

        // Legs
        const legGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.85, 8);
        const legMat = new THREE.MeshStandardMaterial({ color: 0x9c7451, roughness: 0.9 });

        const leftLeg = new THREE.Mesh(legGeo, legMat);
        leftLeg.position.set(-0.2, 0.45, 0);
        leftLeg.castShadow = true;
        playerGroup.add(leftLeg);

        const rightLeg = new THREE.Mesh(legGeo, legMat);
        rightLeg.position.set(0.2, 0.45, 0);
        rightLeg.castShadow = true;
        playerGroup.add(rightLeg);

        playerGroup.position.set(x, y, z);
        this.scene.add(playerGroup);

        this.player = playerGroup;
        this.playerLimbMeshes = { leftArm, rightArm, leftLeg, rightLeg };
        this.playerVelocity.set(0, 0, 0);
    }

    updatePlayerPhysics(delta) {
        if (!this.player || this.gameState !== 'PLAYING' || this.isPaused) return;

        const moveVector = new THREE.Vector3(0, 0, 0);

        if (this.keys.forward) moveVector.z -= 1;
        if (this.keys.backward) moveVector.z += 1;
        if (this.keys.left) moveVector.x -= 1;
        if (this.keys.right) moveVector.x += 1;

        if (this.touchJoystick.active) {
            moveVector.x += this.touchJoystick.vector.x;
            moveVector.z += this.touchJoystick.vector.y;
        }

        const isMoving = moveVector.lengthSq() > 0.001;

        if (isMoving) {
            moveVector.normalize();

            const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.cameraAngleH);
            const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.cameraAngleH);

            const targetDir = forward.clone().multiplyScalar(-moveVector.z).add(right.clone().multiplyScalar(moveVector.x)).normalize();

            const moveStep = this.playerSpeed * delta;
            const nextX = this.player.position.x + targetDir.x * moveStep;
            const nextZ = this.player.position.z + targetDir.z * moveStep;

            if (!this.world.checkCollision(nextX, this.player.position.z, this.player.position.y)) {
                this.player.position.x = nextX;
            }
            if (!this.world.checkCollision(this.player.position.x, nextZ, this.player.position.y)) {
                this.player.position.z = nextZ;
            }

            const targetRotation = Math.atan2(targetDir.x, targetDir.z);
            let diff = targetRotation - this.player.rotation.y;
            while (diff < -Math.PI) diff += Math.PI * 2;
            while (diff > Math.PI) diff -= Math.PI * 2;
            this.player.rotation.y += diff * Math.min(1, delta * 12);

            // Walk Cycle Animation
            this.walkCycle += delta * 12;
            const swing = Math.sin(this.walkCycle) * 0.45;
            this.playerLimbMeshes.leftLeg.rotation.x = swing;
            this.playerLimbMeshes.rightLeg.rotation.x = -swing;
            this.playerLimbMeshes.leftArm.rotation.x = -swing;
            this.playerLimbMeshes.rightArm.rotation.x = swing;

            // Footstep audio rustle
            this.footstepTimer += delta;
            if (this.footstepTimer > 0.38) {
                this.audio.playFootstep();
                this.footstepTimer = 0;
            }
        } else {
            this.playerLimbMeshes.leftLeg.rotation.x *= 0.8;
            this.playerLimbMeshes.rightLeg.rotation.x *= 0.8;
            this.playerLimbMeshes.leftArm.rotation.x *= 0.8;
            this.playerLimbMeshes.rightArm.rotation.x *= 0.8;
        }

        // Jump & Gravity
        if (this.keys.jump && this.isGrounded) {
            this.playerVelocity.y = this.jumpForce;
            this.isGrounded = false;
            this.audio.playJump();
        }

        this.playerVelocity.y += this.gravity * delta;
        this.player.position.y += this.playerVelocity.y * delta;

        if (this.player.position.y <= 0) {
            this.player.position.y = 0;
            this.playerVelocity.y = 0;
            this.isGrounded = true;
        }

        if (this.player.position.y < -5) {
            this.handlePlayerFall();
        }

        this.checkProximityTriggers();
    }

    checkProximityTriggers() {
        const pPos = this.player.position;
        const currentLevel = window.IndusGameData.levels[this.currentLevelIndex];

        let foundTask = null;
        let minDist = 4.2;

        currentLevel.tasks.forEach(t => {
            if (!this.completedTasksThisLevel.has(t.id)) {
                const dist = Math.hypot(pPos.x - t.pos.x, pPos.z - t.pos.z);
                if (dist < t.radius && dist < minDist) {
                    minDist = dist;
                    foundTask = t;
                }
            }
        });

        this.nearbyTask = foundTask;
        const promptEl = document.getElementById('indusActionPrompt');

        if (this.nearbyTask) {
            if (promptEl) {
                const miniLabel = this.nearbyTask.miniGameType ? ' [Mini-Game ⚡]' : '';
                promptEl.innerHTML = `<span class="prompt-key">E</span> ${this.nearbyTask.interactPrompt}${miniLabel}`;
                promptEl.classList.add('show');
            }
        } else {
            let foundRelic = null;
            this.world.relicMeshes.forEach(r => {
                if (!r.collected) {
                    const dist = Math.hypot(pPos.x - r.pos.x, pPos.z - r.pos.z);
                    if (dist < 3.2) {
                        foundRelic = r;
                    }
                }
            });

            this.nearbyRelic = foundRelic;
            if (this.nearbyRelic) {
                if (promptEl) {
                    promptEl.innerHTML = `<span class="prompt-key">E</span> Collect ${this.nearbyRelic.label}`;
                    promptEl.classList.add('show');
                }
            } else if (promptEl) {
                promptEl.classList.remove('show');
            }
        }
    }

    handlePlayerFall() {
        this.lives--;
        this.updateHeartsUI();
        this.audio.playError();
        this.score = Math.max(0, this.score - 25);
        this.updateScoreUI();

        if (this.lives <= 0) {
            this.handleGameOver("You suffered severe injury in the deep excavations!");
        } else {
            this.player.position.set(0, 2.5, 6);
            this.playerVelocity.set(0, 0, 0);
            if (window.showToast) window.showToast('Be careful! Lost 1 Heart ❤️');
        }
    }

    interactWithNearby() {
        if (this.nearbyTask) {
            const beaconNode = this.world.interactiveNodes.find(n => n.taskId === this.nearbyTask.id);
            if (beaconNode && beaconNode.miniGameType === 'mini_brick') {
                this.startBrickGridMiniGame(this.nearbyTask);
            } else if (beaconNode && beaconNode.miniGameType === 'mini_bitumen') {
                this.startBitumenWaterproofingMiniGame(this.nearbyTask);
            } else if (beaconNode && beaconNode.miniGameType === 'mini_script') {
                this.startScriptDecipherMiniGame(this.nearbyTask);
            } else {
                this.executeTask(this.nearbyTask);
            }
        } else if (this.nearbyRelic) {
            this.collectRelic(this.nearbyRelic);
        }
    }

    executeTask(task) {
        this.totalAttemptedActions++;
        this.totalCorrectActions++;

        this.completedTasksThisLevel.add(task.id);
        this.world.markTaskCompleted(task.id);

        this.score += 100;
        this.updateScoreUI();

        // Award Knowledge XP and Coin burst
        this.showFloatingReward('+100 Score', 'score');
        this.showFloatingReward(`+${task.fact.rewardXP} XP`, 'xp');

        if (window.progressManager) {
            window.progressManager.addXP(task.fact.rewardXP, `indus_task_${task.id}`);
            window.progressManager.addCoins(10, 'Indus Station Cleared');
        }

        this.audio.playChime();
        this.audio.playChisel();
        this.audio.playCoinSound();

        this.showDiscoveryCard(task.fact);
        this.updateHUDLabels();
        this.updateXPBarUI();

        const currentLevel = window.IndusGameData.levels[this.currentLevelIndex];
        if (this.completedTasksThisLevel.size >= currentLevel.tasks.length) {
            setTimeout(() => {
                this.completeCurrentLevel();
            }, 1200);
        }
    }

    collectRelic(relic) {
        relic.collected = true;
        this.world.scene.remove(relic.group);
        this.collectedRelics.add(relic.id);

        this.score += 50;
        this.updateScoreUI();

        this.showFloatingReward('+50 Score', 'score');
        this.showFloatingReward('+20 XP', 'xp');
        this.showFloatingReward('+5 🪙', 'coin');

        if (window.progressManager) {
            window.progressManager.addXP(20, `relic_${relic.id}`, 'harappan_relic_collector');
            window.progressManager.addCoins(5, 'Relic Discovered');
        }

        this.audio.playFanfare();
        this.audio.playCoinSound();

        if (window.showToast) {
            window.showToast(`Relic Discovered: ${relic.label} (+50 Score, +20 XP)!`);
        }
    }

    showFloatingReward(text, type = 'xp') {
        const container = document.getElementById('indusFloatingRewardsContainer');
        if (!container) return;

        const badge = document.createElement('div');
        badge.className = `floating-reward-badge ${type}`;
        badge.textContent = text;
        badge.style.left = `${window.innerWidth / 2 + (Math.random() - 0.5) * 120}px`;
        badge.style.bottom = '180px';
        container.appendChild(badge);

        setTimeout(() => {
            if (badge.parentNode) badge.parentNode.removeChild(badge);
        }, 1600);
    }

    showDiscoveryCard(fact) {
        const modal = document.getElementById('indusDiscoveryCard');
        const titleEl = document.getElementById('indusDiscoveryTitle');
        const descEl = document.getElementById('indusDiscoveryDesc');
        const xpEl = document.getElementById('indusDiscoveryXP');

        if (modal && titleEl && descEl) {
            titleEl.textContent = fact.heading;
            descEl.textContent = fact.body;
            if (xpEl) xpEl.textContent = `+${fact.rewardXP} Knowledge XP`;
            modal.classList.add('show');
            this.isPaused = true;
        }
    }

    closeDiscoveryCard() {
        const modal = document.getElementById('indusDiscoveryCard');
        if (modal) modal.classList.remove('show');
        this.isPaused = false;
        this.audio.playClick();
    }

    /* ------------------------------------------------------------------------
       5. INTERACTIVE MINI-GAMES IMPLEMENTATIONS
       ------------------------------------------------------------------------ */
    // 5.1 Brick Grid Rebuilding Mini-Game
    startBrickGridMiniGame(task) {
        this.currentMiniGameTask = task;
        this.miniGameState.brickPlaced = 0;
        this.isPaused = true;

        const modal = document.getElementById('indusBrickMiniGameModal');
        if (!modal) return;
        this.renderBrickMiniGameUI();
        modal.classList.add('active');
        this.audio.playClick();
    }

    renderBrickMiniGameUI() {
        const slotsGrid = document.getElementById('indusBrickSlotsGrid');
        if (!slotsGrid) return;

        slotsGrid.innerHTML = '';
        for (let i = 0; i < 4; i++) {
            const isPlaced = i < this.miniGameState.brickPlaced;
            slotsGrid.innerHTML += `
                <div class="brick-slot ${isPlaced ? 'placed' : 'empty'}" onclick="window.indusGame.placeBrick(${i})">
                    ${isPlaced ? '<span class="brick-placed-label"><i class="fa-solid fa-check"></i> Burnt Brick (1:2:4)</span>' : '<span class="brick-empty-label"><i class="fa-solid fa-plus"></i> Align Burnt Brick</span>'}
                </div>
            `;
        }

        const countEl = document.getElementById('indusBrickProgressCount');
        if (countEl) countEl.textContent = `${this.miniGameState.brickPlaced} / 4 Bricks Mortared`;
    }

    placeBrick(slotIndex) {
        if (slotIndex === this.miniGameState.brickPlaced) {
            this.miniGameState.brickPlaced++;
            this.audio.playChisel();
            this.audio.playTrowel();
            this.renderBrickMiniGameUI();

            if (this.miniGameState.brickPlaced >= 4) {
                setTimeout(() => {
                    this.completeBrickMiniGame();
                }, 500);
            }
        }
    }

    completeBrickMiniGame() {
        const modal = document.getElementById('indusBrickMiniGameModal');
        if (modal) modal.classList.remove('active');

        this.audio.playFanfare();
        this.showFloatingReward('+50 XP', 'xp');
        this.showFloatingReward('+15 🪙', 'coin');

        if (this.currentMiniGameTask) {
            this.executeTask(this.currentMiniGameTask);
        }
    }

    // 5.2 Great Bath Hydraulic Waterproofing Mini-Game
    startBitumenWaterproofingMiniGame(task) {
        this.currentMiniGameTask = task;
        this.miniGameState.bitumenSectorsCoated.clear();
        this.isPaused = true;

        const modal = document.getElementById('indusBitumenMiniGameModal');
        if (!modal) return;
        this.renderBitumenMiniGameUI();
        modal.classList.add('active');
        this.audio.playClick();
    }

    renderBitumenMiniGameUI() {
        const container = document.getElementById('indusBitumenSectorsGrid');
        const gaugeFill = document.getElementById('indusBitumenGaugeFill');
        const gaugeText = document.getElementById('indusBitumenGaugeText');
        if (!container) return;

        container.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            const isCoated = this.miniGameState.bitumenSectorsCoated.has(i);
            container.innerHTML += `
                <button class="bitumen-sector-btn ${isCoated ? 'coated' : 'uncoated'}" onclick="window.indusGame.coatBitumenSector(${i})">
                    ${isCoated ? '<i class="fa-solid fa-shield-halved"></i> 100% Sealed' : '<i class="fa-solid fa-trowel"></i> Sector ' + (i + 1) + '<br><small>Apply Tar</small>'}
                </button>
            `;
        }

        const percent = Math.round((this.miniGameState.bitumenSectorsCoated.size / 6) * 100);
        if (gaugeFill) gaugeFill.style.width = `${percent}%`;
        if (gaugeText) gaugeText.textContent = `${percent}% Waterproofed`;
    }

    coatBitumenSector(sectorIndex) {
        if (!this.miniGameState.bitumenSectorsCoated.has(sectorIndex)) {
            this.miniGameState.bitumenSectorsCoated.add(sectorIndex);
            this.audio.playTrowel();
            this.renderBitumenMiniGameUI();

            if (this.miniGameState.bitumenSectorsCoated.size >= 6) {
                setTimeout(() => {
                    this.completeBitumenMiniGame();
                }, 500);
            }
        }
    }

    completeBitumenMiniGame() {
        const modal = document.getElementById('indusBitumenMiniGameModal');
        if (modal) modal.classList.remove('active');

        this.audio.playFanfare();
        this.showFloatingReward('+50 XP', 'xp');
        this.showFloatingReward('+15 🪙', 'coin');

        if (this.currentMiniGameTask) {
            this.executeTask(this.currentMiniGameTask);
        }
    }

    // 5.3 Harappan Script Deciphering Mini-Game
    startScriptDecipherMiniGame(task) {
        this.currentMiniGameTask = task;
        this.miniGameState.scriptCurrentIdx = 0;
        this.miniGameState.scriptScore = 0;
        this.isPaused = true;

        const modal = document.getElementById('indusScriptMiniGameModal');
        if (!modal) return;
        this.renderScriptMiniGameUI();
        modal.classList.add('active');
        this.audio.playClick();
    }

    renderScriptMiniGameUI() {
        const container = document.getElementById('indusScriptPuzzleContainer');
        const puzzles = window.IndusGameData.miniGames.scriptDecipher.puzzles;
        if (!container) return;

        if (this.miniGameState.scriptCurrentIdx >= puzzles.length) {
            this.completeScriptMiniGame();
            return;
        }

        const p = puzzles[this.miniGameState.scriptCurrentIdx];
        let optionsHTML = '';
        p.options.forEach((opt, idx) => {
            optionsHTML += `
                <button class="script-option-btn" onclick="window.indusGame.answerScriptPuzzle(${idx})">
                    ${opt}
                </button>
            `;
        });

        container.innerHTML = `
            <div class="script-seal-display">
                <span class="script-seal-glyph">${p.glyph}</span>
                <h4>${p.sealName}</h4>
            </div>
            <p style="color:#cbd5e1; font-size:0.9rem; text-align:center;">Select the historically verified archaeological designation:</p>
            <div class="script-options-list">
                ${optionsHTML}
            </div>
            <div id="indusScriptFeedback" style="margin-top:0.8rem; font-size:0.9rem; min-height:40px;"></div>
        `;
    }

    answerScriptPuzzle(selectedIdx) {
        const puzzles = window.IndusGameData.miniGames.scriptDecipher.puzzles;
        const p = puzzles[this.miniGameState.scriptCurrentIdx];
        const isCorrect = selectedIdx === p.correct;
        const feedbackEl = document.getElementById('indusScriptFeedback');

        if (isCorrect) {
            this.miniGameState.scriptScore++;
            this.audio.playChime();
            if (feedbackEl) {
                feedbackEl.innerHTML = `<span style="color:#4ade80;"><i class="fa-solid fa-circle-check"></i> Correct! ${p.fact}</span>`;
            }
        } else {
            this.audio.playError();
            if (feedbackEl) {
                feedbackEl.innerHTML = `<span style="color:#f87171;"><i class="fa-solid fa-circle-xmark"></i> Incorrect. ${p.fact}</span>`;
            }
        }

        const buttons = document.querySelectorAll('.script-option-btn');
        buttons.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === p.correct) btn.style.borderColor = '#4ade80';
        });

        setTimeout(() => {
            this.miniGameState.scriptCurrentIdx++;
            this.renderScriptMiniGameUI();
        }, 1400);
    }

    completeScriptMiniGame() {
        const modal = document.getElementById('indusScriptMiniGameModal');
        if (modal) modal.classList.remove('active');

        this.audio.playFanfare();
        this.showFloatingReward('+75 XP', 'xp');
        this.showFloatingReward('+20 🪙', 'coin');

        if (this.currentMiniGameTask) {
            this.executeTask(this.currentMiniGameTask);
        }
    }

    /* ------------------------------------------------------------------------
       6. LEVEL COMPLETION & REWARDS
       ------------------------------------------------------------------------ */
    completeCurrentLevel() {
        this.stopTimer();
        const currentLevel = window.IndusGameData.levels[this.currentLevelIndex];

        const timeTaken = Math.round((Date.now() - this.levelStartTime) / 1000);
        if (timeTaken < currentLevel.timeLimit * 0.6) {
            this.score += 100;
        }

        if (window.progressManager) {
            window.progressManager.addXP(currentLevel.xpReward, `indus_level_${currentLevel.id}`, 'harappan_architect');
            window.progressManager.addCoins(currentLevel.coinsReward, `Indus Valley Level ${currentLevel.levelNum}`);
            window.progressManager.recordGameScore('indus_3d_game', currentLevel.difficulty.toLowerCase(), this.score, true);
        }

        this.setGameState('SUCCESS');
    }

    renderLevelSuccessScreen() {
        const currentLevel = window.IndusGameData.levels[this.currentLevelIndex];
        const titleEl = document.getElementById('indusSuccessLevelName');
        const scoreEl = document.getElementById('indusSuccessScore');
        const accuracyEl = document.getElementById('indusSuccessAccuracy');
        const nextBtn = document.getElementById('indusSuccessNextBtn');

        const accuracy = this.totalAttemptedActions > 0
            ? Math.round((this.totalCorrectActions / this.totalAttemptedActions) * 100)
            : 100;

        if (titleEl) titleEl.textContent = `${currentLevel.name} Completed!`;
        if (scoreEl) scoreEl.textContent = `${this.score} pts`;
        if (accuracyEl) accuracyEl.textContent = `${accuracy}%`;

        if (nextBtn) {
            if (this.currentLevelIndex < window.IndusGameData.levels.length - 1) {
                nextBtn.innerHTML = 'Proceed to Next Level <i class="fa-solid fa-arrow-right"></i>';
                nextBtn.onclick = () => {
                    this.startLevel(this.currentLevelIndex + 1);
                };
            } else {
                nextBtn.innerHTML = 'View Historical Summary & Take Quiz <i class="fa-solid fa-graduation-cap"></i>';
                nextBtn.onclick = () => {
                    this.setGameState('SUMMARY');
                };
            }
        }
    }

    handleGameOver(reason) {
        this.stopTimer();
        const reasonEl = document.getElementById('indusGameOverReason');
        const scoreEl = document.getElementById('indusGameOverScore');

        if (reasonEl) reasonEl.textContent = reason;
        if (scoreEl) scoreEl.textContent = `Score: ${this.score}`;

        this.setGameState('GAMEOVER');
    }

    retryLevel() {
        this.lives = 3;
        this.startLevel(this.currentLevelIndex);
    }

    /* ------------------------------------------------------------------------
       7. HISTORICAL SUMMARY, QUIZ & LEARNING ANALYSIS
       ------------------------------------------------------------------------ */
    renderHistoricalSummary() {
        const summaryData = window.IndusGameData.summary;
        const container = document.getElementById('indusSummaryContent');
        if (!container) return;

        let pillarsHTML = '';
        summaryData.keyPillars.forEach(p => {
            pillarsHTML += `
                <div class="summary-card-pillar">
                    <h4>${p.title}</h4>
                    <p>${p.desc}</p>
                </div>
            `;
        });

        let timelineHTML = '';
        summaryData.timeline.forEach(t => {
            timelineHTML += `
                <div class="summary-timeline-row">
                    <span class="timeline-date-chip">${t.date}</span>
                    <span class="timeline-event-text">${t.event}</span>
                </div>
            `;
        });

        container.innerHTML = `
            <div class="summary-section-box">
                <h3><i class="fa-solid fa-landmark"></i> What You Experienced</h3>
                <p>${summaryData.whatYouExperienced}</p>
            </div>

            <div class="summary-pillars-grid">
                ${pillarsHTML}
            </div>

            <div class="summary-section-box" style="margin-top:1.2rem;">
                <h3><i class="fa-solid fa-clock-rotate-left"></i> Historical Timeline</h3>
                <div class="summary-timeline-list">
                    ${timelineHTML}
                </div>
            </div>
        `;
    }

    startQuiz() {
        this.quizCurrentIndex = 0;
        this.quizScore = 0;
        this.renderQuizQuestion();
    }

    renderQuizQuestion() {
        const container = document.getElementById('indusQuizContainer');
        const questions = window.IndusGameData.quizQuestions;
        if (!container) return;

        if (this.quizCurrentIndex >= questions.length) {
            this.renderQuizFinalResult();
            return;
        }

        const q = questions[this.quizCurrentIndex];

        let optionsHTML = '';
        q.options.forEach((opt, idx) => {
            optionsHTML += `
                <button class="indus-quiz-opt-btn" onclick="window.indusGame.handleQuizAnswer(${idx})">
                    <span class="opt-bullet">${String.fromCharCode(65 + idx)}</span>
                    <span class="opt-label">${opt}</span>
                </button>
            `;
        });

        container.innerHTML = `
            <div class="quiz-progress-row">
                <span>Question ${this.quizCurrentIndex + 1} of ${questions.length}</span>
                <span class="quiz-score-pill"><i class="fa-solid fa-star"></i> Score: ${this.quizScore}</span>
            </div>
            <h3 class="quiz-question-title">${q.question}</h3>
            <div class="quiz-options-grid" id="indusQuizOptionsGrid">
                ${optionsHTML}
            </div>
            <div class="quiz-explanation-box" id="indusQuizExplanationBox" style="display:none;"></div>
        `;
    }

    handleQuizAnswer(selectedIndex) {
        const questions = window.IndusGameData.quizQuestions;
        const q = questions[this.quizCurrentIndex];
        const isCorrect = selectedIndex === q.correct;

        if (isCorrect) {
            this.quizScore++;
            this.audio.playChime();
        } else {
            this.audio.playError();
        }

        const buttons = document.querySelectorAll('.indus-quiz-opt-btn');
        buttons.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === q.correct) btn.classList.add('correct');
            else if (idx === selectedIndex && !isCorrect) btn.classList.add('wrong');
        });

        const explainBox = document.getElementById('indusQuizExplanationBox');
        if (explainBox) {
            explainBox.style.display = 'block';
            explainBox.className = `quiz-explanation-box ${isCorrect ? 'correct' : 'wrong'}`;
            explainBox.innerHTML = `
                <div style="font-weight:700; font-size:1.05rem; margin-bottom:0.35rem;">
                    ${isCorrect ? '<i class="fa-solid fa-circle-check"></i> Correct!' : '<i class="fa-solid fa-circle-xmark"></i> Incorrect'}
                </div>
                <p style="margin:0 0 0.8rem 0; font-size:0.92rem; line-height:1.5;">${q.explanation}</p>
                <div style="text-align:right;">
                    <button class="primary-btn" onclick="window.indusGame.nextQuizQuestion()">Next Question <i class="fa-solid fa-arrow-right"></i></button>
                </div>
            `;
        }
    }

    nextQuizQuestion() {
        this.quizCurrentIndex++;
        this.renderQuizQuestion();
    }

    renderQuizFinalResult() {
        const container = document.getElementById('indusQuizContainer');
        const total = window.IndusGameData.quizQuestions.length;
        const percent = Math.round((this.quizScore / total) * 100);
        const xpEarned = this.quizScore * 20;

        if (window.progressManager) {
            window.progressManager.addXP(xpEarned, 'indus_quiz_master', 'indus_scholar');
            window.progressManager.addCoins(this.quizScore * 5, 'Indus Valley Quiz');
        }

        container.innerHTML = `
            <div class="quiz-result-hero">
                <div class="quiz-score-badge">
                    <span class="score-big">${this.quizScore} / ${total}</span>
                    <small>${percent}% Knowledge Accuracy</small>
                </div>
                <h2>${percent >= 70 ? '🏆 Bronze Age Scholar!' : 'Good Effort, Explorer!'}</h2>
                <p>You have demonstrated profound mastery of Indus Valley urban sanitation, Lothal trade engineering, and Harappan civil administration.</p>
                <div class="quiz-xp-chip">
                    <i class="fa-solid fa-award"></i> +${xpEarned} Knowledge XP Awarded
                </div>
                <div style="display:flex; justify-content:center; gap:1rem; margin-top:1.5rem; flex-wrap:wrap;">
                    <button class="primary-btn" onclick="window.indusGame.setGameState('ANALYSIS')">
                        View Learning Analysis <i class="fa-solid fa-chart-line"></i>
                    </button>
                    <button class="secondary-btn" onclick="window.indusGame.startQuiz()">
                        Retake Quiz <i class="fa-solid fa-rotate-left"></i>
                    </button>
                </div>
            </div>
        `;
    }

    renderLearningAnalysis() {
        const data = window.IndusGameData.learningAnalysis;
        const container = document.getElementById('indusAnalysisContent');
        if (!container) return;

        let masteredHTML = '';
        data.topicsMastered.forEach(t => {
            masteredHTML += `<li><i class="fa-solid fa-check"></i> ${t}</li>`;
        });

        let nextHTML = '';
        data.nextRecommendations.forEach(rec => {
            nextHTML += `
                <div class="analysis-next-card">
                    <h4>${rec.title}</h4>
                    <p>${rec.reason}</p>
                    <button class="primary-btn-sm" onclick="window.indusGame.exitToEra('${rec.era}')">Explore Civilization ➔</button>
                </div>
            `;
        });

        container.innerHTML = `
            <div class="analysis-box">
                <h3><i class="fa-solid fa-graduation-cap"></i> What I Learned</h3>
                <ul class="analysis-checklist">
                    ${masteredHTML}
                </ul>
            </div>

            <div class="analysis-box" style="margin-top:1.2rem;">
                <h3><i class="fa-solid fa-compass"></i> Recommended Next Steps</h3>
                <div class="analysis-recommend-grid">
                    ${nextHTML}
                </div>
            </div>
        `;
    }

    exitToEra(eraId) {
        this.stop();
        if (window.openInfo) {
            window.openInfo(eraId);
        } else {
            window.location.hash = '#history';
        }
    }

    /* ------------------------------------------------------------------------
       8. HUD & SETTINGS
       ------------------------------------------------------------------------ */
    updateHUDLabels() {
        const levelData = window.IndusGameData.levels[this.currentLevelIndex];
        const titleEl = document.getElementById('indusHUDLevelName');
        const tasksListEl = document.getElementById('indusHUDTasksList');

        if (titleEl) titleEl.textContent = levelData.name;

        if (tasksListEl) {
            let tasksHTML = '';
            levelData.tasks.forEach(t => {
                const done = this.completedTasksThisLevel.has(t.id);
                tasksHTML += `
                    <div class="hud-task-item ${done ? 'completed' : 'pending'}">
                        <i class="fa-solid ${done ? 'fa-square-check' : 'fa-square'}"></i>
                        <span>${t.title}</span>
                    </div>
                `;
            });
            tasksListEl.innerHTML = tasksHTML;
        }
    }

    updateHeartsUI() {
        const heartsEl = document.getElementById('indusHUDHearts');
        if (!heartsEl) return;

        let html = '';
        for (let i = 0; i < 3; i++) {
            if (i < this.lives) {
                html += '<i class="fa-solid fa-heart heart-active"></i> ';
            } else {
                html += '<i class="fa-regular fa-heart heart-empty"></i> ';
            }
        }
        heartsEl.innerHTML = html;
    }

    updateScoreUI() {
        const scoreEl = document.getElementById('indusHUDScore');
        if (scoreEl) scoreEl.textContent = this.score;
    }

    updateXPBarUI() {
        const xpBarFill = document.getElementById('indusHUDXPBar');
        const levelText = document.getElementById('indusHUDLevelBadge');
        if (window.progressManager) {
            const xp = window.progressManager.xp || 120;
            const level = Math.floor(xp / 100) + 1;
            const pct = xp % 100;
            if (xpBarFill) xpBarFill.style.width = `${pct}%`;
            if (levelText) levelText.textContent = `Lvl ${level}`;
        }
    }

    togglePause() {
        if (this.gameState === 'PLAYING') {
            this.setGameState('PAUSED');
        } else if (this.gameState === 'PAUSED') {
            this.setGameState('PLAYING');
        }
    }

    openSettings() {
        const modal = document.getElementById('indusSettingsModal');
        if (modal) {
            modal.classList.add('active');
            this.isPaused = true;
        }
    }

    closeSettings() {
        const modal = document.getElementById('indusSettingsModal');
        if (modal) modal.classList.remove('active');
        this.isPaused = false;
    }

    setGraphicsQuality(level) {
        if (this.world) {
            this.world.setGraphicsQuality(level);
        }
        if (window.showToast) window.showToast(`Graphics set to ${level.toUpperCase()}`);
    }

    /* ------------------------------------------------------------------------
       9. INPUT LISTENERS (DESKTOP & MOBILE TOUCH)
       ------------------------------------------------------------------------ */
    bindEvents() {
        window.addEventListener('keydown', this._onKeyDown);
        window.addEventListener('keyup', this._onKeyUp);
        window.addEventListener('resize', this._onResize);

        if (this.canvas) {
            this.canvas.addEventListener('mousedown', this._onMouseDown);
            window.addEventListener('mousemove', this._onMouseMove);
            window.addEventListener('mouseup', this._onMouseUp);
            this.canvas.addEventListener('wheel', this._onWheel, { passive: true });

            this.canvas.addEventListener('touchstart', this._onTouchStart, { passive: false });
            this.canvas.addEventListener('touchmove', this._onTouchMove, { passive: false });
            this.canvas.addEventListener('touchend', this._onTouchEnd, { passive: false });
        }

        const interactBtn = document.getElementById('indusMobileInteractBtn');
        if (interactBtn) {
            interactBtn.onclick = () => this.interactWithNearby();
        }

        const jumpBtn = document.getElementById('indusMobileJumpBtn');
        if (jumpBtn) {
            jumpBtn.onclick = () => {
                if (this.isGrounded) {
                    this.keys.jump = true;
                    setTimeout(() => { this.keys.jump = false; }, 200);
                }
            };
        }
    }

    unbindEvents() {
        window.removeEventListener('keydown', this._onKeyDown);
        window.removeEventListener('keyup', this._onKeyUp);
        window.removeEventListener('resize', this._onResize);

        if (this.canvas) {
            this.canvas.removeEventListener('mousedown', this._onMouseDown);
            window.removeEventListener('mousemove', this._onMouseMove);
            window.removeEventListener('mouseup', this._onMouseUp);
            this.canvas.removeEventListener('wheel', this._onWheel);

            this.canvas.removeEventListener('touchstart', this._onTouchStart);
            this.canvas.removeEventListener('touchmove', this._onTouchMove);
            this.canvas.removeEventListener('touchend', this._onTouchEnd);
        }
    }

    onKeyDown(e) {
        if (this.gameState !== 'PLAYING' && this.gameState !== 'PAUSED') return;

        switch (e.code) {
            case 'KeyW':
            case 'ArrowUp':
                this.keys.forward = true;
                break;
            case 'KeyS':
            case 'ArrowDown':
                this.keys.backward = true;
                break;
            case 'KeyA':
            case 'ArrowLeft':
                this.keys.left = true;
                break;
            case 'KeyD':
            case 'ArrowRight':
                this.keys.right = true;
                break;
            case 'Space':
                this.keys.jump = true;
                break;
            case 'KeyE':
                this.interactWithNearby();
                break;
            case 'Escape':
                this.togglePause();
                break;
        }
    }

    onKeyUp(e) {
        switch (e.code) {
            case 'KeyW':
            case 'ArrowUp':
                this.keys.forward = false;
                break;
            case 'KeyS':
            case 'ArrowDown':
                this.keys.backward = false;
                break;
            case 'KeyA':
            case 'ArrowLeft':
                this.keys.left = false;
                break;
            case 'KeyD':
            case 'ArrowRight':
                this.keys.right = false;
                break;
            case 'Space':
                this.keys.jump = false;
                break;
        }
    }

    onMouseDown(e) {
        if (e.button === 0) {
            this.isMouseDown = true;
            this.previousMousePosition = { x: e.clientX, y: e.clientY };
        }
    }

    onMouseMove(e) {
        if (!this.isMouseDown) return;

        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;

        this.cameraAngleH -= deltaX * 0.005;
        this.cameraAngleV = Math.max(0.1, Math.min(Math.PI / 2.3, this.cameraAngleV + deltaY * 0.005));

        this.previousMousePosition = { x: e.clientX, y: e.clientY };
    }

    onMouseUp() {
        this.isMouseDown = false;
    }

    onWheel(e) {
        this.cameraDistance = Math.max(this.cameraMinDist, Math.min(this.cameraMaxDist, this.cameraDistance + e.deltaY * 0.01));
    }

    onTouchStart(e) {
        for (let i = 0; i < e.touches.length; i++) {
            const touch = e.touches[i];
            if (touch.clientX < window.innerWidth / 2 && !this.touchJoystick.active) {
                this.touchJoystick.active = true;
                this.touchJoystick.startX = touch.clientX;
                this.touchJoystick.startY = touch.clientY;
                this.touchJoystick.currentX = touch.clientX;
                this.touchJoystick.currentY = touch.clientY;

                const baseEl = document.getElementById('indusTouchJoystickBase');
                if (baseEl) {
                    baseEl.style.display = 'block';
                    baseEl.style.left = `${touch.clientX - 50}px`;
                    baseEl.style.top = `${touch.clientY - 50}px`;
                }
            } else if (touch.clientX >= window.innerWidth / 2 && !this.touchCamera.active) {
                this.touchCamera.active = true;
                this.touchCamera.lastX = touch.clientX;
                this.touchCamera.lastY = touch.clientY;
            }
        }
    }

    onTouchMove(e) {
        for (let i = 0; i < e.touches.length; i++) {
            const touch = e.touches[i];

            if (this.touchJoystick.active && touch.clientX < window.innerWidth / 2) {
                this.touchJoystick.currentX = touch.clientX;
                this.touchJoystick.currentY = touch.clientY;

                const dx = touch.clientX - this.touchJoystick.startX;
                const dy = touch.clientY - this.touchJoystick.startY;
                const dist = Math.hypot(dx, dy);
                const maxRadius = 45;

                const clampedDist = Math.min(dist, maxRadius);
                const angle = Math.atan2(dy, dx);

                this.touchJoystick.vector.x = (Math.cos(angle) * clampedDist) / maxRadius;
                this.touchJoystick.vector.y = (Math.sin(angle) * clampedDist) / maxRadius;

                const knobEl = document.getElementById('indusTouchJoystickKnob');
                if (knobEl) {
                    knobEl.style.transform = `translate(${Math.cos(angle) * clampedDist}px, ${Math.sin(angle) * clampedDist}px)`;
                }
            } else if (this.touchCamera.active && touch.clientX >= window.innerWidth / 2) {
                const deltaX = touch.clientX - this.touchCamera.lastX;
                const deltaY = touch.clientY - this.touchCamera.lastY;

                this.cameraAngleH -= deltaX * 0.007;
                this.cameraAngleV = Math.max(0.1, Math.min(Math.PI / 2.3, this.cameraAngleV + deltaY * 0.007));

                this.touchCamera.lastX = touch.clientX;
                this.touchCamera.lastY = touch.clientY;
            }
        }
    }

    onTouchEnd(e) {
        if (e.touches.length === 0) {
            this.touchJoystick.active = false;
            this.touchJoystick.vector.set(0, 0);
            this.touchCamera.active = false;

            const baseEl = document.getElementById('indusTouchJoystickBase');
            if (baseEl) baseEl.style.display = 'none';
        }
    }

    onResize() {
        if (!this.container || !this.renderer || !this.camera) return;
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    /* ------------------------------------------------------------------------
       10. RENDER LOOP
       ------------------------------------------------------------------------ */
    animate() {
        if (!this.isActive) return;

        this.animationId = requestAnimationFrame(this.animate.bind(this));

        const delta = Math.min(this.clock.getDelta(), 0.1);
        const timeElapsed = this.clock.getElapsedTime();

        this.updatePlayerPhysics(delta);

        if (this.player) {
            const targetPos = this.player.position.clone().add(new THREE.Vector3(0, 1.4, 0));

            const camX = targetPos.x + this.cameraDistance * Math.sin(this.cameraAngleH) * Math.cos(this.cameraAngleV);
            const camY = targetPos.y + this.cameraDistance * Math.sin(this.cameraAngleV);
            const camZ = targetPos.z + this.cameraDistance * Math.cos(this.cameraAngleH) * Math.cos(this.cameraAngleV);

            this.camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.12);
            this.camera.lookAt(targetPos);
        }

        if (this.world) {
            this.world.update(delta, timeElapsed);
        }

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

    /* ------------------------------------------------------------------------
       11. DISPOSAL & EXIT
       ------------------------------------------------------------------------ */
    stop() {
        this.isActive = false;
        this.isPaused = false;
        this.stopTimer();

        if (this.audio) {
            this.audio.stopAmbience();
        }

        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }

        this.unbindEvents();

        if (this.world) {
            this.world.dispose();
            this.world = null;
        }

        if (this.renderer) {
            this.renderer.dispose();
            this.renderer = null;
        }

        if (this.container) {
            this.container.classList.remove('active');
        }
    }
}

/* ============================================================================
   WEB AUDIO API PROCEDURAL AMBIENT SOUNDSCAPE ENGINE
   - Meditative Indian drone / Tanpura background ambience
   - Chisel strikes, water splash, footstep thumps, coin bursts, fanfares
   ============================================================================ */
class IndusAudioEngine {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.masterVolume = 0.8;
        this.ambienceGain = null;
        this.ambienceOscs = [];
    }

    init() {
        if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playTone(freq, type = 'sine', duration = 0.3, vol = 0.3, delay = 0) {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx) return;

        const startTime = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(vol * this.masterVolume, startTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + duration);
    }

    // Continuous Meditative Tanpura / Ancient Drone
    startAmbience() {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx || this.ambienceOscs.length > 0) return;

        this.ambienceGain = this.ctx.createGain();
        this.ambienceGain.gain.setValueAtTime(0.06 * this.masterVolume, this.ctx.currentTime);
        this.ambienceGain.connect(this.ctx.destination);

        // Tanpura Root & Fifth frequencies (Sa - Pa - Sa)
        const freqs = [146.83, 220.0, 293.66]; // D3, A3, D4
        freqs.forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f + (i * 0.3), this.ctx.currentTime);
            osc.connect(this.ambienceGain);
            osc.start();
            this.ambienceOscs.push(osc);
        });
    }

    stopAmbience() {
        this.ambienceOscs.forEach(osc => {
            try { osc.stop(); } catch (e) {}
        });
        this.ambienceOscs = [];
        this.ambienceGain = null;
    }

    playBell() {
        [523.25, 1046.5, 1567.98].forEach((freq, idx) => {
            this.playTone(freq, 'sine', 2.2 - idx * 0.4, 0.22 / (idx + 1));
        });
    }

    playChisel() {
        this.playTone(1800, 'triangle', 0.08, 0.25);
        this.playTone(620, 'sine', 0.12, 0.2, 0.02);
    }

    playTrowel() {
        this.playTone(280, 'triangle', 0.18, 0.18);
        this.playTone(340, 'sine', 0.14, 0.15, 0.05);
    }

    playChime() {
        [587.33, 739.99, 880.0, 1174.66].forEach((freq, i) => {
            this.playTone(freq, 'sine', 0.4, 0.2, i * 0.08);
        });
    }

    playCoinSound() {
        this.playTone(987.77, 'sine', 0.12, 0.25);
        this.playTone(1318.51, 'triangle', 0.25, 0.22, 0.08);
    }

    playFootstep() {
        this.playTone(120, 'triangle', 0.06, 0.08);
    }

    playVictory() {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            this.playTone(freq, 'triangle', 0.6, 0.25, i * 0.12);
        });
    }

    playError() {
        this.playTone(220, 'sawtooth', 0.25, 0.2);
        this.playTone(180, 'sawtooth', 0.3, 0.25, 0.1);
    }

    playJump() {
        this.playTone(320, 'sine', 0.15, 0.15);
    }

    playClick() {
        this.playTone(600, 'sine', 0.05, 0.15);
    }

    playFanfare() {
        [659.25, 830.61, 987.77, 1318.51].forEach((freq, i) => {
            this.playTone(freq, 'sine', 0.5, 0.22, i * 0.1);
        });
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.isMuted) this.stopAmbience();
        else this.startAmbience();
        return this.isMuted;
    }

    setVolume(vol) {
        this.masterVolume = Math.max(0, Math.min(1, vol));
        if (this.ambienceGain) {
            this.ambienceGain.gain.setValueAtTime(0.06 * this.masterVolume, this.ctx.currentTime);
        }
    }
}

// Global Singleton Instance
window.indusGame = new IndusGameEngine();
