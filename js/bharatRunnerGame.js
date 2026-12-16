/**
 * ============================================================================
 * BHARAT TIME ODYSSEY — 3D HISTORICAL TEMPLE RUN GAME ENGINE
 * "Run Through India's Millennia — Ancient to Modern Civilization"
 * ============================================================================
 * Fully procedural Three.js 3D Endless Runner featuring:
 * - 3-Lane dynamic highway across 9 historical Indian civilizations
 * - Transitions every 300 meters: Indus Valley (0-300m) -> Maurya (300-600m) ->
 *   Gupta (600-900m) -> Chola (900-1200m) -> Delhi Sultanate (1200-1500m) ->
 *   Vijayanagar (1500-1800m) -> Mughal (1800-2100m) -> Maratha (2100-2400m) ->
 *   Modern India (2400m+)
 * - Real image backgrounds along the roadside referencing Google & Wikimedia Commons
 * - Roadside milestone sign boards showing which part of history you entered with ZERO hindrance
 * - Authentic road materials (Harappan baked brick, Ashokan sandstone, Gupta marble,
 *   Chola granite, Mehrauli sandstone, Hampi granite, Mughal red sandstone, Maratha basalt, Modern asphalt)
 * - Period-specific obstacles (Jump hurdles, Slide crossbeams, Lane-dodge monoliths)
 * - Articulated procedural 3D runner character with athletic kinematics & dynamic wardrobe morph
 * - Spinning 3D coins, power-ups (Magnet, Shield, Garuda Wings, 2X Multiplier)
 * - Web Audio API procedural sound synthesizer (100% offline, zero missing audio files)
 * - Full smartphone / tablet touch controls (swipes + on-screen tactile buttons) + laptop keyboard
 * - Real-time progress synchronization with HeritageQuest progressManager (XP & Coins)
 */

class BharatRunnerAudio {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.coinScale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50]; // C5 pentatonic
        this.coinIndex = 0;
        this.lastCoinTime = 0;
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

    playTone(freq, type = 'sine', duration = 0.15, vol = 0.25, delay = 0) {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        try {
            const t = this.ctx.currentTime + delay;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(vol, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + duration);
        } catch (e) { }
    }

    playFootstep() {
        if (this.muted) return;
        this.playTone(80 + Math.random() * 30, 'triangle', 0.04, 0.08);
    }

    playJump() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        try {
            const t = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(220, t);
            osc.frequency.exponentialRampToValueAtTime(560, t + 0.2);
            gain.gain.setValueAtTime(0.25, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + 0.22);
        } catch (e) { }
    }

    playSlide() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        try {
            const t = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(380, t);
            osc.frequency.exponentialRampToValueAtTime(140, t + 0.25);
            gain.gain.setValueAtTime(0.2, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + 0.28);
        } catch (e) { }
    }

    playCoin() {
        if (this.muted) return;
        const now = Date.now();
        if (now - this.lastCoinTime < 500) {
            this.coinIndex = (this.coinIndex + 1) % this.coinScale.length;
        } else {
            this.coinIndex = 0;
        }
        this.lastCoinTime = now;
        const freq = this.coinScale[this.coinIndex];
        this.playTone(freq, 'triangle', 0.16, 0.35);
        this.playTone(freq * 1.5, 'sine', 0.14, 0.15, 0.03);
    }

    playPowerup() {
        if (this.muted) return;
        [440, 554.37, 659.25, 880].forEach((freq, idx) => {
            this.playTone(freq, 'triangle', 0.3, 0.25, idx * 0.07);
        });
    }

    playEraFanfare() {
        if (this.muted) return;
        // Ancient Indian temple bell & royal trumpet raga
        const chords = [392, 523.25, 659.25, 783.99, 1046.5];
        chords.forEach((f, i) => {
            this.playTone(f, 'sine', 1.8 - i * 0.2, 0.35 / (i + 1), i * 0.1);
        });
        [261.63, 329.63, 392, 523.25].forEach((f, i) => {
            this.playTone(f, 'triangle', 0.5, 0.2, 0.5 + i * 0.08);
        });
    }

    playCrash() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        try {
            const t = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(140, t);
            osc.frequency.exponentialRampToValueAtTime(30, t + 0.45);
            gain.gain.setValueAtTime(0.4, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + 0.5);
        } catch (e) { }
    }
}

class BharatRunnerGame {
    constructor() {
        this.config = window.BHARAT_RUNNER_DATA.CONFIG;
        this.eras = window.BHARAT_RUNNER_DATA.ERAS;
        this.powerupDefs = window.BHARAT_RUNNER_DATA.POWERUPS;

        this.container = null;
        this.canvas = null;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.audio = new BharatRunnerAudio();

        // Game State
        this.isRunning = false;
        this.isPaused = false;
        this.isGameOver = false;
        this.score = 0;
        this.distanceMeters = 0;
        this.coinsCollected = 0;
        this.coinsInCurrentRun = 0;
        this.currentSpeed = this.config.INITIAL_SPEED;
        this.currentEraIndex = 0;
        this.multiplier = 1;

        // Player physics
        this.currentLane = 0; // -1: Left, 0: Center, 1: Right
        this.targetLaneX = 0;
        this.playerX = 0;
        this.playerY = 0;
        this.playerZ = 0;
        this.isJumping = false;
        this.jumpVelocity = 0;
        this.isSliding = false;
        this.slideTimer = 0;

        // Active Powerups: { magnet: time, shield: time, boost: time, multiplier: time }
        this.activePowerups = {};

        // Three.js object pools
        this.roadSegments = [];
        this.activeObstacles = [];
        this.activeCoins = [];
        this.activePowerupPickups = [];
        this.roadsideSignboards = []; // Roadside Milestone Boards (zero hindrance)
        this.spawnedMilestones = new Set();
        this.particlePool = [];
        this.texturesCache = {};
        this.realImageTextures = {};

        // Dynamic Camera Mode: 'classic_chase' (Default Temple Run Back View), 'front_angle', 'front_hero'
        this.cameraMode = 'classic_chase';
        this.currentHorizonImageIndex = 0;

        // Animation loop
        this.clock = new THREE.Clock();
        this.animFrameId = null;
        this.runGaitTime = 0;

        // High Score
        this.highScore = parseInt(localStorage.getItem('hq_runner_highscore') || '0', 10);

        // Language
        this.lang = localStorage.getItem('chronicles_lang_pref') || 'en';

        // Touch Control Tracking
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchStartTime = 0;

        this.initialized = false;
    }

    toggleCameraMode() {
        const modes = ['classic_chase', 'front_angle', 'front_hero'];
        const currentIdx = modes.indexOf(this.cameraMode);
        this.cameraMode = modes[(currentIdx + 1) % modes.length];

        const label = document.getElementById('runnerCamModeLabel');
        if (label) {
            if (this.cameraMode === 'classic_chase') label.textContent = 'CHASE';
            else if (this.cameraMode === 'front_angle') label.textContent = '3/4 ANGLE';
            else label.textContent = 'FRONT';
        }
        if (this.audio) this.audio.playTone(520, 'sine', 0.08, 0.2);
    }

    init() {
        if (this.initialized) return;

        this.container = document.getElementById('bharatRunnerModal');
        this.canvas = document.getElementById('bharatRunnerCanvas');
        if (!this.container || !this.canvas) return;

        this.setupThreeScene();
        this.setupRoadPool();
        this.setupCharacter();
        this.setupInputListeners();
        this.setupUIBindings();

        this.initialized = true;
    }

    setupThreeScene() {
        const width = window.innerWidth;
        const height = window.innerHeight;

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(this.eras[0].skyBottom);
        this.scene.fog = new THREE.Fog(this.eras[0].fogColor, 40, 140);

        this.camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 250);
        this.camera.position.set(0, 4.4, 7.8);
        this.camera.lookAt(0, 1.8, -12);

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Lights
        this.ambientLight = new THREE.AmbientLight(this.eras[0].ambientLight, 0.9);
        this.scene.add(this.ambientLight);

        this.dirLight = new THREE.DirectionalLight(this.eras[0].dirLight, 1.3);
        this.dirLight.position.set(15, 30, 10);
        this.dirLight.castShadow = true;
        this.dirLight.shadow.mapSize.width = 1024;
        this.dirLight.shadow.mapSize.height = 1024;
        this.dirLight.shadow.camera.near = 0.5;
        this.dirLight.shadow.camera.far = 90;
        this.dirLight.shadow.camera.left = -18;
        this.dirLight.shadow.camera.right = 18;
        this.dirLight.shadow.camera.top = 25;
        this.dirLight.shadow.camera.bottom = -25;
        this.scene.add(this.dirLight);

        // Player Follow Light (dramatic glow)
        this.playerLight = new THREE.PointLight(0xffdf88, 1.2, 14);
        this.playerLight.position.set(0, 3, 2);
        this.scene.add(this.playerLight);

        // Distant Horizon Curved Vista (Real Image Background)
        const horizonGeo = new THREE.PlaneGeometry(160, 45);
        this.horizonMat = new THREE.MeshBasicMaterial({
            map: this.getRealImageTexture(this.eras[0]),
            transparent: true,
            opacity: 0.88,
            side: THREE.DoubleSide
        });
        this.horizonMesh = new THREE.Mesh(horizonGeo, this.horizonMat);
        this.horizonMesh.position.set(0, 14, -105);
        this.scene.add(this.horizonMesh);

        window.addEventListener('resize', () => this.onWindowResize());
    }

    onWindowResize() {
        if (!this.renderer || !this.camera) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    // ========================================================================
    // REAL IMAGE ROADSIDE BACKGROUND TEXTURES (Google & Wikimedia References)
    // ========================================================================
    getRealImageTexture(era, imageIndex = 0) {
        const safeIdx = Math.max(0, imageIndex % 3);
        const cacheKey = `${era.id}_${safeIdx}`;
        if (this.realImageTextures[cacheKey]) {
            return this.realImageTextures[cacheKey];
        }

        const imagesList = era.realBackgroundImages || [];
        const imgObj = imagesList[safeIdx] || {
            url: era.realBackgroundImage,
            fallback: era.realBackgroundFallback,
            titleEn: era.signboard ? era.signboard.landmark : era.nameEn,
            landmark: era.signboard ? era.signboard.landmark : era.nameEn
        };

        // 1. Create high-fidelity canvas fallback (architectural silhouette & photo styling)
        const fallbackCanvas = this.createFallbackBackdropCanvas(era, safeIdx, imgObj);
        const texture = new THREE.CanvasTexture(fallbackCanvas);
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        this.realImageTextures[cacheKey] = texture;

        // 2. Asynchronously load the real photograph from Wikimedia / Google references
        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin('anonymous');

        const applyLoadedTexture = (loadedTex) => {
            loadedTex.wrapS = THREE.ClampToEdgeWrapping;
            loadedTex.wrapT = THREE.ClampToEdgeWrapping;
            this.realImageTextures[cacheKey] = loadedTex;
            if (this.eras[this.currentEraIndex].id === era.id) {
                this.updateBackdropMaterials(era, this.currentHorizonImageIndex);
            }
        };

        if (imgObj.url) {
            loader.load(
                imgObj.url,
                applyLoadedTexture,
                undefined,
                () => {
                    if (imgObj.fallback) {
                        loader.load(imgObj.fallback, applyLoadedTexture);
                    }
                }
            );
        }

        return texture;
    }

    createFallbackBackdropCanvas(era, imageIndex = 0, imgObj = null) {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // Sky gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 420);
        skyGrad.addColorStop(0, era.skyTop || '#1e1b4b');
        skyGrad.addColorStop(0.65, era.skyBottom || '#f59e0b');
        skyGrad.addColorStop(1, '#0a0a0a');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, 1024, 512);

        // Golden sun disk on horizon
        ctx.fillStyle = 'rgba(254, 240, 138, 0.4)';
        ctx.beginPath();
        ctx.arc(512 + (imageIndex - 1) * 160, 260, 110, 0, Math.PI * 2);
        ctx.fill();

        // Atmospheric glowing haze
        const hazeGrad = ctx.createRadialGradient(512, 380, 20, 512, 380, 400);
        hazeGrad.addColorStop(0, 'rgba(245, 158, 11, 0.25)');
        hazeGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = hazeGrad;
        ctx.fillRect(0, 0, 1024, 512);

        // Architectural Landmark Silhouette
        ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
        if (era.id === 'indus') {
            if (imageIndex === 0) {
                // Mohenjo-daro Great Bath & Citadel
                for (let i = 0; i < 18; i++) {
                    const w = 40 + (i % 4) * 20;
                    const h = 80 + (i % 5) * 35;
                    ctx.fillRect(i * 58, 380 - h, w, h + 150);
                }
            } else if (imageIndex === 1) {
                // Harappa Citadel Granary & Street Grid
                for (let r = 0; r < 6; r++) {
                    ctx.fillRect(160 + r * 120, 220, 90, 160);
                }
            } else {
                // Lothal Tidal Dockyard & Basin
                ctx.fillRect(120, 310, 784, 80);
                ctx.fillRect(440, 240, 140, 70);
            }
        } else if (era.id === 'maurya') {
            if (imageIndex === 0) {
                // Sarnath Lion Capital of Ashoka
                ctx.fillRect(495, 150, 34, 230);
                ctx.beginPath();
                ctx.arc(512, 140, 45, 0, Math.PI * 2);
                ctx.fill();
            } else if (imageIndex === 1) {
                // Sanchi Great Stupa dome & Ashoka Pillar
                ctx.beginPath();
                ctx.arc(512, 380, 140, Math.PI, 0);
                ctx.fill();
                ctx.fillRect(500, 210, 24, 30);
                ctx.fillRect(320, 260, 20, 140);
                ctx.fillRect(400, 260, 20, 140);
                ctx.fillRect(300, 270, 140, 16);
            } else {
                // Ashokan Rock Edict & Barabar Caves
                ctx.beginPath();
                ctx.moveTo(100, 380);
                ctx.lineTo(250, 180);
                ctx.lineTo(512, 140);
                ctx.lineTo(770, 180);
                ctx.lineTo(924, 380);
                ctx.fill();
            }
        } else if (era.id === 'gupta') {
            if (imageIndex === 0) {
                // Nalanda Mahavihara multi-tier monastery ruins
                for (let i = 0; i < 7; i++) {
                    const cx = 160 + i * 110;
                    ctx.beginPath();
                    ctx.moveTo(cx - 40, 380);
                    ctx.lineTo(cx, 220);
                    ctx.lineTo(cx + 40, 380);
                    ctx.fill();
                }
            } else if (imageIndex === 1) {
                // Ajanta Caves Rock Monastery Façade
                ctx.fillRect(240, 200, 544, 180);
                for (let c = 0; c < 5; c++) {
                    ctx.beginPath();
                    ctx.arc(310 + c * 100, 290, 32, Math.PI, 0);
                    ctx.fill();
                }
            } else {
                // Dashavatara Temple Deogarh & Iron Pillar
                ctx.fillRect(420, 220, 184, 160);
                ctx.fillRect(502, 120, 20, 260);
            }
        } else if (era.id === 'chola') {
            if (imageIndex === 0) {
                // 216-ft Brihadisvara Temple Vimana pyramid
                ctx.beginPath();
                ctx.moveTo(350, 380);
                ctx.lineTo(512, 110);
                ctx.lineTo(674, 380);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(512, 100, 26, 0, Math.PI * 2);
                ctx.fill();
            } else if (imageIndex === 1) {
                // Gangaikonda Cholapuram Temple
                ctx.beginPath();
                ctx.moveTo(370, 380);
                ctx.lineTo(512, 140);
                ctx.lineTo(654, 380);
                ctx.fill();
            } else {
                // Airavatesvara Temple & Maritime Ship
                ctx.fillRect(380, 250, 264, 130);
                ctx.beginPath();
                ctx.arc(430, 380, 42, 0, Math.PI * 2);
                ctx.arc(594, 380, 42, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (era.id === 'delhi_sultanate') {
            if (imageIndex === 0) {
                // Qutb Minar fluted tower
                ctx.beginPath();
                ctx.moveTo(480, 380);
                ctx.lineTo(495, 80);
                ctx.lineTo(529, 80);
                ctx.lineTo(544, 380);
                ctx.fill();
                ctx.fillRect(475, 280, 74, 12);
                ctx.fillRect(485, 200, 54, 10);
                ctx.fillRect(492, 130, 40, 8);
            } else if (imageIndex === 1) {
                // Alai Darwaza Red Sandstone Arches
                ctx.fillRect(380, 180, 264, 200);
                ctx.fillStyle = '#0f172a';
                ctx.beginPath();
                ctx.arc(512, 290, 60, Math.PI, 0);
                ctx.fill();
            } else {
                // Tughlaqabad Fort Stone Ramparts
                ctx.fillRect(100, 240, 824, 140);
                ctx.fillRect(200, 180, 80, 60);
                ctx.fillRect(744, 180, 80, 60);
            }
        } else if (era.id === 'vijayanagara') {
            if (imageIndex === 0) {
                // Hampi Stone Chariot (Vittala)
                ctx.fillRect(400, 240, 224, 140);
                ctx.beginPath();
                ctx.arc(430, 370, 38, 0, Math.PI * 2);
                ctx.arc(594, 370, 38, 0, Math.PI * 2);
                ctx.fill();
            } else if (imageIndex === 1) {
                // Virupaksha Gopuram
                ctx.beginPath();
                ctx.moveTo(420, 380);
                ctx.lineTo(512, 100);
                ctx.lineTo(604, 380);
                ctx.fill();
            } else {
                // Lotus Mahal & Elephant Stables
                for (let a = 0; a < 5; a++) {
                    ctx.fillRect(200 + a * 130, 250, 100, 130);
                }
            }
        } else if (era.id === 'mughal') {
            if (imageIndex === 0) {
                // Taj Mahal dome and 4 minarets
                ctx.beginPath();
                ctx.arc(512, 220, 70, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillRect(432, 220, 160, 160);
                ctx.fillRect(280, 160, 18, 220);
                ctx.fillRect(726, 160, 18, 220);
            } else if (imageIndex === 1) {
                // Agra Fort Red Sandstone Ramparts
                ctx.fillRect(150, 220, 724, 160);
                ctx.fillRect(460, 160, 104, 60);
            } else {
                // Fatehpur Sikri Buland Darwaza
                ctx.fillRect(380, 140, 264, 240);
                ctx.beginPath();
                ctx.arc(512, 260, 65, Math.PI, 0);
                ctx.fill();
            }
        } else if (era.id === 'maratha') {
            if (imageIndex === 0) {
                // Raigad Fort Mountain Ramparts & Sahyadri peaks
                ctx.beginPath();
                ctx.moveTo(0, 380);
                ctx.lineTo(250, 180);
                ctx.lineTo(450, 260);
                ctx.lineTo(650, 140);
                ctx.lineTo(850, 220);
                ctx.lineTo(1024, 380);
                ctx.fill();
                ctx.fillRect(630, 110, 36, 50);
            } else if (imageIndex === 1) {
                // Sinhagad Mountain Ridge
                ctx.beginPath();
                ctx.moveTo(0, 380);
                ctx.lineTo(350, 150);
                ctx.lineTo(700, 280);
                ctx.lineTo(1024, 380);
                ctx.fill();
            } else {
                // Shaniwar Wada Delhi Darwaza
                ctx.fillRect(360, 190, 304, 190);
                ctx.fillRect(330, 160, 50, 220);
                ctx.fillRect(644, 160, 50, 220);
            }
        } else {
            if (imageIndex === 0) {
                // India Gate triumphal arch & modern expressway skyline
                ctx.fillRect(420, 180, 184, 200);
                ctx.fillStyle = '#0f172a';
                ctx.beginPath();
                ctx.arc(512, 300, 50, Math.PI, 0);
                ctx.fill();
                ctx.fillRect(462, 300, 100, 80);
            } else if (imageIndex === 1) {
                // Rashtrapati Bhavan Dome
                ctx.fillRect(320, 240, 384, 140);
                ctx.beginPath();
                ctx.arc(512, 230, 60, 0, Math.PI * 2);
                ctx.fill();
            } else {
                // Atal Setu Bridge Cable-Stayed Pylons
                ctx.fillRect(100, 320, 824, 24);
                ctx.fillRect(360, 140, 16, 180);
                ctx.fillRect(648, 140, 16, 180);
            }
        }

        // Real Monument Title Stamp
        const titleText = (imgObj && imgObj.titleEn) ? imgObj.titleEn : (era.signboard ? era.signboard.landmark : era.nameEn);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.font = 'bold 26px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`🏛️ ${titleText}`, 512, 475);

        return canvas;
    }

    updateBackdropMaterials(era, horizonImgIdx = 0) {
        if (this.horizonMesh) {
            const hTex = this.getRealImageTexture(era, horizonImgIdx);
            this.horizonMesh.material.map = hTex;
            this.horizonMesh.material.needsUpdate = true;
        }
        this.roadSegments.forEach((seg, sIdx) => {
            const segTex = this.getRealImageTexture(era, (seg.segmentIndex !== undefined ? seg.segmentIndex : sIdx) % 3);
            if (seg.leftBackdrop) {
                seg.leftBackdrop.material.map = segTex;
                seg.leftBackdrop.material.needsUpdate = true;
            }
            if (seg.rightBackdrop) {
                seg.rightBackdrop.material.map = segTex;
                seg.rightBackdrop.material.needsUpdate = true;
            }
        });
    }

    // ========================================================================
    // AUTHENTIC HISTORICAL ROAD TEXTURE GENERATOR (Procedural Canvas Textures)
    // ========================================================================
    getRoadTexture(era) {
        if (this.texturesCache[era.id]) {
            return this.texturesCache[era.id];
        }

        const size = 512;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        if (era.id === 'indus') {
            // Kiln-baked red mud bricks in Harappan running bond with bitumen mortar
            ctx.fillStyle = era.road.baseColor;
            ctx.fillRect(0, 0, size, size);
            ctx.strokeStyle = era.road.mortarColor;
            ctx.lineWidth = 4;
            const rows = 16;
            const cols = 8;
            const rh = size / rows;
            const cw = size / cols;
            for (let r = 0; r < rows; r++) {
                const offset = (r % 2) * (cw / 2);
                for (let c = -1; c <= cols; c++) {
                    const x = c * cw + offset;
                    const y = r * rh;
                    ctx.fillStyle = (r + c) % 3 === 0 ? era.road.brickColor : era.road.baseColor;
                    ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
                    ctx.strokeRect(x, y, cw, rh);
                }
            }
        } else if (era.id === 'maurya') {
            // Chiseled Chunar sandstone flagstones with royal imperial borders
            ctx.fillStyle = era.road.baseColor;
            ctx.fillRect(0, 0, size, size);
            ctx.strokeStyle = era.road.mortarColor;
            ctx.lineWidth = 5;
            const numBlocks = 6;
            const bs = size / numBlocks;
            for (let i = 0; i < numBlocks; i++) {
                for (let j = 0; j < numBlocks; j++) {
                    ctx.fillStyle = (i + j) % 2 === 0 ? era.road.brickColor : era.road.baseColor;
                    ctx.fillRect(i * bs + 3, j * bs + 3, bs - 6, bs - 6);
                    ctx.strokeRect(i * bs, j * bs, bs, bs);
                }
            }
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(0, 0, 24, size);
            ctx.fillRect(size - 24, 0, 24, size);
        } else if (era.id === 'gupta') {
            // White Makrana marble with golden carved lotus rosettes
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(0, 0, size, size);
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 3;
            const grid = 4;
            const step = size / grid;
            for (let x = 0; x < size; x += step) {
                for (let y = 0; y < size; y += step) {
                    ctx.strokeRect(x, y, step, step);
                    ctx.fillStyle = '#f59e0b';
                    ctx.beginPath();
                    ctx.arc(x + step / 2, y + step / 2, 16, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#fbbf24';
                    ctx.beginPath();
                    ctx.arc(x + step / 2, y + step / 2, 8, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        } else if (era.id === 'chola') {
            // Granite temple pavers with Dravidian border relief moldings
            ctx.fillStyle = era.road.baseColor;
            ctx.fillRect(0, 0, size, size);
            ctx.strokeStyle = era.road.mortarColor;
            ctx.lineWidth = 6;
            const rows = 8;
            const rh = size / rows;
            for (let r = 0; r < rows; r++) {
                ctx.strokeRect(0, r * rh, size, rh);
                for (let c = 0; c < 4; c++) {
                    const cx = c * (size / 4) + ((r % 2) * 32);
                    ctx.strokeRect(cx, r * rh, size / 4, rh);
                }
            }
            ctx.fillStyle = '#0284c7';
            ctx.fillRect(0, 0, 20, size);
            ctx.fillRect(size - 20, 0, 20, size);
        } else if (era.id === 'delhi_sultanate') {
            // Mehrauli red sandstone with arched Islamic stone patterns
            ctx.fillStyle = era.road.baseColor;
            ctx.fillRect(0, 0, size, size);
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 4;
            const step = 64;
            for (let x = 0; x < size; x += step) {
                for (let y = 0; y < size; y += step) {
                    ctx.strokeRect(x, y, step, step);
                    ctx.fillStyle = (x + y) % (step * 2) === 0 ? '#b91c1c' : '#7f1d1d';
                    ctx.fillRect(x + 4, y + 4, step - 8, step - 8);
                }
            }
        } else if (era.id === 'vijayanagara') {
            // Hampi diamond bazaar granite pavers with gold borders
            ctx.fillStyle = era.road.baseColor;
            ctx.fillRect(0, 0, size, size);
            ctx.strokeStyle = '#292524';
            ctx.lineWidth = 5;
            const s = size / 6;
            for (let i = 0; i < 6; i++) {
                for (let j = 0; j < 6; j++) {
                    ctx.fillStyle = (i + j) % 2 === 0 ? '#44403c' : '#57534e';
                    ctx.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
                    ctx.strokeRect(i * s, j * s, s, s);
                }
            }
            ctx.fillStyle = '#eab308';
            ctx.fillRect(0, 0, 18, size);
            ctx.fillRect(size - 18, 0, 18, size);
        } else if (era.id === 'mughal') {
            // Red Sikri sandstone with 8-point geometric star mosaic
            ctx.fillStyle = era.road.baseColor;
            ctx.fillRect(0, 0, size, size);
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 4;
            const step = 64;
            for (let x = 0; x < size; x += step) {
                for (let y = 0; y < size; y += step) {
                    ctx.strokeRect(x, y, step, step);
                    ctx.fillStyle = (x + y) % (step * 2) === 0 ? '#ffffff' : '#7f1d1d';
                    ctx.beginPath();
                    ctx.arc(x + step / 2, y + step / 2, 12, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        } else if (era.id === 'maratha') {
            // Rugged Deccan basalt cobblestones
            ctx.fillStyle = era.road.baseColor;
            ctx.fillRect(0, 0, size, size);
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 4;
            const numStones = 12;
            const s = size / numStones;
            for (let i = 0; i < numStones; i++) {
                for (let j = 0; j < numStones; j++) {
                    ctx.fillStyle = (i * 7 + j * 13) % 2 === 0 ? '#1e293b' : '#334155';
                    ctx.beginPath();
                    ctx.roundRect ? ctx.roundRect(i * s + 2, j * s + 2, s - 4, s - 4, 8) : ctx.rect(i * s + 2, j * s + 2, s - 4, s - 4);
                    ctx.fill();
                    ctx.stroke();
                }
            }
        } else {
            // Modern asphalt expressway with clean lane markings
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, size, size);
            ctx.fillStyle = '#f8fafc';
            const dashH = 48;
            const gap = 32;
            for (let y = 0; y < size; y += dashH + gap) {
                ctx.fillRect(size / 3 - 3, y, 6, dashH);
                ctx.fillRect((size / 3) * 2 - 3, y, 6, dashH);
            }
            ctx.fillStyle = '#facc15';
            ctx.fillRect(0, 0, 14, size);
            ctx.fillRect(size - 14, 0, 14, size);
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(1, 4);
        this.texturesCache[era.id] = texture;
        return texture;
    }

    // ========================================================================
    // ROAD SEGMENT POOL WITH ROADSIDE REAL IMAGE BACKDROPS
    // ========================================================================
    setupRoadPool() {
        const roadWidth = this.config.LANE_WIDTH * 3.4; // 3 lanes + shoulders
        const roadLength = this.config.SEGMENT_LENGTH;
        const totalSegments = this.config.VISIBLE_SEGMENTS;

        for (let i = 0; i < totalSegments; i++) {
            const segment = new THREE.Group();

            // Main Road Surface
            const roadGeo = new THREE.PlaneGeometry(roadWidth, roadLength, 1, 1);
            roadGeo.rotateX(-Math.PI / 2);
            const roadMat = new THREE.MeshStandardMaterial({
                roughness: 0.8,
                metalness: 0.1,
                map: this.getRoadTexture(this.eras[0])
            });
            const roadMesh = new THREE.Mesh(roadGeo, roadMat);
            roadMesh.receiveShadow = true;
            segment.add(roadMesh);
            segment.roadMesh = roadMesh;

            // Side Curbs / Retaining walls
            const curbWidth = 0.8;
            const curbHeight = 0.45;
            const curbGeo = new THREE.BoxGeometry(curbWidth, curbHeight, roadLength);
            const curbMat = new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.9 });

            const leftCurb = new THREE.Mesh(curbGeo, curbMat);
            leftCurb.position.set(-roadWidth / 2 - curbWidth / 2, curbHeight / 2, 0);
            leftCurb.receiveShadow = true;
            segment.add(leftCurb);
            segment.leftCurb = leftCurb;

            const rightCurb = new THREE.Mesh(curbGeo, curbMat);
            rightCurb.position.set(roadWidth / 2 + curbWidth / 2, curbHeight / 2, 0);
            rightCurb.receiveShadow = true;
            segment.add(rightCurb);
            segment.rightCurb = rightCurb;

            // Side landscape terrain
            const sideTerrainGeo = new THREE.PlaneGeometry(35, roadLength);
            sideTerrainGeo.rotateX(-Math.PI / 2);
            const sideTerrainMat = new THREE.MeshStandardMaterial({ color: 0x3d2817, roughness: 1.0 });

            const leftTerrain = new THREE.Mesh(sideTerrainGeo, sideTerrainMat);
            leftTerrain.position.set(-roadWidth / 2 - curbWidth - 17.5, -0.05, 0);
            leftTerrain.receiveShadow = true;
            segment.add(leftTerrain);
            segment.leftTerrain = leftTerrain;

            const rightTerrain = new THREE.Mesh(sideTerrainGeo, sideTerrainMat);
            rightTerrain.position.set(roadWidth / 2 + curbWidth + 17.5, -0.05, 0);
            rightTerrain.receiveShadow = true;
            segment.add(rightTerrain);
            segment.rightTerrain = rightTerrain;

            // REAL IMAGE ROADSIDE PANORAMIC BACKDROPS (3 Distinct Images Alternating)
            // Positioned on left and right horizons along the highway with ornate heritage framing
            segment.segmentIndex = i;
            const backdropGeo = new THREE.PlaneGeometry(34, 15);
            const realTex = this.getRealImageTexture(this.eras[0], i % 3);

            // Left Roadside Real Image Billboard
            const leftBackdropMat = new THREE.MeshBasicMaterial({
                map: realTex,
                side: THREE.DoubleSide
            });
            const leftBackdrop = new THREE.Mesh(backdropGeo, leftBackdropMat);
            leftBackdrop.position.set(-22.0, 7.5, 0);
            leftBackdrop.rotation.y = Math.PI / 10; // angled slightly inward toward road
            segment.add(leftBackdrop);
            segment.leftBackdrop = leftBackdrop;

            // Grand Golden Frame for Left Billboard
            const frameGeo = new THREE.BoxGeometry(34.8, 15.8, 0.4);
            const frameMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.6, metalness: 0.5 });
            const leftFrame = new THREE.Mesh(frameGeo, frameMat);
            leftFrame.position.set(-22.1, 7.5, -0.22);
            leftFrame.rotation.y = Math.PI / 10;
            segment.add(leftFrame);

            // Right Roadside Real Image Billboard
            const rightBackdropMat = new THREE.MeshBasicMaterial({
                map: realTex,
                side: THREE.DoubleSide
            });
            const rightBackdrop = new THREE.Mesh(backdropGeo, rightBackdropMat);
            rightBackdrop.position.set(22.0, 7.5, 0);
            rightBackdrop.rotation.y = -Math.PI / 10; // angled slightly inward toward road
            segment.add(rightBackdrop);
            segment.rightBackdrop = rightBackdrop;

            // Grand Golden Frame for Right Billboard
            const rightFrame = new THREE.Mesh(frameGeo, frameMat);
            rightFrame.position.set(22.1, 7.5, -0.22);
            rightFrame.rotation.y = -Math.PI / 10;
            segment.add(rightFrame);

            // Side Historical Decorations (pillars, lamps, trees, jars)
            segment.decorations = new THREE.Group();
            this.buildSegmentDecorations(segment.decorations, this.eras[0]);
            segment.add(segment.decorations);

            segment.position.z = -i * roadLength;
            this.scene.add(segment);
            this.roadSegments.push(segment);
        }
    }

    buildSegmentDecorations(group, era) {
        while (group.children.length > 0) {
            group.remove(group.children[0]);
        }

        const roadWidth = this.config.LANE_WIDTH * 3.4;
        const leftX = -roadWidth / 2 - 1.6;
        const rightX = roadWidth / 2 + 1.6;
        const zPositions = [-10, 10];

        zPositions.forEach(z => {
            [leftX, rightX].forEach((x, isRight) => {
                const decor = this.createEraSideDecor(era, isRight);
                if (decor) {
                    decor.position.set(x, 0, z);
                    group.add(decor);
                }
            });
        });
    }

    createEraSideDecor(era, isRight) {
        const itemType = era.road.sidewalkItem;
        const group = new THREE.Group();

        if (itemType === 'indus_pithos') {
            const jarGeo = new THREE.CylinderGeometry(0.5, 0.35, 1.2, 8);
            const jarMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.9 });
            const jar = new THREE.Mesh(jarGeo, jarMat);
            jar.position.y = 0.6;
            jar.castShadow = true;
            group.add(jar);

            const rimGeo = new THREE.TorusGeometry(0.48, 0.1, 6, 12);
            rimGeo.rotateX(Math.PI / 2);
            const rim = new THREE.Mesh(rimGeo, jarMat);
            rim.position.y = 1.2;
            group.add(rim);
        } else if (itemType === 'ashoka_pillar') {
            const pillarGeo = new THREE.CylinderGeometry(0.35, 0.45, 4.5, 12);
            const pillarMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.7 });
            const pillar = new THREE.Mesh(pillarGeo, pillarMat);
            pillar.position.y = 2.25;
            pillar.castShadow = true;
            group.add(pillar);

            const capitalGeo = new THREE.BoxGeometry(0.9, 0.7, 0.9);
            const capitalMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.3, roughness: 0.5 });
            const capital = new THREE.Mesh(capitalGeo, capitalMat);
            capital.position.y = 4.8;
            group.add(capital);
        } else if (itemType === 'golden_lamp_stambha') {
            const baseGeo = new THREE.BoxGeometry(0.9, 0.6, 0.9);
            const baseMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 });
            const base = new THREE.Mesh(baseGeo, baseMat);
            base.position.y = 0.3;
            group.add(base);

            const stambhaGeo = new THREE.CylinderGeometry(0.3, 0.35, 3.8, 10);
            const stambha = new THREE.Mesh(stambhaGeo, baseMat);
            stambha.position.y = 2.4;
            stambha.castShadow = true;
            group.add(stambha);

            const lampGeo = new THREE.SphereGeometry(0.45, 8, 8);
            const lampMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.6 });
            const lamp = new THREE.Mesh(lampGeo, lampMat);
            lamp.position.y = 4.4;
            group.add(lamp);
        } else if (itemType === 'chola_bronze_bell') {
            const postGeo = new THREE.CylinderGeometry(0.3, 0.3, 3.6, 8);
            const postMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 });
            const post = new THREE.Mesh(postGeo, postMat);
            post.position.y = 1.8;
            post.castShadow = true;
            group.add(post);

            const bellGeo = new THREE.ConeGeometry(0.5, 0.8, 8);
            const bellMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.3 });
            const bell = new THREE.Mesh(bellGeo, bellMat);
            bell.position.y = 3.6;
            group.add(bell);
        } else if (itemType === 'sultanate_minar_post') {
            const minarGeo = new THREE.CylinderGeometry(0.28, 0.36, 4.2, 10);
            const minarMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.8 });
            const minar = new THREE.Mesh(minarGeo, minarMat);
            minar.position.y = 2.1;
            minar.castShadow = true;
            group.add(minar);
        } else if (itemType === 'vijayanagara_chariot_pillar') {
            const postGeo = new THREE.BoxGeometry(0.6, 4.0, 0.6);
            const postMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.8 });
            const post = new THREE.Mesh(postGeo, postMat);
            post.position.y = 2.0;
            post.castShadow = true;
            group.add(post);
        } else if (itemType === 'mughal_cypress') {
            const trunkGeo = new THREE.CylinderGeometry(0.2, 0.25, 1.2, 6);
            const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
            const trunk = new THREE.Mesh(trunkGeo, trunkMat);
            trunk.position.y = 0.6;
            group.add(trunk);

            const foliageGeo = new THREE.ConeGeometry(0.7, 3.8, 8);
            const foliageMat = new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.9 });
            const foliage = new THREE.Mesh(foliageGeo, foliageMat);
            foliage.position.y = 2.8;
            foliage.castShadow = true;
            group.add(foliage);
        } else if (itemType === 'maratha_bhagwa_flag') {
            const postGeo = new THREE.CylinderGeometry(0.12, 0.15, 4.8, 6);
            const postMat = new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.9 });
            const post = new THREE.Mesh(postGeo, postMat);
            post.position.y = 2.4;
            post.castShadow = true;
            group.add(post);

            const flagGeo = new THREE.PlaneGeometry(1.4, 0.9);
            const flagMat = new THREE.MeshStandardMaterial({ color: 0xea580c, side: THREE.DoubleSide });
            const flag = new THREE.Mesh(flagGeo, flagMat);
            flag.position.set(0.7, 4.3, 0);
            group.add(flag);
        } else {
            const poleGeo = new THREE.CylinderGeometry(0.12, 0.18, 5.0, 8);
            const poleMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9, roughness: 0.2 });
            const pole = new THREE.Mesh(poleGeo, poleMat);
            pole.position.y = 2.5;
            group.add(pole);

            const armGeo = new THREE.BoxGeometry(1.2, 0.15, 0.3);
            const arm = new THREE.Mesh(armGeo, poleMat);
            arm.position.set(isRight ? -0.5 : 0.5, 4.9, 0);
            group.add(arm);

            const ledGeo = new THREE.BoxGeometry(0.8, 0.1, 0.25);
            const ledMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.9 });
            const led = new THREE.Mesh(ledGeo, ledMat);
            led.position.set(isRight ? -0.5 : 0.5, 4.8, 0);
            group.add(led);
        }

        return group;
    }

    // ========================================================================
    // ROADSIDE HISTORICAL MILESTONE SIGN BOARDS (Zero Hindrance)
    // ========================================================================
    createRoadsideSignboard(era, zPosition) {
        const group = new THREE.Group();

        // 1. Two carved stone/wood pedestal upright posts
        const postGeo = new THREE.CylinderGeometry(0.14, 0.18, 3.8, 8);
        const postMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.9 });
        
        const leftPost = new THREE.Mesh(postGeo, postMat);
        leftPost.position.set(-1.6, 1.9, 0);
        group.add(leftPost);

        const rightPost = new THREE.Mesh(postGeo, postMat);
        rightPost.position.set(1.6, 1.9, 0);
        group.add(rightPost);

        // Pedestal Stone Footing
        const footingGeo = new THREE.BoxGeometry(4.0, 0.5, 1.2);
        const footing = new THREE.Mesh(footingGeo, postMat);
        footing.position.y = 0.25;
        group.add(footing);

        // 2. High-resolution canvas texture for the written board face
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // Board background (rich royal parchment with gold border)
        ctx.fillStyle = era.signboard.boardColor || '#78350f';
        ctx.fillRect(0, 0, 1024, 512);

        // Double golden borders
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, 988, 476);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, 960, 448);

        // Top Header: Milestone Distance & Period
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 36px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`📍 ${era.milestoneMeters}m MILESTONE • ${era.period}`, 512, 85);

        // Main Heading: Era Title
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 62px Outfit, sans-serif';
        ctx.fillText(`${era.signboard.icon} ${era.signboard.titleEn}`, 512, 175);

        // Bilingual Hindi Title
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 46px Outfit, sans-serif';
        ctx.fillText(era.signboard.titleHi, 512, 245);

        // Divider Line
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(120, 275);
        ctx.lineTo(904, 275);
        ctx.stroke();

        // Landmark / Historical Feature
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 32px Outfit, sans-serif';
        ctx.fillText(era.signboard.landmark, 512, 340);

        // Roadway / Archaeological Element
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'italic 26px Outfit, sans-serif';
        ctx.fillText(`Historical Highway: ${era.road.titleEn}`, 512, 400);

        // Historical Factoid snippet
        ctx.fillStyle = '#94a3b8';
        ctx.font = '24px Outfit, sans-serif';
        ctx.fillText(`"Run across India's living history without hindrance"`, 512, 455);

        const signTex = new THREE.CanvasTexture(canvas);

        // Board Mesh
        const boardGeo = new THREE.BoxGeometry(3.6, 2.0, 0.16);
        const boardMat = new THREE.MeshStandardMaterial({
            map: signTex,
            roughness: 0.5,
            metalness: 0.1
        });
        const board = new THREE.Mesh(boardGeo, boardMat);
        board.position.y = 2.4;
        group.add(board);

        // Top Lanterns on posts
        const lanternGeo = new THREE.SphereGeometry(0.2, 8, 8);
        const lanternMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
        [-1.6, 1.6].forEach(x => {
            const lantern = new THREE.Mesh(lanternGeo, lanternMat);
            lantern.position.set(x, 3.9, 0);
            group.add(lantern);

            const light = new THREE.PointLight(0xf59e0b, 1.0, 8);
            light.position.set(x, 4.0, 0.5);
            group.add(light);
        });

        // Position strictly on roadside shoulder (x = -4.8m)
        // Active lanes are x = -2.6, 0, +2.6, so x = -4.8 has zero collision with runner!
        group.position.set(-4.8, 0, zPosition);
        group.isSignboard = true;
        this.scene.add(group);
        this.roadsideSignboards.push(group);
        return group;
    }

    // ========================================================================
    // ARTICULATED PROCEDURAL 3D RUNNER RIG & WARDROBE SYSTEM
    // ========================================================================
    setupCharacter() {
        this.playerGroup = new THREE.Group();

        const era = this.eras[this.currentEraIndex];
        const cost = era.costume;

        // Shared materials
        this.skinMat = new THREE.MeshStandardMaterial({ color: cost.skinColor, roughness: 0.65, metalness: 0.05 });
        this.clothMat = new THREE.MeshStandardMaterial({ color: cost.dhotiColor, roughness: 0.75 });
        this.sashMat = new THREE.MeshStandardMaterial({ color: cost.sashColor, roughness: 0.7 });
        this.ornamentMat = new THREE.MeshStandardMaterial({ color: cost.ornamentColor, metalness: 0.85, roughness: 0.25 });
        this.hairMat = new THREE.MeshStandardMaterial({ color: cost.hairColor, roughness: 0.9 });
        this.shoesMat = new THREE.MeshStandardMaterial({ color: cost.shoesColor, roughness: 0.8 });
        this.eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        this.irisMat = new THREE.MeshStandardMaterial({ color: 0x3d1a04, roughness: 0.3 });
        this.pupilMat = new THREE.MeshBasicMaterial({ color: 0x050505 });
        this.glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        this.lipMat = new THREE.MeshStandardMaterial({ color: 0x8f3d32, roughness: 0.6 });

        // Pelvis / Hips (Root pivot)
        this.hips = new THREE.Group();
        this.hips.position.y = 1.05;
        this.playerGroup.add(this.hips);

        // 1. ATHLETIC V-TAPER TORSO
        const torsoGeo = new THREE.CylinderGeometry(0.38, 0.28, 0.85, 10);
        torsoGeo.scale(1.0, 1.0, 0.68);
        this.torsoMesh = new THREE.Mesh(torsoGeo, this.clothMat);
        this.torsoMesh.position.y = 0.45;
        this.torsoMesh.castShadow = true;
        this.hips.add(this.torsoMesh);

        // Sculpted Pectoral Chest Muscles (Left & Right)
        const pecGeo = new THREE.BoxGeometry(0.24, 0.21, 0.1);
        this.leftPec = new THREE.Mesh(pecGeo, this.skinMat);
        this.leftPec.position.set(-0.13, 0.64, 0.16);
        this.leftPec.rotation.z = -0.06;
        this.leftPec.castShadow = true;
        this.hips.add(this.leftPec);

        this.rightPec = new THREE.Mesh(pecGeo, this.skinMat);
        this.rightPec.position.set(0.13, 0.64, 0.16);
        this.rightPec.rotation.z = 0.06;
        this.rightPec.castShadow = true;
        this.hips.add(this.rightPec);

        // Sculpted 6-Pack Abdominal Muscles
        this.abMeshes = [];
        const abGeo = new THREE.BoxGeometry(0.10, 0.075, 0.06);
        const abRows = [0.46, 0.36, 0.26];
        abRows.forEach(y => {
            [-0.065, 0.065].forEach(x => {
                const ab = new THREE.Mesh(abGeo, this.skinMat);
                ab.position.set(x, y, 0.155);
                this.hips.add(ab);
                this.abMeshes.push(ab);
            });
        });

        // Flowing Diagonal Chest Sash / Angavastram
        const sashGeo = new THREE.BoxGeometry(0.72, 0.22, 0.44);
        this.sashMesh = new THREE.Mesh(sashGeo, this.sashMat);
        this.sashMesh.position.set(0, 0.52, 0.02);
        this.sashMesh.rotation.z = 0.35;
        this.hips.add(this.sashMesh);

        // Royal Golden Torque / Necklace
        const neckJewelGeo = new THREE.TorusGeometry(0.22, 0.035, 6, 16);
        neckJewelGeo.rotateX(Math.PI / 2);
        this.necklaceMesh = new THREE.Mesh(neckJewelGeo, this.ornamentMat);
        this.necklaceMesh.position.set(0, 0.80, 0.06);
        this.hips.add(this.necklaceMesh);

        // 2. ATHLETIC BACK MUSCULATURE (Visible in Temple Run Chase View)
        // Left & Right Upper Back / Scapula plates
        const backMuscleGeo = new THREE.BoxGeometry(0.25, 0.28, 0.08);
        this.leftBackMuscle = new THREE.Mesh(backMuscleGeo, this.skinMat);
        this.leftBackMuscle.position.set(-0.13, 0.62, -0.16);
        this.leftBackMuscle.rotation.z = 0.08;
        this.leftBackMuscle.castShadow = true;
        this.hips.add(this.leftBackMuscle);

        this.rightBackMuscle = new THREE.Mesh(backMuscleGeo, this.skinMat);
        this.rightBackMuscle.position.set(0.13, 0.62, -0.16);
        this.rightBackMuscle.rotation.z = -0.08;
        this.rightBackMuscle.castShadow = true;
        this.hips.add(this.rightBackMuscle);

        // Trapezius Slope Mesh at nape
        const trapGeo = new THREE.BoxGeometry(0.32, 0.16, 0.08);
        this.trapMesh = new THREE.Mesh(trapGeo, this.skinMat);
        this.trapMesh.position.set(0, 0.76, -0.14);
        this.trapMesh.castShadow = true;
        this.hips.add(this.trapMesh);

        // Spine Furrow
        const spineGeo = new THREE.BoxGeometry(0.045, 0.52, 0.05);
        this.spineMesh = new THREE.Mesh(spineGeo, this.skinMat);
        this.spineMesh.position.set(0, 0.48, -0.17);
        this.hips.add(this.spineMesh);

        // Traditional Indian Dhoti Kashta (Back waistband pleats)
        const kashtaGeo = new THREE.BoxGeometry(0.16, 0.42, 0.09);
        this.kashtaMesh = new THREE.Mesh(kashtaGeo, this.clothMat);
        this.kashtaMesh.position.set(0, 0.14, -0.18);
        this.kashtaMesh.castShadow = true;
        this.hips.add(this.kashtaMesh);

        // Royal Waistband / Kamarband & Rear Golden Buckle
        const kamarbandGeo = new THREE.TorusGeometry(0.32, 0.04, 6, 16);
        kamarbandGeo.rotateX(Math.PI / 2);
        this.kamarbandMesh = new THREE.Mesh(kamarbandGeo, this.ornamentMat);
        this.kamarbandMesh.position.set(0, 0.08, 0);
        this.hips.add(this.kamarbandMesh);

        const buckleGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.04, 8);
        buckleGeo.rotateX(Math.PI / 2);
        this.rearBuckle = new THREE.Mesh(buckleGeo, this.ornamentMat);
        this.rearBuckle.position.set(0, 0.08, -0.32);
        this.hips.add(this.rearBuckle);

        // Fluttering Angavastram / Royal Sash Tails (Dynamic rear streamers in the wind)
        this.rearSashGroup = new THREE.Group();
        this.rearSashGroup.position.set(0.12, 0.54, -0.18);
        this.hips.add(this.rearSashGroup);

        const sashTailGeo = new THREE.PlaneGeometry(0.14, 0.65);
        this.rearSashMesh = new THREE.Mesh(sashTailGeo, new THREE.MeshStandardMaterial({
            color: cost.sashColor,
            side: THREE.DoubleSide,
            roughness: 0.7
        }));
        this.rearSashMesh.position.set(0, -0.32, 0);
        this.rearSashMesh.castShadow = true;
        this.rearSashGroup.add(this.rearSashMesh);

        const sashTail2Geo = new THREE.PlaneGeometry(0.11, 0.50);
        this.rearSashMesh2 = new THREE.Mesh(sashTail2Geo, new THREE.MeshStandardMaterial({
            color: cost.sashColor,
            side: THREE.DoubleSide,
            roughness: 0.7
        }));
        this.rearSashMesh2.position.set(-0.12, -0.25, 0.02);
        this.rearSashMesh2.castShadow = true;
        this.rearSashGroup.add(this.rearSashMesh2);

        // 3. HEAD, NECK & SCULPTED EXPRESSIVE FACE
        this.headGroup = new THREE.Group();
        this.headGroup.position.y = 1.05;
        this.hips.add(this.headGroup);

        // Muscular Neck
        const neckGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.24, 8);
        this.neckMesh = new THREE.Mesh(neckGeo, this.skinMat);
        this.neckMesh.position.y = -0.12;
        this.headGroup.add(this.neckMesh);

        // Cranium Base
        const headGeo = new THREE.SphereGeometry(0.28, 14, 14);
        headGeo.scale(0.92, 1.08, 1.0);
        this.headMesh = new THREE.Mesh(headGeo, this.skinMat);
        this.headMesh.castShadow = true;
        this.headGroup.add(this.headMesh);

        // Sculpted Athletic Jawline & Chin
        const jawGeo = new THREE.BoxGeometry(0.22, 0.12, 0.18);
        this.jawMesh = new THREE.Mesh(jawGeo, this.skinMat);
        this.jawMesh.position.set(0, -0.16, 0.10);
        this.headGroup.add(this.jawMesh);

        const chinGeo = new THREE.SphereGeometry(0.08, 8, 8);
        this.chinMesh = new THREE.Mesh(chinGeo, this.skinMat);
        this.chinMesh.position.set(0, -0.22, 0.18);
        this.headGroup.add(this.chinMesh);

        // Expressive Eyes (Left & Right)
        const eyeGeo = new THREE.SphereGeometry(0.046, 8, 8);
        eyeGeo.scale(1.2, 0.75, 0.6);
        const irisGeo = new THREE.SphereGeometry(0.026, 8, 8);
        const pupilGeo = new THREE.SphereGeometry(0.014, 6, 6);
        const glintGeo = new THREE.SphereGeometry(0.007, 4, 4);

        [-0.095, 0.095].forEach(x => {
            // White sclera
            const sclera = new THREE.Mesh(eyeGeo, this.eyeWhiteMat);
            sclera.position.set(x, 0.035, 0.24);
            this.headGroup.add(sclera);

            // Amber-brown iris
            const iris = new THREE.Mesh(irisGeo, this.irisMat);
            iris.position.set(x, 0.035, 0.262);
            this.headGroup.add(iris);

            // Dark pupil
            const pupil = new THREE.Mesh(pupilGeo, this.pupilMat);
            pupil.position.set(x, 0.035, 0.274);
            this.headGroup.add(pupil);

            // Specular reflection glint
            const glint = new THREE.Mesh(glintGeo, this.glintMat);
            glint.position.set(x + (x > 0 ? -0.008 : 0.008), 0.046, 0.282);
            this.headGroup.add(glint);
        });

        // Athletic Eyebrows
        const browGeo = new THREE.BoxGeometry(0.09, 0.022, 0.035);
        const leftBrow = new THREE.Mesh(browGeo, this.hairMat);
        leftBrow.position.set(-0.095, 0.088, 0.252);
        leftBrow.rotation.z = -0.12;
        this.headGroup.add(leftBrow);

        const rightBrow = new THREE.Mesh(browGeo, this.hairMat);
        rightBrow.position.set(0.095, 0.088, 0.252);
        rightBrow.rotation.z = 0.12;
        this.headGroup.add(rightBrow);

        // Sculpted 3D Nose Bridge & Tip
        const noseBridgeGeo = new THREE.BoxGeometry(0.045, 0.11, 0.06);
        this.noseBridge = new THREE.Mesh(noseBridgeGeo, this.skinMat);
        this.noseBridge.position.set(0, -0.015, 0.27);
        this.headGroup.add(this.noseBridge);

        const noseTipGeo = new THREE.SphereGeometry(0.035, 6, 6);
        this.noseTip = new THREE.Mesh(noseTipGeo, this.skinMat);
        this.noseTip.position.set(0, -0.065, 0.292);
        this.headGroup.add(this.noseTip);

        // Sculpted Mouth & Lips
        const lipGeo = new THREE.BoxGeometry(0.09, 0.024, 0.035);
        this.mouthMesh = new THREE.Mesh(lipGeo, this.lipMat);
        this.mouthMesh.position.set(0, -0.125, 0.255);
        this.headGroup.add(this.mouthMesh);

        // Anatomical Ears
        const earGeo = new THREE.BoxGeometry(0.04, 0.09, 0.06);
        [-0.27, 0.27].forEach(x => {
            const ear = new THREE.Mesh(earGeo, this.skinMat);
            ear.position.set(x, 0.02, 0.02);
            this.headGroup.add(ear);
        });

        // Hair Volume
        const hairGeo = new THREE.SphereGeometry(0.29, 12, 12);
        hairGeo.scale(0.96, 1.05, 0.95);
        this.hairMesh = new THREE.Mesh(hairGeo, this.hairMat);
        this.hairMesh.position.set(0, 0.06, -0.04);
        this.headGroup.add(this.hairMesh);

        // Swappable Headwear
        this.headwearGroup = new THREE.Group();
        this.headGroup.add(this.headwearGroup);
        this.buildEraHeadwear(era);

        // 3. BROAD DELTOID SHOULDERS & MUSCULAR ARMS WITH CLENCHED FISTS
        const deltoidGeo = new THREE.SphereGeometry(0.12, 8, 8);
        [-0.48, 0.48].forEach(x => {
            const shoulder = new THREE.Mesh(deltoidGeo, this.skinMat);
            shoulder.position.set(x, 0.78, 0);
            this.hips.add(shoulder);
        });

        const armGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.55, 8);
        const forearmGeo = new THREE.CylinderGeometry(0.09, 0.075, 0.5, 8);
        const fistGeo = new THREE.BoxGeometry(0.12, 0.12, 0.14);
        const armletGeo = new THREE.TorusGeometry(0.11, 0.025, 6, 12);
        armletGeo.rotateX(Math.PI / 2);
        const wristGeo = new THREE.TorusGeometry(0.085, 0.02, 6, 12);
        wristGeo.rotateX(Math.PI / 2);

        // Left Arm
        this.leftArm = new THREE.Group();
        this.leftArm.position.set(-0.48, 0.75, 0);
        this.hips.add(this.leftArm);

        this.leftUpperArmMesh = new THREE.Mesh(armGeo, this.skinMat);
        this.leftUpperArmMesh.position.y = -0.25;
        this.leftUpperArmMesh.castShadow = true;
        this.leftArm.add(this.leftUpperArmMesh);

        const leftArmlet = new THREE.Mesh(armletGeo, this.ornamentMat);
        leftArmlet.position.y = -0.15;
        this.leftArm.add(leftArmlet);

        this.leftForearm = new THREE.Group();
        this.leftForearm.position.y = -0.52;
        this.leftArm.add(this.leftForearm);

        this.leftForearmMesh = new THREE.Mesh(forearmGeo, this.skinMat);
        this.leftForearmMesh.position.y = -0.22;
        this.leftForearmMesh.castShadow = true;
        this.leftForearm.add(this.leftForearmMesh);

        const leftWrist = new THREE.Mesh(wristGeo, this.ornamentMat);
        leftWrist.position.y = -0.42;
        this.leftForearm.add(leftWrist);

        // Left Clenched Running Fist
        this.leftFist = new THREE.Mesh(fistGeo, this.skinMat);
        this.leftFist.position.set(0, -0.48, 0.02);
        this.leftFist.castShadow = true;
        this.leftForearm.add(this.leftFist);

        // Right Arm
        this.rightArm = new THREE.Group();
        this.rightArm.position.set(0.48, 0.75, 0);
        this.hips.add(this.rightArm);

        this.rightUpperArmMesh = new THREE.Mesh(armGeo, this.skinMat);
        this.rightUpperArmMesh.position.y = -0.25;
        this.rightUpperArmMesh.castShadow = true;
        this.rightArm.add(this.rightUpperArmMesh);

        const rightArmlet = new THREE.Mesh(armletGeo, this.ornamentMat);
        rightArmlet.position.y = -0.15;
        this.rightArm.add(rightArmlet);

        this.rightForearm = new THREE.Group();
        this.rightForearm.position.y = -0.52;
        this.rightArm.add(this.rightForearm);

        this.rightForearmMesh = new THREE.Mesh(forearmGeo, this.skinMat);
        this.rightForearmMesh.position.y = -0.22;
        this.rightForearmMesh.castShadow = true;
        this.rightForearm.add(this.rightForearmMesh);

        const rightWrist = new THREE.Mesh(wristGeo, this.ornamentMat);
        rightWrist.position.y = -0.42;
        this.rightForearm.add(rightWrist);

        // Right Clenched Running Fist
        this.rightFist = new THREE.Mesh(fistGeo, this.skinMat);
        this.rightFist.position.set(0, -0.48, 0.02);
        this.rightFist.castShadow = true;
        this.rightForearm.add(this.rightFist);

        // 4. ATHLETIC LOWER BODY (Thighs, Knees, Calves & Footwear)
        const thighGeo = new THREE.CylinderGeometry(0.145, 0.115, 0.6, 8);
        const kneeGeo = new THREE.SphereGeometry(0.09, 8, 8);
        const shinGeo = new THREE.CylinderGeometry(0.11, 0.085, 0.55, 8);
        const footGeo = new THREE.BoxGeometry(0.18, 0.13, 0.34);

        // Left Leg
        this.leftLeg = new THREE.Group();
        this.leftLeg.position.set(-0.22, 0, 0);
        this.hips.add(this.leftLeg);

        this.leftThighMesh = new THREE.Mesh(thighGeo, this.clothMat);
        this.leftThighMesh.position.y = -0.3;
        this.leftThighMesh.castShadow = true;
        this.leftLeg.add(this.leftThighMesh);

        const leftKnee = new THREE.Mesh(kneeGeo, this.skinMat);
        leftKnee.position.set(0, -0.58, 0.02);
        this.leftLeg.add(leftKnee);

        this.leftShin = new THREE.Group();
        this.leftShin.position.y = -0.6;
        this.leftLeg.add(this.leftShin);

        this.leftShinMesh = new THREE.Mesh(shinGeo, this.skinMat);
        this.leftShinMesh.position.y = -0.26;
        this.leftShinMesh.castShadow = true;
        this.leftShin.add(this.leftShinMesh);

        this.leftFootMesh = new THREE.Mesh(footGeo, this.shoesMat);
        this.leftFootMesh.position.set(0, -0.55, 0.08);
        this.leftFootMesh.castShadow = true;
        this.leftShin.add(this.leftFootMesh);

        // Right Leg
        this.rightLeg = new THREE.Group();
        this.rightLeg.position.set(0.22, 0, 0);
        this.hips.add(this.rightLeg);

        this.rightThighMesh = new THREE.Mesh(thighGeo, this.clothMat);
        this.rightThighMesh.position.y = -0.3;
        this.rightThighMesh.castShadow = true;
        this.rightLeg.add(this.rightThighMesh);

        const rightKnee = new THREE.Mesh(kneeGeo, this.skinMat);
        rightKnee.position.set(0, -0.58, 0.02);
        this.rightLeg.add(rightKnee);

        this.rightShin = new THREE.Group();
        this.rightShin.position.y = -0.6;
        this.rightLeg.add(this.rightShin);

        this.rightShinMesh = new THREE.Mesh(shinGeo, this.skinMat);
        this.rightShinMesh.position.y = -0.26;
        this.rightShinMesh.castShadow = true;
        this.rightShin.add(this.rightShinMesh);

        this.rightFootMesh = new THREE.Mesh(footGeo, this.shoesMat);
        this.rightFootMesh.position.set(0, -0.55, 0.08);
        this.rightFootMesh.castShadow = true;
        this.rightShin.add(this.rightFootMesh);

        // Shield Bubble Visual (Inactive by default)
        const shieldGeo = new THREE.SphereGeometry(1.35, 16, 16);
        const shieldMat = new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0,
            roughness: 0.1,
            metalness: 0.8
        });
        this.shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
        this.shieldMesh.position.y = 1.0;
        this.playerGroup.add(this.shieldMesh);

        this.scene.add(this.playerGroup);
    }

    buildEraHeadwear(era) {
        while (this.headwearGroup.children.length > 0) {
            this.headwearGroup.remove(this.headwearGroup.children[0]);
        }

        const type = era.costume.headwear;
        const color = era.costume.headwearColor;
        const mat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.7 });

        if (type === 'headband') {
            const bandGeo = new THREE.TorusGeometry(0.3, 0.06, 6, 16);
            bandGeo.rotateX(Math.PI / 2);
            const band = new THREE.Mesh(bandGeo, mat);
            band.position.y = 0.06;
            this.headwearGroup.add(band);

            const beadGeo = new THREE.SphereGeometry(0.08, 8, 8);
            const beadMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.7 });
            const bead = new THREE.Mesh(beadGeo, beadMat);
            bead.position.set(0, 0.06, 0.3);
            this.headwearGroup.add(bead);
        } else if (type === 'maurya_pagdi') {
            const turbanGeo = new THREE.SphereGeometry(0.34, 12, 10);
            turbanGeo.scale(1.15, 0.7, 1.15);
            const turban = new THREE.Mesh(turbanGeo, mat);
            turban.position.y = 0.2;
            this.headwearGroup.add(turban);

            const crestGeo = new THREE.ConeGeometry(0.15, 0.45, 6);
            crestGeo.rotateZ(0.2);
            const crest = new THREE.Mesh(crestGeo, this.ornamentMat);
            crest.position.set(-0.1, 0.45, 0.1);
            this.headwearGroup.add(crest);
        } else if (type === 'gupta_mukut') {
            const crownGeo = new THREE.CylinderGeometry(0.32, 0.28, 0.4, 8);
            const crownMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.3 });
            const crown = new THREE.Mesh(crownGeo, crownMat);
            crown.position.y = 0.32;
            this.headwearGroup.add(crown);

            const spikeGeo = new THREE.ConeGeometry(0.08, 0.25, 4);
            [-0.15, 0, 0.15].forEach(x => {
                const spike = new THREE.Mesh(spikeGeo, crownMat);
                spike.position.set(x, 0.55, 0.18);
                this.headwearGroup.add(spike);
            });
        } else if (type === 'chola_kondai') {
            const bunGeo = new THREE.SphereGeometry(0.2, 8, 8);
            const bunMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.9 });
            const bun = new THREE.Mesh(bunGeo, bunMat);
            bun.position.set(0, 0.35, -0.15);
            this.headwearGroup.add(bun);

            const ringGeo = new THREE.TorusGeometry(0.16, 0.05, 6, 12);
            const ring = new THREE.Mesh(ringGeo, this.ornamentMat);
            ring.position.set(0, 0.32, -0.15);
            this.headwearGroup.add(ring);
        } else if (type === 'sultanate_dastar') {
            const dastarGeo = new THREE.SphereGeometry(0.36, 12, 10);
            dastarGeo.scale(1.2, 0.8, 1.2);
            const dastar = new THREE.Mesh(dastarGeo, mat);
            dastar.position.y = 0.22;
            this.headwearGroup.add(dastar);

            const broochGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.05, 8);
            broochGeo.rotateX(Math.PI / 2);
            const brooch = new THREE.Mesh(broochGeo, this.ornamentMat);
            brooch.position.set(0, 0.22, 0.4);
            this.headwearGroup.add(brooch);
        } else if (type === 'vijayanagara_crown') {
            const crownGeo = new THREE.CylinderGeometry(0.22, 0.32, 0.55, 8);
            const crown = new THREE.Mesh(crownGeo, this.ornamentMat);
            crown.position.y = 0.38;
            this.headwearGroup.add(crown);

            const crestGeo = new THREE.ConeGeometry(0.1, 0.35, 6);
            const crest = new THREE.Mesh(crestGeo, this.ornamentMat);
            crest.position.y = 0.72;
            this.headwearGroup.add(crest);
        } else if (type === 'mughal_turban') {
            const turbanGeo = new THREE.SphereGeometry(0.38, 12, 10);
            turbanGeo.scale(1.2, 0.85, 1.2);
            const turban = new THREE.Mesh(turbanGeo, mat);
            turban.position.y = 0.22;
            this.headwearGroup.add(turban);

            const featherGeo = new THREE.ConeGeometry(0.08, 0.5, 6);
            featherGeo.rotateZ(0.25);
            const featherMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
            const feather = new THREE.Mesh(featherGeo, featherMat);
            feather.position.set(-0.15, 0.52, 0.2);
            this.headwearGroup.add(feather);
        } else if (type === 'maratha_feta') {
            const fetaGeo = new THREE.CylinderGeometry(0.36, 0.32, 0.42, 8);
            fetaGeo.rotateZ(0.12);
            const feta = new THREE.Mesh(fetaGeo, mat);
            feta.position.set(0.05, 0.28, 0);
            this.headwearGroup.add(feta);
        } else {
            const visorGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.15, 12, 1, true, 0, Math.PI);
            const visorMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.5 });
            const visor = new THREE.Mesh(visorGeo, visorMat);
            visor.position.set(0, 0.18, 0.1);
            visor.rotateY(-Math.PI / 2);
            this.headwearGroup.add(visor);
        }
    }

    // ========================================================================
    // WARDROBE TRANSFORMATION & COSMIC PORTAL MORPH
    // ========================================================================
    applyEraCostume(era) {
        const cost = era.costume;

        this.clothMat.color.set(cost.dhotiColor);
        this.sashMat.color.set(cost.sashColor);
        this.skinMat.color.set(cost.skinColor);
        this.ornamentMat.color.set(cost.ornamentColor);
        this.hairMat.color.set(cost.hairColor);
        this.shoesMat.color.set(cost.shoesColor);

        if (this.rearSashMesh) this.rearSashMesh.material.color.set(cost.sashColor);
        if (this.rearSashMesh2) this.rearSashMesh2.material.color.set(cost.sashColor);
        if (this.kashtaMesh) this.kashtaMesh.material.color.set(cost.dhotiColor);

        this.buildEraHeadwear(era);

        // Update road textures, real image roadside backdrops, and side decorations
        const roadTexture = this.getRoadTexture(era);
        this.updateBackdropMaterials(era);

        this.roadSegments.forEach(seg => {
            seg.roadMesh.material.map = roadTexture;
            seg.roadMesh.material.needsUpdate = true;
            this.buildSegmentDecorations(seg.decorations, era);
        });

        // Update atmosphere & sky
        this.scene.background.set(era.skyBottom);
        this.scene.fog.color.set(era.fogColor);
        this.ambientLight.color.set(era.ambientLight);
        this.dirLight.color.set(era.dirLight);

        // Audio & Visual Fanfare
        this.audio.playEraFanfare();
        this.triggerPortalBurst();
        this.showEraTransitionBanner(era);
    }

    triggerPortalBurst() {
        for (let i = 0; i < 35; i++) {
            const geo = new THREE.SphereGeometry(0.12 + Math.random() * 0.15, 6, 6);
            const mat = new THREE.MeshBasicMaterial({
                color: Math.random() > 0.4 ? 0xf59e0b : 0xffffff
            });
            const p = new THREE.Mesh(geo, mat);
            p.position.set(
                this.playerX + (Math.random() - 0.5) * 2.5,
                this.playerY + 1.0 + (Math.random() - 0.5) * 2.0,
                this.playerZ + (Math.random() - 0.5) * 2.0
            );
            p.vel = new THREE.Vector3(
                (Math.random() - 0.5) * 8.0,
                (Math.random() * 6.0) + 2.0,
                (Math.random() - 0.5) * 8.0
            );
            p.life = 0.8;
            this.scene.add(p);
            this.particlePool.push(p);
        }
    }

    showEraTransitionBanner(era) {
        const banner = document.getElementById('runnerEraBanner');
        if (!banner) return;

        const isHi = this.lang === 'hi';
        const titleEl = document.getElementById('runnerEraBannerTitle');
        const periodEl = document.getElementById('runnerEraBannerPeriod');
        const factEl = document.getElementById('runnerEraBannerFact');
        const wardrobeEl = document.getElementById('runnerEraBannerWardrobe');

        if (titleEl) titleEl.textContent = isHi ? `✨ ${era.nameHi}` : `✨ ${era.nameEn}`;
        if (periodEl) periodEl.textContent = era.period;
        if (wardrobeEl) wardrobeEl.textContent = isHi ? `👘 नया परिधान: ${era.costume.titleHi}` : `👘 Era Attire: ${era.costume.titleEn}`;
        if (factEl) factEl.textContent = isHi ? era.factoidHi : era.factoidEn;

        banner.classList.add('active');
        clearTimeout(this.bannerTimer);
        this.bannerTimer = setTimeout(() => {
            banner.classList.remove('active');
        }, 4500);
    }

    // ========================================================================
    // PROCEDURAL OBSTACLES, COINS & POWER-UPS
    // ========================================================================
    spawnTrackElementsForSegment(segmentZ) {
        const era = this.eras[this.currentEraIndex];
        const lanes = [-1, 0, 1];

        // 75% chance of spawning an obstacle
        if (Math.random() < 0.75) {
            const obstacleDef = era.obstacles[Math.floor(Math.random() * era.obstacles.length)];
            const laneIndex = lanes[Math.floor(Math.random() * lanes.length)];
            const obstacleZ = segmentZ + (Math.random() - 0.5) * (this.config.SEGMENT_LENGTH * 0.4);

            this.createObstacle(obstacleDef, laneIndex, obstacleZ);
        }

        // Spawn Coin Trails (3-6 coins in a row or arc)
        if (Math.random() < 0.85) {
            const coinLane = lanes[Math.floor(Math.random() * lanes.length)];
            const numCoins = 4;
            const startZ = segmentZ - (this.config.SEGMENT_LENGTH * 0.3);
            const isArc = Math.random() < 0.35;

            for (let i = 0; i < numCoins; i++) {
                const z = startZ + i * 2.8;
                let y = 1.0;
                if (isArc) {
                    y = 1.0 + Math.sin((i / (numCoins - 1)) * Math.PI) * 1.8;
                }
                this.createCoin(era.coin, coinLane, y, z);
            }
        }

        // 20% chance of spawning a Power-up pickup
        if (Math.random() < 0.20) {
            const powerupDef = this.powerupDefs[Math.floor(Math.random() * this.powerupDefs.length)];
            const powerupLane = lanes[Math.floor(Math.random() * lanes.length)];
            const powerupZ = segmentZ + (this.config.SEGMENT_LENGTH * 0.2);
            this.createPowerupPickup(powerupDef, powerupLane, 1.2, powerupZ);
        }
    }

    createObstacle(def, lane, z) {
        const group = new THREE.Group();
        const laneX = lane * this.config.LANE_WIDTH;

        if (def.type === 'jump') {
            const geo = new THREE.BoxGeometry(def.width || 2.2, def.height || 1.1, 0.6);
            const mat = new THREE.MeshStandardMaterial({ color: def.color, roughness: 0.8 });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.y = (def.height || 1.1) / 2;
            mesh.castShadow = true;
            group.add(mesh);

            const topGeo = new THREE.BoxGeometry((def.width || 2.2) + 0.1, 0.15, 0.7);
            const topMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.6 });
            const top = new THREE.Mesh(topGeo, topMat);
            top.position.y = def.height || 1.1;
            group.add(top);

            group.obstacleType = 'jump';
            group.hitHeight = def.height || 1.1;
        } else if (def.type === 'slide') {
            const beamHeight = 0.5;
            const clearance = def.clearanceHeight || 1.5;
            const geo = new THREE.BoxGeometry(2.4, beamHeight, 0.4);
            const mat = new THREE.MeshStandardMaterial({ color: def.color, roughness: 0.8 });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.y = clearance + beamHeight / 2;
            mesh.castShadow = true;
            group.add(mesh);

            const postGeo = new THREE.CylinderGeometry(0.1, 0.1, clearance + beamHeight, 6);
            const postMat = new THREE.MeshStandardMaterial({ color: 0x475569 });
            const leftPost = new THREE.Mesh(postGeo, postMat);
            leftPost.position.set(-1.15, (clearance + beamHeight) / 2, 0);
            group.add(leftPost);

            const rightPost = new THREE.Mesh(postGeo, postMat);
            rightPost.position.set(1.15, (clearance + beamHeight) / 2, 0);
            group.add(rightPost);

            group.obstacleType = 'slide';
            group.clearanceHeight = clearance;
        } else {
            const geo = new THREE.BoxGeometry(1.6, def.height || 2.0, 1.2);
            const mat = new THREE.MeshStandardMaterial({ color: def.color, roughness: 0.8 });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.y = (def.height || 2.0) / 2;
            mesh.castShadow = true;
            group.add(mesh);

            group.obstacleType = 'dodge';
            group.hitHeight = def.height || 2.0;
        }

        group.position.set(laneX, 0, z);
        group.lane = lane;
        group.hitRadius = 1.0;
        this.scene.add(group);
        this.activeObstacles.push(group);
    }

    createCoin(coinDef, lane, y, z) {
        const geo = new THREE.CylinderGeometry(0.4, 0.4, 0.08, 12);
        geo.rotateX(Math.PI / 2);
        const mat = new THREE.MeshStandardMaterial({
            color: coinDef.color,
            metalness: 0.85,
            roughness: 0.25,
            emissive: coinDef.color,
            emissiveIntensity: 0.25
        });
        const coin = new THREE.Mesh(geo, mat);
        coin.position.set(lane * this.config.LANE_WIDTH, y, z);
        coin.lane = lane;
        coin.value = 1;
        this.scene.add(coin);
        this.activeCoins.push(coin);
    }

    createPowerupPickup(def, lane, y, z) {
        const group = new THREE.Group();
        const geo = new THREE.OctahedronGeometry(0.55, 0);
        const mat = new THREE.MeshStandardMaterial({
            color: def.color,
            emissive: def.color,
            emissiveIntensity: 0.8,
            metalness: 0.6,
            roughness: 0.2
        });
        const crystal = new THREE.Mesh(geo, mat);
        group.add(crystal);

        const ringGeo = new THREE.TorusGeometry(0.7, 0.06, 6, 16);
        const ringMat = new THREE.MeshBasicMaterial({ color: def.color });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        group.add(ring);

        group.position.set(lane * this.config.LANE_WIDTH, y, z);
        group.powerupDef = def;
        this.scene.add(group);
        this.activePowerupPickups.push(group);
    }

    // ========================================================================
    // CONTROLS & INPUT SYSTEM (Touch Swipes + Tactile Buttons + Keyboard)
    // ========================================================================
    setupInputListeners() {
        window.addEventListener('keydown', (e) => {
            if (!this.isRunning || this.isPaused || this.isGameOver) return;

            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
                e.preventDefault();
                this.moveLane(-1);
            } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
                e.preventDefault();
                this.moveLane(1);
            } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
                e.preventDefault();
                this.jump();
            } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
                e.preventDefault();
                this.slide();
            } else if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
                e.preventDefault();
                this.togglePause();
            } else if (e.key === 'v' || e.key === 'V' || e.key === 'c' || e.key === 'C') {
                e.preventDefault();
                this.toggleCameraMode();
            }
        });

        const target = this.canvas;
        if (!target) return;

        target.addEventListener('touchstart', (e) => {
            if (!this.isRunning || this.isPaused) return;
            const t = e.touches[0];
            this.touchStartX = t.clientX;
            this.touchStartY = t.clientY;
            this.touchStartTime = Date.now();
        }, { passive: true });

        target.addEventListener('touchend', (e) => {
            if (!this.isRunning || this.isPaused) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - this.touchStartX;
            const dy = t.clientY - this.touchStartY;
            const dt = Date.now() - this.touchStartTime;

            if (dt < 450 && (Math.abs(dx) > 28 || Math.abs(dy) > 28)) {
                if (Math.abs(dx) > Math.abs(dy)) {
                    if (dx > 0) this.moveLane(1);
                    else this.moveLane(-1);
                } else {
                    if (dy < 0) this.jump();
                    else this.slide();
                }
            }
        }, { passive: true });
    }

    setupUIBindings() {
        const leftBtn = document.getElementById('runnerTouchLeft');
        const rightBtn = document.getElementById('runnerTouchRight');
        const jumpBtn = document.getElementById('runnerTouchJump');
        const slideBtn = document.getElementById('runnerTouchSlide');
        const pauseBtn = document.getElementById('runnerPauseBtn');
        const resumeBtn = document.getElementById('runnerResumeBtn');
        const restartBtn = document.getElementById('runnerRestartBtn');
        const exitBtn = document.getElementById('runnerExitBtn');
        const claimBtn = document.getElementById('runnerClaimCoinsBtn');
        const playAgainBtn = document.getElementById('runnerPlayAgainBtn');
        const soundBtn = document.getElementById('runnerSoundToggle');
        const camBtn = document.getElementById('runnerCamToggle');

        if (camBtn) camBtn.onclick = () => this.toggleCameraMode();

        const bindTouchAction = (el, action) => {
            if (!el) return;
            el.addEventListener('pointerdown', (e) => {
                e.preventDefault();
                action();
            });
            el.onclick = (e) => e.preventDefault();
        };

        bindTouchAction(leftBtn, () => this.moveLane(-1));
        bindTouchAction(rightBtn, () => this.moveLane(1));
        bindTouchAction(jumpBtn, () => this.jump());
        bindTouchAction(slideBtn, () => this.slide());

        if (pauseBtn) pauseBtn.onclick = () => this.togglePause();
        if (resumeBtn) resumeBtn.onclick = () => this.togglePause();
        if (restartBtn) restartBtn.onclick = () => this.start();
        if (exitBtn) exitBtn.onclick = () => this.exit();

        if (playAgainBtn) playAgainBtn.onclick = () => this.start();
        if (claimBtn) claimBtn.onclick = () => {
            this.claimEarnings();
            this.exit();
        };

        if (soundBtn) {
            soundBtn.onclick = () => {
                this.audio.muted = !this.audio.muted;
                soundBtn.innerHTML = this.audio.muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
                soundBtn.classList.toggle('muted', this.audio.muted);
            };
        }
    }

    moveLane(direction) {
        if (!this.isRunning || this.isPaused || this.isGameOver) return;
        const newLane = Math.max(-1, Math.min(1, this.currentLane + direction));
        if (newLane !== this.currentLane) {
            this.currentLane = newLane;
            this.targetLaneX = this.currentLane * this.config.LANE_WIDTH;
            this.audio.playTone(400, 'sine', 0.05, 0.15);
        }
    }

    jump() {
        if (!this.isRunning || this.isPaused || this.isGameOver || this.isJumping) return;
        this.isJumping = true;
        this.jumpVelocity = this.config.JUMP_VELOCITY;
        this.isSliding = false;
        this.slideTimer = 0;
        this.audio.playJump();
    }

    slide() {
        if (!this.isRunning || this.isPaused || this.isGameOver) return;
        this.isSliding = true;
        this.slideTimer = this.config.SLIDE_DURATION;
        if (this.isJumping) {
            this.jumpVelocity = -18.0;
        }
        this.audio.playSlide();
    }

    togglePause() {
        if (!this.isRunning || this.isGameOver) return;
        this.isPaused = !this.isPaused;
        const pauseModal = document.getElementById('runnerPauseModal');
        if (pauseModal) {
            pauseModal.classList.toggle('active', this.isPaused);
        }
        if (!this.isPaused) {
            this.clock.getDelta();
        }
    }

    // ========================================================================
    // START / RESTART / EXIT / LIFECYCLE
    // ========================================================================
    start() {
        this.init();
        if (!this.container) return;

        this.container.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Reset Game Values
        this.isRunning = true;
        this.isPaused = false;
        this.isGameOver = false;
        this.score = 0;
        this.distanceMeters = 0;
        this.coinsCollected = 0;
        this.coinsInCurrentRun = 0;
        this.currentSpeed = this.config.INITIAL_SPEED;
        this.currentEraIndex = 0;
        this.multiplier = 1;

        this.currentLane = 0;
        this.targetLaneX = 0;
        this.playerX = 0;
        this.playerY = 0;
        this.playerZ = 0;
        this.isJumping = false;
        this.jumpVelocity = 0;
        this.isSliding = false;
        this.slideTimer = 0;
        this.runGaitTime = 0;
        this.activePowerups = {};
        this.spawnedMilestones = new Set();

        // Clear active items
        this.activeObstacles.forEach(o => this.scene.remove(o));
        this.activeObstacles = [];
        this.activeCoins.forEach(c => this.scene.remove(c));
        this.activeCoins = [];
        this.activePowerupPickups.forEach(p => this.scene.remove(p));
        this.activePowerupPickups = [];

        // Clear roadside milestone sign boards
        this.roadsideSignboards.forEach(sb => this.scene.remove(sb));
        this.roadsideSignboards = [];

        this.currentHorizonImageIndex = 0;
        // Reposition road segments and reset alternating billboard textures
        this.roadSegments.forEach((seg, i) => {
            seg.position.z = -i * this.config.SEGMENT_LENGTH;
            seg.segmentIndex = i;
            const tex = this.getRealImageTexture(this.eras[0], i % 3);
            if (seg.leftBackdrop) seg.leftBackdrop.material.map = tex;
            if (seg.rightBackdrop) seg.rightBackdrop.material.map = tex;
        });

        // Hide modals
        const gameOverModal = document.getElementById('runnerGameOverModal');
        if (gameOverModal) gameOverModal.classList.remove('active');
        const pauseModal = document.getElementById('runnerPauseModal');
        if (pauseModal) pauseModal.classList.remove('active');

        // Apply starting era costume
        this.applyEraCostume(this.eras[0]);

        // Spawn Initial Roadside Milestone Board for Indus Valley at start
        this.createRoadsideSignboard(this.eras[0], -18);
        this.spawnedMilestones.add(0);

        this.updateHUD();
        this.audio.init();

        this.clock.start();
        if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
        this.loop();
    }

    exit() {
        this.isRunning = false;
        this.isPaused = false;
        if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
        if (this.container) this.container.classList.remove('active');
        document.body.style.overflow = '';
    }

    claimEarnings() {
        if (this.coinsInCurrentRun > 0 && window.progressManager) {
            window.progressManager.addCoins(this.coinsInCurrentRun, 'From 3D Historical Temple Run');
            const xpGained = Math.floor(this.score / 25);
            if (xpGained > 0 && window.progressManager.addXP) {
                window.progressManager.addXP(xpGained, 'Time Odyssey Explorer');
            }
        }
    }

    // ========================================================================
    // MAIN GAME LOOP & PHYSICS UPDATE
    // ========================================================================
    loop() {
        if (!this.isRunning) return;

        this.animFrameId = requestAnimationFrame(() => this.loop());

        if (this.isPaused) {
            this.renderer.render(this.scene, this.camera);
            return;
        }

        const delta = Math.min(this.clock.getDelta(), 0.1);
        this.updateGame(delta);
        this.renderer.render(this.scene, this.camera);
    }

    updateGame(delta) {
        // Speed & Distance progression
        const speed = this.activePowerups.boost ? this.config.MAX_SPEED * 1.3 : this.currentSpeed;
        const forwardMove = speed * delta;
        this.distanceMeters += forwardMove * this.config.METER_SCALE * 0.1;
        this.score += Math.floor(forwardMove * (this.activePowerups.multiplier ? 2 : 1) * this.multiplier);

        // Periodic footstep audio
        this.runGaitTime += delta * (speed / 12.0);
        if (Math.sin(this.runGaitTime * Math.PI * 4) > 0.95 && !this.isJumping) {
            this.audio.playFootstep();
        }

        // Road segment recycling with dynamic alternating roadside images
        this.roadSegments.forEach(seg => {
            seg.position.z += forwardMove;
            if (seg.position.z > this.config.SEGMENT_LENGTH) {
                let minZ = 0;
                this.roadSegments.forEach(s => {
                    if (s.position.z < minZ) minZ = s.position.z;
                });
                seg.position.z = minZ - this.config.SEGMENT_LENGTH;

                // Cycle roadside billboard image among the 3 distinct era photos
                const curEra = this.eras[this.currentEraIndex];
                seg.segmentIndex = ((seg.segmentIndex !== undefined ? seg.segmentIndex : 0) + 1) % 3;
                const nextTex = this.getRealImageTexture(curEra, seg.segmentIndex);
                if (seg.leftBackdrop) seg.leftBackdrop.material.map = nextTex;
                if (seg.rightBackdrop) seg.rightBackdrop.material.map = nextTex;

                this.spawnTrackElementsForSegment(seg.position.z);
            }
        });

        // Cycle horizon vista across the 3 distinct images every 100 meters
        const curEra = this.eras[this.currentEraIndex];
        const metersInEra = this.distanceMeters % this.config.METERS_PER_ERA;
        const horizonImgIdx = Math.min(2, Math.floor(metersInEra / 100));
        if (horizonImgIdx !== this.currentHorizonImageIndex) {
            this.currentHorizonImageIndex = horizonImgIdx;
            if (this.horizonMesh) {
                this.horizonMesh.material.map = this.getRealImageTexture(curEra, this.currentHorizonImageIndex);
                this.horizonMesh.material.needsUpdate = true;
            }
        }

        // Player lateral movement (Smooth lerp)
        this.playerX += (this.targetLaneX - this.playerX) * (14.0 * delta);

        // Jump physics
        if (this.isJumping) {
            this.playerY += this.jumpVelocity * delta;
            this.jumpVelocity += this.config.GRAVITY * delta;
            if (this.playerY <= 0) {
                this.playerY = 0;
                this.isJumping = false;
                this.jumpVelocity = 0;
            }
        }

        // Slide timer
        if (this.isSliding) {
            this.slideTimer -= delta;
            if (this.slideTimer <= 0) {
                this.isSliding = false;
            }
        }

        // Apply Player Position & Kinematics
        this.playerGroup.position.set(this.playerX, this.playerY, this.playerZ);
        this.animateCharacterRig(delta, speed);

        // Update Dynamic Follow Camera (Adaptive to mode)
        let camTargetX = this.playerX * 0.45;
        let camTargetY = 3.9 + (this.playerY * 0.35) - (this.isSliding ? 0.6 : 0);
        let camTargetZ = 7.6;
        let lookAtX = this.playerX * 0.25;
        let lookAtY = 1.8 + this.playerY * 0.2;
        let lookAtZ = -14;

        if (this.cameraMode === 'front_hero') {
            // Front Hero View: Elevated dynamic front perspective showcasing front face, athletic body, and running gait
            camTargetX = this.playerX * 0.38 + 1.15;
            camTargetY = 3.8 + (this.playerY * 0.3) - (this.isSliding ? 0.5 : 0);
            camTargetZ = 7.2;
            lookAtX = this.playerX * 0.25;
            lookAtY = 1.7 + this.playerY * 0.15;
            lookAtZ = -12;
        } else if (this.cameraMode === 'front_angle') {
            // Front Angle View: Dynamic 3/4 cinematic angle
            camTargetX = this.playerX * 0.3 + 2.6;
            camTargetY = 4.2 + (this.playerY * 0.3) - (this.isSliding ? 0.5 : 0);
            camTargetZ = 6.4;
            lookAtX = this.playerX * 0.35;
            lookAtY = 1.7 + this.playerY * 0.15;
            lookAtZ = -10;
        }

        this.camera.position.x += (camTargetX - this.camera.position.x) * (8.0 * delta);
        this.camera.position.y += (camTargetY - this.camera.position.y) * (10.0 * delta);
        this.camera.position.z += (camTargetZ - this.camera.position.z) * (8.0 * delta);
        this.camera.lookAt(lookAtX, lookAtY, lookAtZ);

        // Update Player Light
        this.playerLight.position.set(this.playerX, this.playerY + 2.5, 2);

        // Power-ups countdown
        for (const [key, time] of Object.entries(this.activePowerups)) {
            if (time > 0) {
                this.activePowerups[key] = time - delta;
                if (this.activePowerups[key] <= 0) {
                    delete this.activePowerups[key];
                }
            }
        }

        // Update Shield Visual
        if (this.activePowerups.shield) {
            this.shieldMesh.material.opacity = 0.55 + Math.sin(Date.now() * 0.008) * 0.2;
            this.shieldMesh.rotation.y += delta * 2.0;
        } else {
            this.shieldMesh.material.opacity = 0;
        }

        // ====================================================================
        // EXACT 300-METER ERA PROGRESSION & ROADSIDE SIGNBOARDS
        // ====================================================================
        const targetEraIdx = Math.min(
            Math.floor(this.distanceMeters / this.config.METERS_PER_ERA),
            this.eras.length - 1
        );

        if (targetEraIdx > this.currentEraIndex) {
            this.currentEraIndex = targetEraIdx;
            this.currentSpeed = Math.min(
                this.config.MAX_SPEED,
                this.config.INITIAL_SPEED + this.currentEraIndex * this.config.SPEED_INCREMENT_PER_ERA
            );
            this.applyEraCostume(this.eras[this.currentEraIndex]);
        }

        // Check & Spawn Upcoming Roadside Milestone Sign Board (40 meters ahead of boundary)
        const nextMilestoneIdx = this.currentEraIndex + 1;
        if (nextMilestoneIdx < this.eras.length && !this.spawnedMilestones.has(nextMilestoneIdx)) {
            const nextMilestoneDist = nextMilestoneIdx * this.config.METERS_PER_ERA;
            if (this.distanceMeters >= nextMilestoneDist - 45) {
                this.spawnedMilestones.add(nextMilestoneIdx);
                // Spawn ahead on the roadside shoulder at z = -75
                this.createRoadsideSignboard(this.eras[nextMilestoneIdx], -75);
            }
        }

        // Move & update Roadside Milestone Sign Boards (Zero hindrance, non-colliding)
        for (let i = this.roadsideSignboards.length - 1; i >= 0; i--) {
            const sb = this.roadsideSignboards[i];
            sb.position.z += forwardMove;
            if (sb.position.z > 16) {
                this.scene.remove(sb);
                this.roadsideSignboards.splice(i, 1);
            }
        }

        // Update & check Obstacles
        this.updateObstacles(forwardMove, delta);

        // Update & check Coins
        this.updateCoins(forwardMove, delta);

        // Update & check Power-up Pickups
        this.updatePowerupPickups(forwardMove, delta);

        // Update Floating Particles
        this.updateParticles(delta);

        // Update HUD display
        this.updateHUD();
    }

    animateCharacterRig(delta, speed) {
        const gait = this.runGaitTime * Math.PI * 2;
        const lean = (this.targetLaneX - this.playerX) * 0.18;
        this.playerGroup.rotation.z = -lean;

        // Presentation & Orientation by Camera Mode:
        // In classic Temple Run chase view: runner faces away from screen down the road (facing -Z),
        // displaying his athletic muscular back, kashta pleats, and fluttering sash.
        if (this.cameraMode === 'classic_chase') {
            this.playerGroup.rotation.y = Math.PI - lean * 0.45;
            this.hips.rotation.y = Math.sin(gait) * 0.1;
            this.headGroup.rotation.y = -Math.sin(gait) * 0.05;
        } else if (this.cameraMode === 'front_hero') {
            this.playerGroup.rotation.y = 0.16 + lean * 0.45;
            this.hips.rotation.y = Math.sin(gait) * 0.1;
            this.headGroup.rotation.y = -Math.sin(gait) * 0.08;
        } else if (this.cameraMode === 'front_angle') {
            this.playerGroup.rotation.y = 0.35 + lean * 0.45;
            this.hips.rotation.y = Math.sin(gait) * 0.1;
            this.headGroup.rotation.y = -Math.sin(gait) * 0.08;
        } else {
            this.playerGroup.rotation.y = Math.PI - lean * 0.45;
            this.hips.rotation.y = Math.sin(gait) * 0.1;
            this.headGroup.rotation.y = -Math.sin(gait) * 0.05;
        }

        // Dynamic Fluttering Angavastram Sash in the relative headwind:
        if (this.rearSashGroup) {
            this.rearSashGroup.rotation.x = -0.32 - Math.sin(gait * 2) * 0.16;
            this.rearSashGroup.rotation.z = Math.sin(gait) * 0.14;
        }

        if (this.isSliding) {
            this.hips.position.y = 0.45;
            this.hips.rotation.x = -Math.PI / 3;
            this.leftLeg.rotation.x = -Math.PI / 4;
            this.rightLeg.rotation.x = -Math.PI / 3;
            this.leftArm.rotation.x = Math.PI / 3;
            this.rightArm.rotation.x = Math.PI / 3;
            if (this.rearSashGroup) this.rearSashGroup.rotation.x = -0.15;
        } else if (this.isJumping) {
            this.hips.position.y = 1.05;
            this.hips.rotation.x = 0;
            this.leftLeg.rotation.x = -0.6;
            this.rightLeg.rotation.x = 0.4;
            this.leftShin.rotation.x = 0.8;
            this.rightShin.rotation.x = 0.6;
            this.leftArm.rotation.x = -1.2;
            this.rightArm.rotation.x = -1.2;
            if (this.rearSashGroup) this.rearSashGroup.rotation.x = -0.65;
        } else {
            this.hips.position.y = 1.05 + Math.abs(Math.sin(gait)) * 0.13;
            this.hips.rotation.x = 0.12;

            this.leftLeg.rotation.x = Math.sin(gait) * 0.88;
            this.rightLeg.rotation.x = -Math.sin(gait) * 0.88;
            this.leftShin.rotation.x = Math.max(0, -Math.sin(gait) * 1.15);
            this.rightShin.rotation.x = Math.max(0, Math.sin(gait) * 1.15);

            this.leftArm.rotation.x = -Math.sin(gait) * 0.95;
            this.rightArm.rotation.x = Math.sin(gait) * 0.95;
            this.leftForearm.rotation.x = -0.55 + Math.sin(gait) * 0.32;
            this.rightForearm.rotation.x = -0.55 - Math.sin(gait) * 0.32;
        }
    }

    updateObstacles(forwardMove, delta) {
        for (let i = this.activeObstacles.length - 1; i >= 0; i--) {
            const obs = this.activeObstacles[i];
            obs.position.z += forwardMove;

            const dz = Math.abs(obs.position.z - this.playerZ);
            const dx = Math.abs(obs.position.x - this.playerX);

            if (dz < 1.0 && dx < 0.95) {
                let collision = false;

                if (obs.obstacleType === 'jump') {
                    if (this.playerY < obs.hitHeight) {
                        collision = true;
                    }
                } else if (obs.obstacleType === 'slide') {
                    if (!this.isSliding || this.playerY > 0.4) {
                        collision = true;
                    }
                } else {
                    collision = true;
                }

                if (collision) {
                    if (this.activePowerups.boost) {
                        this.shatterObstacle(obs);
                        this.scene.remove(obs);
                        this.activeObstacles.splice(i, 1);
                        continue;
                    } else if (this.activePowerups.shield) {
                        delete this.activePowerups.shield;
                        this.audio.playPowerup();
                        this.shatterObstacle(obs);
                        this.scene.remove(obs);
                        this.activeObstacles.splice(i, 1);
                        continue;
                    } else {
                        this.triggerGameOver();
                        return;
                    }
                }
            }

            if (obs.position.z > 14) {
                this.scene.remove(obs);
                this.activeObstacles.splice(i, 1);
            }
        }
    }

    shatterObstacle(obs) {
        this.audio.playCrash();
        for (let i = 0; i < 16; i++) {
            const geo = new THREE.BoxGeometry(0.25, 0.25, 0.25);
            const mat = new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.9 });
            const p = new THREE.Mesh(geo, mat);
            p.position.copy(obs.position);
            p.vel = new THREE.Vector3(
                (Math.random() - 0.5) * 10,
                Math.random() * 8 + 3,
                (Math.random() - 0.5) * 10
            );
            p.life = 0.7;
            this.scene.add(p);
            this.particlePool.push(p);
        }
    }

    updateCoins(forwardMove, delta) {
        for (let i = this.activeCoins.length - 1; i >= 0; i--) {
            const coin = this.activeCoins[i];
            coin.position.z += forwardMove;
            coin.rotation.z += delta * 4.5;

            if (this.activePowerups.magnet) {
                const distToPlayer = coin.position.distanceTo(this.playerGroup.position);
                if (distToPlayer < this.config.MAGNET_RADIUS) {
                    coin.position.lerp(
                        new THREE.Vector3(this.playerX, this.playerY + 1.0, this.playerZ),
                        delta * 9.0
                    );
                }
            }

            const dist = coin.position.distanceTo(
                new THREE.Vector3(this.playerX, this.playerY + 1.0, this.playerZ)
            );
            if (dist < 1.4) {
                this.coinsCollected++;
                this.coinsInCurrentRun++;
                this.score += 20 * (this.activePowerups.multiplier ? 2 : 1) * this.multiplier;
                this.audio.playCoin();
                this.spawnCoinSparkles(coin.position);

                this.scene.remove(coin);
                this.activeCoins.splice(i, 1);
                continue;
            }

            if (coin.position.z > 14) {
                this.scene.remove(coin);
                this.activeCoins.splice(i, 1);
            }
        }
    }

    spawnCoinSparkles(pos) {
        for (let i = 0; i < 6; i++) {
            const geo = new THREE.SphereGeometry(0.08, 4, 4);
            const mat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
            const p = new THREE.Mesh(geo, mat);
            p.position.copy(pos);
            p.vel = new THREE.Vector3(
                (Math.random() - 0.5) * 4,
                Math.random() * 4 + 1,
                (Math.random() - 0.5) * 4
            );
            p.life = 0.4;
            this.scene.add(p);
            this.particlePool.push(p);
        }
    }

    updatePowerupPickups(forwardMove, delta) {
        for (let i = this.activePowerupPickups.length - 1; i >= 0; i--) {
            const p = this.activePowerupPickups[i];
            p.position.z += forwardMove;
            p.rotation.y += delta * 3.0;

            const dist = p.position.distanceTo(
                new THREE.Vector3(this.playerX, this.playerY + 1.0, this.playerZ)
            );
            if (dist < 1.5) {
                const def = p.powerupDef;
                this.activePowerups[def.id] = def.duration;
                this.audio.playPowerup();
                this.showPowerupBanner(def);

                this.scene.remove(p);
                this.activePowerupPickups.splice(i, 1);
                continue;
            }

            if (p.position.z > 14) {
                this.scene.remove(p);
                this.activePowerupPickups.splice(i, 1);
            }
        }
    }

    showPowerupBanner(def) {
        const hudPowerup = document.getElementById('runnerPowerupToast');
        if (hudPowerup) {
            hudPowerup.innerHTML = `${def.icon} <strong>${this.lang === 'hi' ? def.nameHi : def.nameEn}</strong> ACTIVE!`;
            hudPowerup.classList.add('active');
            clearTimeout(this.powerupToastTimer);
            this.powerupToastTimer = setTimeout(() => {
                hudPowerup.classList.remove('active');
            }, 2500);
        }
    }

    updateParticles(delta) {
        for (let i = this.particlePool.length - 1; i >= 0; i--) {
            const p = this.particlePool[i];
            p.position.addScaledVector(p.vel, delta);
            p.life -= delta;
            if (p.life <= 0) {
                this.scene.remove(p);
                this.particlePool.splice(i, 1);
            }
        }
    }

    // ========================================================================
    // HUD & GAME OVER SYSTEM
    // ========================================================================
    updateHUD() {
        const era = this.eras[this.currentEraIndex];
        const isHi = this.lang === 'hi';

        const eraBadge = document.getElementById('runnerHUDEra');
        if (eraBadge) {
            eraBadge.textContent = isHi ? era.nameHi : era.nameEn;
        }

        const scoreEl = document.getElementById('runnerHUDScore');
        if (scoreEl) scoreEl.textContent = this.score.toLocaleString();

        const distanceEl = document.getElementById('runnerHUDDistance');
        if (distanceEl) distanceEl.textContent = `${Math.floor(this.distanceMeters)}m`;

        const coinsEl = document.getElementById('runnerHUDCoins');
        if (coinsEl) coinsEl.textContent = this.coinsCollected;

        // Era progress fill (towards next 300m milestone)
        const nextDist = (this.currentEraIndex + 1) * this.config.METERS_PER_ERA;
        const currentDist = this.currentEraIndex * this.config.METERS_PER_ERA;
        const progressPct = Math.min(100, Math.max(0, ((this.distanceMeters - currentDist) / (nextDist - currentDist)) * 100));
        const eraBar = document.getElementById('runnerHUDEraProgress');
        if (eraBar) eraBar.style.width = `${progressPct}%`;

        // Active Powerups HUD Icons
        const powerupsContainer = document.getElementById('runnerHUDActivePowerups');
        if (powerupsContainer) {
            let html = '';
            for (const [key, time] of Object.entries(this.activePowerups)) {
                if (time > 0) {
                    const def = this.powerupDefs.find(p => p.id === key);
                    if (def) {
                        html += `<div class="powerup-active-chip" style="border-color:${def.color}">
                            <span>${def.icon}</span>
                            <small>${Math.ceil(time)}s</small>
                        </div>`;
                    }
                }
            }
            powerupsContainer.innerHTML = html;
        }
    }

    triggerGameOver() {
        this.isRunning = false;
        this.isGameOver = true;
        this.audio.playCrash();

        const isNewHigh = this.score > this.highScore;
        if (isNewHigh) {
            this.highScore = this.score;
            localStorage.setItem('hq_runner_highscore', this.highScore.toString());
        }

        const gameOverModal = document.getElementById('runnerGameOverModal');
        if (gameOverModal) {
            const finalScoreEl = document.getElementById('runnerFinalScore');
            const finalDistEl = document.getElementById('runnerFinalDistance');
            const finalCoinsEl = document.getElementById('runnerFinalCoins');
            const finalEraEl = document.getElementById('runnerFinalEra');
            const highScoreEl = document.getElementById('runnerFinalHighScore');
            const highBadge = document.getElementById('runnerNewHighBadge');

            if (finalScoreEl) finalScoreEl.textContent = this.score.toLocaleString();
            if (finalDistEl) finalDistEl.textContent = `${Math.floor(this.distanceMeters)} m`;
            if (finalCoinsEl) finalCoinsEl.textContent = `+${this.coinsInCurrentRun}`;
            if (finalEraEl) finalEraEl.textContent = this.eras[this.currentEraIndex].nameEn;
            if (highScoreEl) highScoreEl.textContent = this.highScore.toLocaleString();
            if (highBadge) highBadge.style.display = isNewHigh ? 'inline-block' : 'none';

            gameOverModal.classList.add('active');
        }
    }
}

// Global Singleton
window.bharatRunnerGame = new BharatRunnerGame();
