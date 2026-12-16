/**
 * ============================================================================
 * CHRONICLES OF BHARAT: MULTI-ERA 3D EXPLORER & BILINGUAL GUIDER ENGINE
 * Interactive Three.js Worlds with Controllable Character & "Margdarshak" Audio Guide
 * ============================================================================
 */

class ChroniclesEra3DEngine {
    constructor() {
        this.isActive = false;
        this.currentEraId = null;
        this.lang = 'en'; // 'en' | 'hi'

        // Three.js Core
        this.container = null;
        this.canvas = null;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.controls = null;
        this.clock = new THREE.Clock();
        this.animationId = null;

        // Player Avatar & Physics
        this.player = null;
        this.playerLimbMeshes = {};
        this.playerSpeed = 12.0;
        this.walkCycle = 0;
        this.keys = { forward: false, backward: false, left: false, right: false, jump: false };

        // Hotspots & Guided Exploration
        this.visualHotspots = []; // { id, group, position }
        this.currentActiveVisual = null;
        this.proximityThreshold = 13.0;
        this.animatedMeshes = [];

        // Solid Colliders & Physical Obstacles
        this.colliders = [];
        this.playerRadius = 0.75;

        // Web Speech Audio Narration (TTS)
        this.synth = window.speechSynthesis || null;
        this.currentUtterance = null;
        this.isSpeaking = false;
        this.activeNarrationText = '';

        // Bound Event Handlers
        this._onKeyDown = this.onKeyDown.bind(this);
        this._onKeyUp = this.onKeyUp.bind(this);
        this._onResize = this.onResize.bind(this);
    }

    /* ------------------------------------------------------------------------
       1. INITIALIZATION & LIFECYCLE
       ------------------------------------------------------------------------ */
    init() {
        this.container = document.getElementById('chroniclesEraViewerModal');
        this.canvas = document.getElementById('chroniclesEraCanvas');
        if (!this.container || !this.canvas) return;

        // Load saved language preference
        try {
            const savedLang = localStorage.getItem('chronicles_lang_pref');
            if (savedLang === 'hi' || savedLang === 'en') {
                this.lang = savedLang;
            }
        } catch (e) { }

        this.bindUI();
    }

    launchEra(eraId, preferredLang = null) {
        if (!this.container || !this.canvas) this.init();
        if (preferredLang) this.lang = preferredLang;

        this.currentEraId = eraId;
        this.container.classList.add('active');
        this.isActive = true;

        this.colliders = [];
        this.initThree();
        this.buildAtmosphericSky(eraId);
        this.buildPlaza(eraId);
        this.buildWorldForEra(eraId);
        this.createPlayerAvatar();
        this.initControls();
        this.bindEvents();
        this.onResize();
        this.updateHUDMeta();
        this.updateLanguageUI();

        // Sync dropdown selector
        const eraSelect = document.getElementById('chroniclesEraQuickSelect');
        if (eraSelect) {
            eraSelect.value = eraId;
        }

        // Show non-intrusive welcoming hint
        const persona = (typeof ChroniclesGuiderData !== 'undefined' && ChroniclesGuiderData.persona) 
            ? ChroniclesGuiderData.persona[this.lang] 
            : { name: "Acharya Margdarshak", intro: "Welcome! Explore the monuments and press [E] to learn their history." };
        
        this.showGuiderToast(persona.name, persona.intro);

        this.clock.start();
        this.animate();
    }

    exit() {
        this.isActive = false;
        this.stopSpeech();
        this.colliders = [];
        if (this.animationId) cancelAnimationFrame(this.animationId);
        this.unbindEvents();

        if (this.controls) {
            this.controls.dispose();
            this.controls = null;
        }

        if (this.container) this.container.classList.remove('active');
        this.hideGuiderCard();

        // Clear scene elements cleanly (do NOT forceContextLoss on WebGL context)
        if (this.scene) {
            while (this.scene.children.length > 0) {
                const obj = this.scene.children[0];
                this.scene.remove(obj);
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) {
                    if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
                    else obj.material.dispose();
                }
            }
        }
    }

    /* ------------------------------------------------------------------------
       2. THREE.JS ENVIRONMENT SETUP
       ------------------------------------------------------------------------ */
    initThree() {
        if (this.animationId) cancelAnimationFrame(this.animationId);

        const width = this.canvas.clientWidth || window.innerWidth;
        const height = this.canvas.clientHeight || window.innerHeight;

        // Clean previous scene if exists
        if (this.scene) {
            while (this.scene.children.length > 0) {
                const obj = this.scene.children[0];
                this.scene.remove(obj);
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) {
                    if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
                    else obj.material.dispose();
                }
            }
        }

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0e1726);

        // Perspective Camera
        this.camera = new THREE.PerspectiveCamera(50, width / height, 0.2, 800);
        this.camera.position.set(0, 3.8, 25.0);

        // Re-use or instantiate WebGLRenderer
        if (!this.renderer) {
            this.renderer = new THREE.WebGLRenderer({
                canvas: this.canvas,
                antialias: true,
                alpha: false,
                powerPreference: 'high-performance'
            });
        }

        this.renderer.setSize(width, height, false);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 0.95;
        if (THREE.sRGBEncoding) {
            this.renderer.outputEncoding = THREE.sRGBEncoding;
        }

        // Balanced Cinematic Lighting (prevents specular washout)
        const hemiLight = new THREE.HemisphereLight(0x7ea0ba, 0x221a14, 0.4);
        this.scene.add(hemiLight);

        const sunLight = new THREE.DirectionalLight(0xfff3db, 0.82);
        sunLight.position.set(35, 50, 25);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 1024;
        sunLight.shadow.mapSize.height = 1024;
        sunLight.shadow.camera.near = 1;
        sunLight.shadow.camera.far = 180;
        sunLight.shadow.camera.left = -50;
        sunLight.shadow.camera.right = 50;
        sunLight.shadow.camera.top = 50;
        sunLight.shadow.camera.bottom = -50;
        sunLight.shadow.bias = -0.0004;
        this.scene.add(sunLight);

        // Soft ambient fill light
        const ambLight = new THREE.AmbientLight(0x283442, 0.35);
        this.scene.add(ambLight);

        this.visualHotspots = [];
        this.animatedMeshes = [];
    }

    createPavingTexture() {
        const pCanvas = document.createElement('canvas');
        pCanvas.width = 256;
        pCanvas.height = 256;
        const pCtx = pCanvas.getContext('2d');
        pCtx.fillStyle = '#261f18';
        pCtx.fillRect(0, 0, 256, 256);

        const tileSize = 32;
        pCtx.strokeStyle = '#140f0b';
        pCtx.lineWidth = 2;
        for (let x = 0; x < 256; x += tileSize) {
            for (let y = 0; y < 256; y += tileSize) {
                const shade = 38 + Math.floor(Math.random() * 16);
                pCtx.fillStyle = `rgb(${shade + 6}, ${shade}, ${shade - 8})`;
                pCtx.fillRect(x + 1, y + 1, tileSize - 2, tileSize - 2);
            }
        }
        const tex = new THREE.CanvasTexture(pCanvas);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        return tex;
    }

    initControls() {
        if (typeof THREE.OrbitControls !== 'undefined') {
            if (this.controls) this.controls.dispose();
            this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
            this.controls.enableDamping = true;
            this.controls.dampingFactor = 0.05;
            this.controls.screenSpacePanning = false;
            this.controls.minDistance = 3.0;
            this.controls.maxDistance = 55.0;
            this.controls.maxPolarAngle = Math.PI / 2 - 0.06; // Do not go under ground
            this.controls.minPolarAngle = 0.08;
            this.controls.target.set(0, 2.2, 16.0); // Focus on player avatar
            this.camera.position.set(0, 3.8, 25.0);
            this.controls.update();
        }
    }

    /* ------------------------------------------------------------------------
       3. SKY DOME & ATMOSPHERIC ENVIRONMENT
       ------------------------------------------------------------------------ */
    buildAtmosphericSky(eraId) {
        // Era Sky Gradient Palettes
        const skyThemes = {
            maurya: { top: '#0e182e', horizon: '#9c5a24', ground: '#241a13' },
            gupta: { top: '#08142b', horizon: '#1f3e68', ground: '#141d26' },
            delhi_sultanate: { top: '#1c1529', horizon: '#8f462a', ground: '#291b15' },
            mughal: { top: '#152438', horizon: '#946654', ground: '#261e18' },
            vijayanagara: { top: '#142033', horizon: '#a36d2c', ground: '#2b1f14' },
            maratha: { top: '#121a2c', horizon: '#8c3d1c', ground: '#241810' },
            foreign_companies: { top: '#0e1b29', horizon: '#3a667d', ground: '#152129' },
            revolt_1857: { top: '#1d1413', horizon: '#753528', ground: '#211512' },
            gandhi: { top: '#16222e', horizon: '#577063', ground: '#1f2621' }
        };

        const theme = skyThemes[eraId] || skyThemes.maurya;

        // Create procedural gradient canvas texture
        const skyCanvas = document.createElement('canvas');
        skyCanvas.width = 16;
        skyCanvas.height = 256;
        const ctx = skyCanvas.getContext('2d');
        const grad = ctx.createLinearGradient(0, 0, 0, 256);
        grad.addColorStop(0.0, theme.top);
        grad.addColorStop(0.55, theme.horizon);
        grad.addColorStop(1.0, theme.ground);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 256);

        const skyTex = new THREE.CanvasTexture(skyCanvas);
        const skyGeo = new THREE.SphereGeometry(260, 32, 24);
        const skyMat = new THREE.MeshBasicMaterial({
            map: skyTex,
            side: THREE.BackSide,
            depthWrite: false
        });
        const skyDome = new THREE.Mesh(skyGeo, skyMat);
        this.scene.add(skyDome);

        // Soft fog blending horizon
        this.scene.fog = new THREE.FogExp2(new THREE.Color(theme.horizon), 0.0075);
    }

    buildPlaza(eraId) {
        // Outer Natural Terrain (Warm dark earth, non-reflective)
        const groundGeo = new THREE.PlaneGeometry(360, 360, 16, 16);
        const groundMat = new THREE.MeshStandardMaterial({
            color: 0x1c1712,
            roughness: 0.95,
            metalness: 0.02
        });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        const pavingTex = this.createPavingTexture();
        pavingTex.repeat.set(12, 12);

        // Central Stone Courtyard (Cobblestones / Ornate Flagstones)
        const plazaGeo = new THREE.CylinderGeometry(52, 53, 0.3, 40);
        const plazaMat = new THREE.MeshStandardMaterial({
            color: 0x3d3328,
            map: pavingTex,
            roughness: 0.85,
            metalness: 0.05
        });
        const plaza = new THREE.Mesh(plazaGeo, plazaMat);
        plaza.position.y = 0.15;
        plaza.receiveShadow = true;
        this.scene.add(plaza);

        // Outer Decorative Border Ring
        const ringGeo = new THREE.RingGeometry(51.5, 53.5, 48);
        const ringMat = new THREE.MeshStandardMaterial({
            color: 0x5a4a35,
            roughness: 0.7,
            side: THREE.DoubleSide
        });
        const borderRing = new THREE.Mesh(ringGeo, ringMat);
        borderRing.rotation.x = -Math.PI / 2;
        borderRing.position.y = 0.31;
        this.scene.add(borderRing);

        // Processional Axial Pathways (North, South, East, West)
        const pathMat = new THREE.MeshStandardMaterial({
            color: 0x473c2e,
            roughness: 0.8
        });
        const pathZ = new THREE.Mesh(new THREE.BoxGeometry(7, 0.05, 96), pathMat);
        pathZ.position.set(0, 0.32, -4);
        pathZ.receiveShadow = true;
        this.scene.add(pathZ);

        const pathX = new THREE.Mesh(new THREE.BoxGeometry(96, 0.05, 7), pathMat);
        pathX.position.set(0, 0.32, -8);
        pathX.receiveShadow = true;
        this.scene.add(pathX);

        // Surrounding Heritage Torches / Lanterns
        const torchMat = new THREE.MeshStandardMaterial({ color: 0x221a14, roughness: 0.7 });
        const flameMat = new THREE.MeshBasicMaterial({ color: 0xf5a623 });

        const lampAngles = [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI, (5 * Math.PI) / 4, (3 * Math.PI) / 2, (7 * Math.PI) / 4];
        lampAngles.forEach(ang => {
            const lx = Math.cos(ang) * 49;
            const lz = Math.sin(ang) * 49;

            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 3.2, 8), torchMat);
            post.position.set(lx, 1.6, lz);
            post.castShadow = true;

            const flame = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), flameMat);
            flame.position.set(lx, 3.4, lz);

            this.scene.add(post, flame);
        });

        // Atmosphere Dust/Firefly particles
        this.buildAtmosphereParticles();
    }

    buildAtmosphereParticles() {
        const particleCount = 140;
        const geo = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 110;
            positions[i + 1] = Math.random() * 20 + 0.8;
            positions[i + 2] = (Math.random() - 0.5) * 110;
        }

        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const mat = new THREE.PointsMaterial({
            color: 0xf5c342,
            size: 0.3,
            transparent: true,
            opacity: 0.55
        });

        const particles = new THREE.Points(geo, mat);
        this.scene.add(particles);

        this.animatedMeshes.push({
            update: (time) => {
                const pos = geo.attributes.position.array;
                for (let i = 1; i < particleCount * 3; i += 3) {
                    pos[i] += Math.sin(time + pos[i - 1]) * 0.02;
                }
                geo.attributes.position.needsUpdate = true;
            }
        });
    }

    addVisualMarker(visualId, position) {
        const markerGroup = new THREE.Group();
        markerGroup.position.copy(position);

        // Floating Diamond Gem
        const gemGeo = new THREE.OctahedronGeometry(0.7, 0);
        const gemMat = new THREE.MeshStandardMaterial({
            color: 0xf5c342,
            emissive: 0xd4af37,
            emissiveIntensity: 0.65,
            roughness: 0.25,
            metalness: 0.7
        });
        const gem = new THREE.Mesh(gemGeo, gemMat);
        gem.position.y = 2.6;
        markerGroup.add(gem);

        // Ground Pulse Ring
        const ringGeo = new THREE.RingGeometry(1.4, 1.7, 24);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0xf5c342,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.65
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.35;
        markerGroup.add(ring);

        this.scene.add(markerGroup);

        this.animatedMeshes.push({
            update: (time) => {
                gem.rotation.y = time * 2;
                gem.position.y = 2.6 + Math.sin(time * 3) * 0.25;
                const scale = 1.0 + Math.sin(time * 2.5) * 0.18;
                ring.scale.set(scale, scale, 1);
            }
        });

        this.visualHotspots.push({
            id: visualId,
            position: position.clone(),
            group: markerGroup
        });
    }

    addCircleCollider(x, z, radius) {
        this.colliders.push({ type: 'circle', x, z, radius });
    }

    addBoxCollider(minX, maxX, minZ, maxZ) {
        this.colliders.push({ type: 'box', minX, maxX, minZ, maxZ });
    }

    resolveMovement(currentX, currentZ, dirX, dirZ, dist) {
        const pr = this.playerRadius;
        let newX = currentX + dirX * dist;
        let newZ = currentZ + dirZ * dist;

        // Pass 1: X-axis movement resolution against colliders
        if (dirX !== 0) {
            for (let i = 0; i < this.colliders.length; i++) {
                const c = this.colliders[i];
                if (c.type === 'circle') {
                    const rTotal = c.radius + pr;
                    const dz = currentZ - c.z;
                    if (Math.abs(dz) < rTotal) {
                        const maxDx = Math.sqrt(Math.max(0, rTotal * rTotal - dz * dz));
                        if (newX > c.x - maxDx && newX < c.x + maxDx) {
                            newX = (dirX > 0) ? (c.x - maxDx) : (c.x + maxDx);
                        }
                    }
                } else if (c.type === 'box') {
                    const bMinX = c.minX - pr;
                    const bMaxX = c.maxX + pr;
                    const bMinZ = c.minZ - pr;
                    const bMaxZ = c.maxZ + pr;

                    if (currentZ >= bMinZ && currentZ <= bMaxZ) {
                        if (newX > bMinX && newX < bMaxX) {
                            newX = (dirX > 0) ? bMinX : bMaxX;
                        }
                    }
                }
            }
        }

        // Pass 2: Z-axis movement resolution against colliders (tested using resolved newX)
        if (dirZ !== 0) {
            for (let i = 0; i < this.colliders.length; i++) {
                const c = this.colliders[i];
                if (c.type === 'circle') {
                    const rTotal = c.radius + pr;
                    const dx = newX - c.x;
                    if (Math.abs(dx) < rTotal) {
                        const maxDz = Math.sqrt(Math.max(0, rTotal * rTotal - dx * dx));
                        if (newZ > c.z - maxDz && newZ < c.z + maxDz) {
                            newZ = (dirZ > 0) ? (c.z - maxDz) : (c.z + maxDz);
                        }
                    }
                } else if (c.type === 'box') {
                    const bMinX = c.minX - pr;
                    const bMaxX = c.maxX + pr;
                    const bMinZ = c.minZ - pr;
                    const bMaxZ = c.maxZ + pr;

                    if (newX >= bMinX && newX <= bMaxX) {
                        if (newZ > bMinZ && newZ < bMaxZ) {
                            newZ = (dirZ > 0) ? bMinZ : bMaxZ;
                        }
                    }
                }
            }
        }

        // Pass 3: Courtyard boundary (keeps player comfortably inside plaza r <= 50m)
        const distFromCenter = Math.hypot(newX, newZ);
        if (distFromCenter > 50.0) {
            newX = (newX / distFromCenter) * 50.0;
            newZ = (newZ / distFromCenter) * 50.0;
        }

        return { x: newX, z: newZ };
    }

    /* ------------------------------------------------------------------------
       4. CONTROLLABLE EXPLORER AVATAR
       ------------------------------------------------------------------------ */
    createPlayerAvatar() {
        this.player = new THREE.Group();
        this.player.position.set(0, 0.3, 16); // Spawn facing North towards monuments

        const skinMat = new THREE.MeshStandardMaterial({ color: 0xd49b6a, roughness: 0.7 });
        const robeMat = new THREE.MeshStandardMaterial({ color: 0xb5822a, roughness: 0.6 });
        const sashMat = new THREE.MeshStandardMaterial({ color: 0xc83838, roughness: 0.5 });
        const darkMat = new THREE.MeshStandardMaterial({ color: 0x221a14, roughness: 0.8 });

        // Torso
        const torsoGeo = new THREE.CylinderGeometry(0.35, 0.45, 1.2, 10);
        const torso = new THREE.Mesh(torsoGeo, robeMat);
        torso.position.y = 1.2;
        torso.castShadow = true;
        this.player.add(torso);

        // Sash Belt
        const sashGeo = new THREE.TorusGeometry(0.42, 0.08, 8, 16);
        const sash = new THREE.Mesh(sashGeo, sashMat);
        sash.rotation.x = Math.PI / 2;
        sash.position.y = 1.05;
        this.player.add(sash);

        // Head
        const headGeo = new THREE.SphereGeometry(0.26, 12, 12);
        const head = new THREE.Mesh(headGeo, skinMat);
        head.position.y = 2.05;
        head.castShadow = true;
        this.player.add(head);

        // Traditional Turban
        const turbanGeo = new THREE.TorusGeometry(0.28, 0.1, 8, 16);
        const turban = new THREE.Mesh(turbanGeo, robeMat);
        turban.rotation.x = Math.PI / 2.3;
        turban.position.y = 2.15;
        this.player.add(turban);

        // Limbs for animation
        const armGeo = new THREE.CylinderGeometry(0.1, 0.09, 0.8, 8);
        const leftArm = new THREE.Mesh(armGeo, skinMat);
        leftArm.position.set(-0.5, 1.3, 0);
        this.player.add(leftArm);

        const rightArm = new THREE.Mesh(armGeo, skinMat);
        rightArm.position.set(0.5, 1.3, 0);
        this.player.add(rightArm);

        const legGeo = new THREE.CylinderGeometry(0.12, 0.1, 0.9, 8);
        const leftLeg = new THREE.Mesh(legGeo, darkMat);
        leftLeg.position.set(-0.22, 0.45, 0);
        this.player.add(leftLeg);

        const rightLeg = new THREE.Mesh(legGeo, darkMat);
        rightLeg.position.set(0.22, 0.45, 0);
        this.player.add(rightLeg);

        this.playerLimbMeshes = { leftArm, rightArm, leftLeg, rightLeg };

        // Soft ground orientation ring (no harsh point light glare)
        const playerRing = new THREE.Mesh(
            new THREE.RingGeometry(0.6, 0.8, 16),
            new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
        );
        playerRing.rotation.x = -Math.PI / 2;
        playerRing.position.y = 0.05;
        this.player.add(playerRing);

        this.scene.add(this.player);
    }

    /* ------------------------------------------------------------------------
       5. ERA 3D MONUMENT BUILDERS (NO OVER-EXPOSURE)
       ------------------------------------------------------------------------ */
    buildWorldForEra(eraId) {
        switch (eraId) {
            case 'maurya':
                this.buildMauryaWorld();
                break;
            case 'gupta':
                this.buildGuptaWorld();
                break;
            case 'delhi_sultanate':
                this.buildDelhiSultanateWorld();
                break;
            case 'mughal':
                this.buildMughalWorld();
                break;
            case 'vijayanagara':
                this.buildVijayanagaraWorld();
                break;
            case 'maratha':
                this.buildMarathaWorld();
                break;
            case 'foreign_companies':
                this.buildForeignCompaniesWorld();
                break;
            case 'revolt_1857':
                this.buildRevolt1857World();
                break;
            case 'gandhi':
                this.buildGandhiWorld();
                break;
            default:
                this.buildMauryaWorld();
                break;
        }
    }

    // ERA 1: MAURYA EMPIRE
    buildMauryaWorld() {
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0xbf966c, roughness: 0.45, metalness: 0.1 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.35, metalness: 0.7 });

        // 1. Monolithic Ashoka Lion Capital [Center: 0, 0, -4]
        const pillarGroup = new THREE.Group();
        pillarGroup.position.set(0, 0.3, -4);

        const basePlinth = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 3.2, 1.2, 16), stoneMat);
        basePlinth.position.y = 0.6;
        basePlinth.castShadow = true;
        pillarGroup.add(basePlinth);

        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.05, 14, 20), stoneMat);
        shaft.position.y = 8.2;
        shaft.castShadow = true;
        pillarGroup.add(shaft);

        const invertedLotus = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.8, 16), stoneMat);
        invertedLotus.rotation.x = Math.PI;
        invertedLotus.position.y = 15.8;
        pillarGroup.add(invertedLotus);

        const abacus = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.8, 24), goldMat);
        abacus.position.y = 17.1;
        pillarGroup.add(abacus);

        // 4 Back-to-Back Lions
        for (let i = 0; i < 4; i++) {
            const lion = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.5, 0.9), goldMat);
            const ang = (i * Math.PI) / 2;
            lion.position.set(Math.cos(ang) * 0.75, 18.2, Math.sin(ang) * 0.75);
            lion.rotation.y = ang;
            pillarGroup.add(lion);
        }

        this.scene.add(pillarGroup);
        this.addVisualMarker('ashoka_pillar', new THREE.Vector3(0, 0.3, -4));

        // 2. Sanchi Great Stupa [North: 0, 0, -36]
        const stupaGroup = new THREE.Group();
        stupaGroup.position.set(0, 0.3, -36);

        const stupaBase = new THREE.Mesh(new THREE.CylinderGeometry(16, 17, 3, 32), stoneMat);
        stupaBase.position.y = 1.5;
        stupaGroup.add(stupaBase);

        const stupaDome = new THREE.Mesh(
            new THREE.SphereGeometry(13, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2),
            new THREE.MeshStandardMaterial({ color: 0x9e4732, roughness: 0.85 })
        );
        stupaDome.position.y = 3;
        stupaGroup.add(stupaDome);

        const harmika = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.4, 3.6), stoneMat);
        harmika.position.y = 16.5;
        stupaGroup.add(harmika);

        for (let i = 0; i < 3; i++) {
            const chhatra = new THREE.Mesh(new THREE.CylinderGeometry(2.0 - i * 0.4, 2.0 - i * 0.4, 0.25, 16), goldMat);
            chhatra.position.y = 17.6 + i * 0.7;
            stupaGroup.add(chhatra);
        }

        // Torana Gateway
        const gateL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 8.5, 0.8), stoneMat);
        gateL.position.set(-4, 4.25, 16);
        const gateR = new THREE.Mesh(new THREE.BoxGeometry(0.8, 8.5, 0.8), stoneMat);
        gateR.position.set(4, 4.25, 16);
        const architrave1 = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.65, 0.8), stoneMat);
        architrave1.position.set(0, 7.5, 16);
        const architrave2 = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.55, 0.7), stoneMat);
        architrave2.position.set(0, 8.6, 16);
        stupaGroup.add(gateL, gateR, architrave1, architrave2);

        this.scene.add(stupaGroup);
        this.addVisualMarker('sanchi_stupa', new THREE.Vector3(0, 0.3, -21));

        // 3. Pataliputra 80-Pillar Durbar Hall [West: -28, 0, -10]
        const durbarGroup = new THREE.Group();
        durbarGroup.position.set(-28, 0.3, -10);

        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                const col = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 6.8, 12), stoneMat);
                col.position.set((r - 1.5) * 4.6, 3.4, (c - 1.5) * 4.6);
                col.castShadow = true;
                durbarGroup.add(col);
            }
        }
        const roof = new THREE.Mesh(new THREE.BoxGeometry(20, 0.7, 20), new THREE.MeshStandardMaterial({ color: 0x3b291d, roughness: 0.85 }));
        roof.position.y = 7.1;
        durbarGroup.add(roof);

        this.scene.add(durbarGroup);
        this.addVisualMarker('pataliputra_pillars', new THREE.Vector3(-28, 0.3, -10));

        // 4. Major Rock Edict [East: 26, 0, -10]
        const rockGroup = new THREE.Group();
        rockGroup.position.set(26, 0.3, -10);
        const rockGeo = new THREE.DodecahedronGeometry(2.6, 1);
        const rockMat = new THREE.MeshStandardMaterial({ color: 0x423d38, roughness: 0.95 });
        const rock = new THREE.Mesh(rockGeo, rockMat);
        rock.position.y = 2.2;
        rock.scale.set(1.4, 1.1, 1.0);
        rockGroup.add(rock);

        this.scene.add(rockGroup);
        this.addVisualMarker('rock_edicts', new THREE.Vector3(26, 0.3, -10));

        // Solid Physical Colliders for Maurya World
        this.addCircleCollider(0, -4, 2.2);     // Ashoka Pillar Pedestal
        this.addCircleCollider(0, -36, 17.2);   // Sanchi Stupa Monument Base
        this.addCircleCollider(-4, -20, 0.8);   // Torana Left Pillar
        this.addCircleCollider(4, -20, 0.8);    // Torana Right Pillar
        this.addBoxCollider(-38, -18, -20, 0);  // Pataliputra Durbar Hall
        this.addCircleCollider(26, -10, 3.2);   // Rock Edict Boulder
    }

    // ERA 2: GUPTA PERIOD & GOLDEN AGE
    buildGuptaWorld() {
        const ironMat = new THREE.MeshStandardMaterial({ color: 0x363a40, roughness: 0.4, metalness: 0.85 });
        const brickMat = new THREE.MeshStandardMaterial({ color: 0xa84832, roughness: 0.85 });
        const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.8 });

        // 1. Rustless Iron Pillar of Delhi [Center: 0, 0, -4]
        const pillarGroup = new THREE.Group();
        pillarGroup.position.set(0, 0.3, -4);

        const basePedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 1.0, 16), new THREE.MeshStandardMaterial({ color: 0x4a4742 }));
        basePedestal.position.y = 0.5;
        pillarGroup.add(basePedestal);

        const ironShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 12, 16), ironMat);
        ironShaft.position.y = 6.5;
        ironShaft.castShadow = true;
        pillarGroup.add(ironShaft);

        const bellCap = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.45, 1.3, 16), ironMat);
        bellCap.position.y = 12.8;
        pillarGroup.add(bellCap);

        this.scene.add(pillarGroup);
        this.addVisualMarker('iron_pillar', new THREE.Vector3(0, 0.3, -4));

        // 2. Nalanda Mahavihara University Facade [North: 0, 0, -36]
        const nalandaGroup = new THREE.Group();
        nalandaGroup.position.set(0, 0.3, -36);

        const mainHall = new THREE.Mesh(new THREE.BoxGeometry(32, 13, 14), brickMat);
        mainHall.position.y = 6.5;
        nalandaGroup.add(mainHall);

        // Niches & Windows
        for (let i = -3; i <= 3; i++) {
            const arch = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 2.8, 12), new THREE.MeshStandardMaterial({ color: 0x1f1712 }));
            arch.position.set(i * 4.2, 5.0, 7.2);
            arch.rotation.x = Math.PI / 2;
            nalandaGroup.add(arch);
        }

        // Stepped Temple Towers
        const towerGeo = new THREE.ConeGeometry(3.5, 7, 4);
        const towerL = new THREE.Mesh(towerGeo, brickMat);
        towerL.position.set(-13, 16.5, 0);
        const towerR = new THREE.Mesh(towerGeo, brickMat);
        towerR.position.set(13, 16.5, 0);
        nalandaGroup.add(towerL, towerR);

        this.scene.add(nalandaGroup);
        this.addVisualMarker('nalanda_monastery', new THREE.Vector3(0, 0.3, -21));

        // 3. Aryabhata Astronomical Armillary Sphere [East: 26, 0, -10]
        const astroGroup = new THREE.Group();
        astroGroup.position.set(26, 0.3, -10);

        const ped = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.8, 1.2, 16), new THREE.MeshStandardMaterial({ color: 0x544c45 }));
        ped.position.y = 0.6;
        astroGroup.add(ped);

        const rings = [];
        for (let i = 0; i < 4; i++) {
            const ring = new THREE.Mesh(new THREE.TorusGeometry(2.4 - i * 0.4, 0.09, 12, 32), brassMat);
            ring.position.y = 3.6;
            ring.rotation.x = (i * Math.PI) / 4;
            ring.rotation.y = (i * Math.PI) / 3;
            astroGroup.add(ring);
            rings.push(ring);
        }

        const centerSphere = new THREE.Mesh(new THREE.SphereGeometry(0.65, 16, 16), new THREE.MeshStandardMaterial({ color: 0x2e86de }));
        centerSphere.position.y = 3.6;
        astroGroup.add(centerSphere);

        this.scene.add(astroGroup);
        this.addVisualMarker('aryabhata_observatory', new THREE.Vector3(26, 0.3, -10));

        this.animatedMeshes.push({
            update: (time) => {
                rings.forEach((r, idx) => {
                    r.rotation.y = time * 0.5 * (idx % 2 === 0 ? 1 : -1);
                });
            }
        });

        // 4. Ajanta Rock-cut Cave Facade [West: -26, 0, -10]
        const caveGroup = new THREE.Group();
        caveGroup.position.set(-26, 0.3, -10);
        const cliffMat = new THREE.MeshStandardMaterial({ color: 0x544d47, roughness: 0.95 });
        const cliff = new THREE.Mesh(new THREE.BoxGeometry(22, 12, 8), cliffMat);
        cliff.position.y = 6;
        caveGroup.add(cliff);

        const horseShoeArch = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.6, 12, 24, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8a7f76 }));
        horseShoeArch.position.set(0, 4.5, 4.1);
        horseShoeArch.rotation.z = Math.PI;
        caveGroup.add(horseShoeArch);

        this.scene.add(caveGroup);
        this.addVisualMarker('ajanta_caves', new THREE.Vector3(-26, 0.3, -10));

        // Solid Physical Colliders for Gupta World
        this.addCircleCollider(0, -4, 2.0);             // Iron Pillar Pedestal
        this.addBoxCollider(-16.5, 16.5, -43.5, -28.5); // Nalanda Mahavihara Hall
        this.addCircleCollider(26, -10, 3.2);           // Aryabhata Armillary Observatory
        this.addBoxCollider(-37, -15, -14.5, -5.5);     // Ajanta Cave Basalt Cliff
    }

    // ERA 3: DELHI SULTANATE
    buildDelhiSultanateWorld() {
        const redSandstone = new THREE.MeshStandardMaterial({ color: 0xa64530, roughness: 0.8 });
        const marbleMat = new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: 0.45 });

        // 1. Qutb Minar Tower [Center: 0, 0, -6]
        const qutbGroup = new THREE.Group();
        qutbGroup.position.set(0, 0.3, -6);

        const storeys = [
            { rTop: 3.2, rBot: 4.2, h: 8.5, mat: redSandstone },
            { rTop: 2.6, rBot: 3.2, h: 7.0, mat: redSandstone },
            { rTop: 2.1, rBot: 2.6, h: 6.5, mat: redSandstone },
            { rTop: 1.6, rBot: 2.1, h: 5.5, mat: marbleMat },
            { rTop: 1.2, rBot: 1.6, h: 5.0, mat: marbleMat }
        ];

        let currY = 0;
        storeys.forEach(s => {
            const storey = new THREE.Mesh(new THREE.CylinderGeometry(s.rTop, s.rBot, s.h, 24), s.mat);
            storey.position.y = currY + s.h / 2;
            storey.castShadow = true;
            qutbGroup.add(storey);

            // Balcony projection
            const balcony = new THREE.Mesh(new THREE.CylinderGeometry(s.rBot + 0.5, s.rBot + 0.1, 0.6, 24), redSandstone);
            balcony.position.y = currY + s.h;
            qutbGroup.add(balcony);

            currY += s.h;
        });

        // Minaret Cupola Finial
        const finial = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2.5, 16), redSandstone);
        finial.position.y = currY + 1.25;
        qutbGroup.add(finial);

        this.scene.add(qutbGroup);
        this.addVisualMarker('qutb_minar', new THREE.Vector3(0, 0.3, -6));

        // 2. Alai Darwaza Gateway [North: 0, 0, -36]
        const darwazaGroup = new THREE.Group();
        darwazaGroup.position.set(0, 0.3, -36);

        const gateCube = new THREE.Mesh(new THREE.BoxGeometry(22, 14, 18), redSandstone);
        gateCube.position.y = 7;
        gateCube.castShadow = true;
        darwazaGroup.add(gateCube);

        const dome = new THREE.Mesh(
            new THREE.SphereGeometry(7.5, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
            marbleMat
        );
        dome.position.y = 14;
        darwazaGroup.add(dome);

        // Pointed Archway Entry
        const archCut = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 18.4, 16), new THREE.MeshStandardMaterial({ color: 0x1f1612 }));
        archCut.position.set(0, 5, 0);
        archCut.rotation.x = Math.PI / 2;
        darwazaGroup.add(archCut);

        this.scene.add(darwazaGroup);
        this.addVisualMarker('alai_darwaza', new THREE.Vector3(0, 0.3, -22));

        // 3. Quwwat-ul-Islam Colonnade [West: -26, 0, -10]
        const colonnadeGroup = new THREE.Group();
        colonnadeGroup.position.set(-26, 0.3, -10);

        for (let i = 0; i < 6; i++) {
            const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.7, 6.5, 0.7), redSandstone);
            pillar.position.set((i - 2.5) * 3.8, 3.25, 0);
            colonnadeGroup.add(pillar);

            const arch = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.3, 8, 16, Math.PI), redSandstone);
            arch.position.set((i - 2.5) * 3.8, 6.2, 0);
            arch.rotation.z = Math.PI;
            colonnadeGroup.add(arch);
        }

        this.scene.add(colonnadeGroup);
        this.addVisualMarker('quwwat_colonnade', new THREE.Vector3(-26, 0.3, -10));

        // 4. Sultanate War Pavilion [East: 26, 0, -10]
        const pavGroup = new THREE.Group();
        pavGroup.position.set(26, 0.3, -10);
        const pavBase = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6, 1.2, 8), redSandstone);
        pavBase.position.y = 0.6;
        pavGroup.add(pavBase);

        const pavDome = new THREE.Mesh(new THREE.SphereGeometry(3.8, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x16a085 }));
        pavDome.position.y = 5.5;
        pavGroup.add(pavDome);

        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const col = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 4.5, 8), redSandstone);
            col.position.set(Math.cos(ang) * 4.2, 3.2, Math.sin(ang) * 4.2);
            pavGroup.add(col);
        }

        this.scene.add(pavGroup);
        this.addVisualMarker('sultanate_pavilion', new THREE.Vector3(26, 0.3, -10));

        // Solid Physical Colliders for Delhi Sultanate World
        this.addCircleCollider(0, -6, 4.6);             // Qutb Minar Base Tower
        this.addBoxCollider(-11.5, 11.5, -45.5, -26.5); // Alai Darwaza Monument Cube
        this.addBoxCollider(-36.5, -15.5, -12, -8);     // Quwwat-ul-Islam Colonnade Screen
        this.addCircleCollider(26, -10, 6.2);           // Sultanate War Pavilion
    }

    // ERA 4: MUGHAL EMPIRE
    buildMughalWorld() {
        const creamMarble = new THREE.MeshStandardMaterial({ color: 0xd6d1c4, roughness: 0.45, metalness: 0.05 });
        const redStone = new THREE.MeshStandardMaterial({ color: 0x9e3f2d, roughness: 0.8 });
        const goldFinial = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.8 });

        // 1. Symmetrical Charbagh Water Gardens [Center: 0, 0, -6]
        const gardenGroup = new THREE.Group();
        gardenGroup.position.set(0, 0.32, -6);

        // Water Channels
        const waterMat = new THREE.MeshStandardMaterial({ color: 0x1e577a, roughness: 0.2, metalness: 0.7 });
        const channelZ = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.1, 48), waterMat);
        channelZ.position.y = 0.05;
        const channelX = new THREE.Mesh(new THREE.BoxGeometry(48, 0.1, 3.5), waterMat);
        channelX.position.y = 0.05;
        gardenGroup.add(channelZ, channelX);

        // Central Fountain Pool
        const pool = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5.0, 0.6, 24), creamMarble);
        pool.position.y = 0.3;
        gardenGroup.add(pool);

        const fountainSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 2.2, 12), creamMarble);
        fountainSpout.position.y = 1.3;
        gardenGroup.add(fountainSpout);

        this.scene.add(gardenGroup);
        this.addVisualMarker('charbagh_garden', new THREE.Vector3(0, 0.3, -6));

        // 2. Red Fort Diwan-i-Khas [North: 0, 0, -36]
        const diwanGroup = new THREE.Group();
        diwanGroup.position.set(0, 0.3, -36);

        const plinth = new THREE.Mesh(new THREE.BoxGeometry(32, 1.4, 20), redStone);
        plinth.position.y = 0.7;
        diwanGroup.add(plinth);

        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 6; c++) {
                const col = new THREE.Mesh(new THREE.BoxGeometry(0.7, 7.0, 0.7), creamMarble);
                col.position.set((c - 2.5) * 5.2, 4.8, (r - 1) * 7.5);
                diwanGroup.add(col);

                // Scalloped Cusped Arch
                const arch = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.3, 8, 16, Math.PI), creamMarble);
                arch.position.set((c - 2.5) * 5.2, 7.8, (r - 1) * 7.5);
                arch.rotation.z = Math.PI;
                diwanGroup.add(arch);
            }
        }

        const flatRoof = new THREE.Mesh(new THREE.BoxGeometry(33, 0.8, 21), creamMarble);
        flatRoof.position.y = 8.8;
        diwanGroup.add(flatRoof);

        // Chhatris on roof corners
        const cornerOffsets = [[-15, -9], [15, -9], [-15, 9], [15, 9]];
        cornerOffsets.forEach(([cx, cz]) => {
            const chhatriDome = new THREE.Mesh(new THREE.SphereGeometry(1.6, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), creamMarble);
            chhatriDome.position.set(cx, 11.2, cz);
            diwanGroup.add(chhatriDome);
        });

        this.scene.add(diwanGroup);
        this.addVisualMarker('diwan_i_khas', new THREE.Vector3(0, 0.3, -22));

        // 3. Taj Mahal Distant Silhouette [Distant North: 0, 0, -75]
        const tajGroup = new THREE.Group();
        tajGroup.position.set(0, 0.3, -75);

        const tajBody = new THREE.Mesh(new THREE.BoxGeometry(34, 18, 28), creamMarble);
        tajBody.position.y = 9;
        tajGroup.add(tajBody);

        const onionDome = new THREE.Mesh(new THREE.SphereGeometry(9, 24, 16), creamMarble);
        onionDome.position.y = 24;
        onionDome.scale.set(1.0, 1.25, 1.0);
        tajGroup.add(onionDome);

        const tajFinial = new THREE.Mesh(new THREE.ConeGeometry(0.8, 4, 12), goldFinial);
        tajFinial.position.y = 35;
        tajGroup.add(tajFinial);

        // 4 Minarets
        const minOffsets = [[-22, -18], [22, -18], [-22, 18], [22, 18]];
        minOffsets.forEach(([mx, mz]) => {
            const min = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 28, 16), creamMarble);
            min.position.set(mx, 14, mz);
            tajGroup.add(min);
        });

        this.scene.add(tajGroup);
        this.addVisualMarker('taj_mahal_view', new THREE.Vector3(0, 0.3, -55));

        // 4. Imperial Bronze Cannons [West: -26, 0, -10]
        const cannonGroup = new THREE.Group();
        cannonGroup.position.set(-26, 0.3, -10);
        const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x8a6d3b, metalness: 0.8, roughness: 0.3 });
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.5, 4.0, 12), bronzeMat);
        barrel.rotation.z = Math.PI / 2.2;
        barrel.position.y = 1.2;
        cannonGroup.add(barrel);

        this.scene.add(cannonGroup);
        this.addVisualMarker('mughal_cannons', new THREE.Vector3(-26, 0.3, -10));

        // Solid Physical Colliders for Mughal World
        this.addCircleCollider(0, -6, 5.2);             // Charbagh Central Pool & Fountain
        this.addBoxCollider(-16.5, 16.5, -46.5, -25.5); // Diwan-i-Khas Hall Plinth
        this.addBoxCollider(-22, 22, -92, -58);         // Taj Mahal Monument
        this.addCircleCollider(-26, -10, 3.0);          // Imperial Siege Cannons
    }

    // ERA 5: VIJAYANAGARA EMPIRE
    buildVijayanagaraWorld() {
        const graniteMat = new THREE.MeshStandardMaterial({ color: 0x6e6356, roughness: 0.85 });
        const goldFinial = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.35, metalness: 0.75 });

        // 1. Vittala Temple Stone Chariot [Center: 0, 0, -6]
        const chariotGroup = new THREE.Group();
        chariotGroup.position.set(0, 0.3, -6);

        const chariotBase = new THREE.Mesh(new THREE.BoxGeometry(6.5, 1.8, 8.5), graniteMat);
        chariotBase.position.y = 1.6;
        chariotBase.castShadow = true;
        chariotGroup.add(chariotBase);

        // 4 Stone Wheels with relief spokes
        const wheelOffsets = [[-3.4, -2.5], [3.4, -2.5], [-3.4, 2.5], [3.4, 2.5]];
        wheelOffsets.forEach(([wx, wz]) => {
            const wheel = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.45, 16), graniteMat);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(wx, 1.2, wz);
            chariotGroup.add(wheel);
        });

        // Chariot Shrine Shrine Tower
        const shrine = new THREE.Mesh(new THREE.BoxGeometry(4.5, 3.6, 5.5), graniteMat);
        shrine.position.y = 4.2;
        chariotGroup.add(shrine);

        const pyramidRoof = new THREE.Mesh(new THREE.ConeGeometry(3.6, 3.5, 4), graniteMat);
        pyramidRoof.position.y = 7.6;
        pyramidRoof.rotation.y = Math.PI / 4;
        chariotGroup.add(pyramidRoof);

        this.scene.add(chariotGroup);
        this.addVisualMarker('stone_chariot', new THREE.Vector3(0, 0.3, -6));

        // 2. Virupaksha Raya Gopuram Gateway [North: 0, 0, -38]
        const gopuramGroup = new THREE.Group();
        gopuramGroup.position.set(0, 0.3, -38);

        const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(26, 7.5, 16), graniteMat);
        basePlinth.position.y = 3.75;
        gopuramGroup.add(basePlinth);

        // Arch passage
        const pass = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 17, 16), new THREE.MeshStandardMaterial({ color: 0x1f1712 }));
        pass.position.set(0, 3.5, 0);
        pass.rotation.x = Math.PI / 2;
        gopuramGroup.add(pass);

        // 7 Stepped Tiers
        for (let i = 0; i < 7; i++) {
            const tierW = 24 - i * 2.4;
            const tierD = 14 - i * 1.5;
            const tier = new THREE.Mesh(new THREE.BoxGeometry(tierW, 2.5, tierD), graniteMat);
            tier.position.y = 8.75 + i * 2.5;
            gopuramGroup.add(tier);
        }

        // Barrel Vault Kalasam finials
        for (let k = -3; k <= 3; k++) {
            const kalasam = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.35, 1.2, 8), goldFinial);
            kalasam.position.set(k * 1.8, 27.0, 0);
            gopuramGroup.add(kalasam);
        }

        this.scene.add(gopuramGroup);
        this.addVisualMarker('virupaksha_gopuram', new THREE.Vector3(0, 0.3, -24));

        // 3. Elephant Stables Domed Chambers [West: -28, 0, -10]
        const stablesGroup = new THREE.Group();
        stablesGroup.position.set(-28, 0.3, -10);

        const stablesBlock = new THREE.Mesh(new THREE.BoxGeometry(18, 6.0, 10), graniteMat);
        stablesBlock.position.y = 3.0;
        stablesGroup.add(stablesBlock);

        for (let d = -1; d <= 1; d++) {
            const dome = new THREE.Mesh(new THREE.SphereGeometry(2.5, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), graniteMat);
            dome.position.set(d * 5.5, 6.0, 0);
            stablesGroup.add(dome);
        }

        this.scene.add(stablesGroup);
        this.addVisualMarker('elephant_stables', new THREE.Vector3(-28, 0.3, -10));

        // 4. Mahanavami Dibba Stepped Platform [East: 26, 0, -10]
        const dibbaGroup = new THREE.Group();
        dibbaGroup.position.set(26, 0.3, -10);
        for (let t = 0; t < 3; t++) {
            const platform = new THREE.Mesh(new THREE.BoxGeometry(16 - t * 3.5, 1.6, 16 - t * 3.5), graniteMat);
            platform.position.y = 0.8 + t * 1.6;
            dibbaGroup.add(platform);
        }

        this.scene.add(dibbaGroup);
        this.addVisualMarker('mahanavami_dibba', new THREE.Vector3(26, 0.3, -10));

        // Solid Physical Colliders for Vijayanagara World
        this.addBoxCollider(-4.0, 4.0, -10.5, -1.5);    // Vittala Stone Chariot
        this.addBoxCollider(-13.5, 13.5, -46.5, -29.5); // Virupaksha Raya Gopuram Base
        this.addBoxCollider(-37.5, -18.5, -15.5, -4.5); // Elephant Stables Domed Chambers
        this.addBoxCollider(17.5, 34.5, -18.5, -1.5);   // Mahanavami Dibba Stepped Platform
    }

    // ERA 6: MARATHA POWER
    buildMarathaWorld() {
        const basaltMat = new THREE.MeshStandardMaterial({ color: 0x47423c, roughness: 0.9 });
        const saffronMat = new THREE.MeshStandardMaterial({ color: 0xd95a14, roughness: 0.5, side: THREE.DoubleSide });
        const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x8a6e38, metalness: 0.8, roughness: 0.3 });

        // 1. Shaniwar Wada Spiked Dilli Darwaza [Center: 0, 0, -6]
        const gateGroup = new THREE.Group();
        gateGroup.position.set(0, 0.3, -6);

        const bastionL = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.2, 8.5, 16), basaltMat);
        bastionL.position.set(-5, 4.25, 0);
        const bastionR = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.2, 8.5, 16), basaltMat);
        bastionR.position.set(5, 4.25, 0);
        gateGroup.add(bastionL, bastionR);

        const lintelWall = new THREE.Mesh(new THREE.BoxGeometry(6, 4.5, 3), basaltMat);
        lintelWall.position.set(0, 6.25, 0);
        gateGroup.add(lintelWall);

        const gateDoors = new THREE.Mesh(new THREE.BoxGeometry(4.8, 5.0, 0.4), new THREE.MeshStandardMaterial({ color: 0x2b1c11, roughness: 0.8 }));
        gateDoors.position.set(0, 2.5, 0);
        gateGroup.add(gateDoors);

        // Fluttering Saffron Zari Patka Flag
        const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 8.0, 8), basaltMat);
        flagPole.position.set(5, 11, 0);
        const flag = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.8), saffronMat);
        flag.position.set(6.6, 14.0, 0);
        gateGroup.add(flagPole, flag);

        this.scene.add(gateGroup);
        this.addVisualMarker('shaniwar_wada', new THREE.Vector3(0, 0.3, -6));

        // 2. Raigad Hill Fort Gateway [North: 0, 0, -36]
        const raigadGroup = new THREE.Group();
        raigadGroup.position.set(0, 0.3, -36);

        const fortWall = new THREE.Mesh(new THREE.BoxGeometry(34, 12, 6), basaltMat);
        fortWall.position.y = 6;
        raigadGroup.add(fortWall);

        // Battlements (Merlons)
        for (let m = -8; m <= 8; m++) {
            const merlon = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5, 1.2), basaltMat);
            merlon.position.set(m * 2.0, 12.75, 2.5);
            raigadGroup.add(merlon);
        }

        this.scene.add(raigadGroup);
        this.addVisualMarker('raigad_fort', new THREE.Vector3(0, 0.3, -22));

        // 3. Shivaji Maharaj Royal Durbar [West: -26, 0, -10]
        const durbarGroup = new THREE.Group();
        durbarGroup.position.set(-26, 0.3, -10);

        const thronePlinth = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4.0, 1.0, 16), basaltMat);
        thronePlinth.position.y = 0.5;
        durbarGroup.add(thronePlinth);

        const throne = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.2, 1.8), new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.8 }));
        throne.position.y = 2.0;
        durbarGroup.add(throne);

        this.scene.add(durbarGroup);
        this.addVisualMarker('shivaji_durbar', new THREE.Vector3(-26, 0.3, -10));

        // 4. Maratha Mountain Artillery Battery [East: 26, 0, -10]
        const artGroup = new THREE.Group();
        artGroup.position.set(26, 0.3, -10);

        const cannon = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 3.6, 12), bronzeMat);
        cannon.rotation.z = Math.PI / 2.3;
        cannon.position.y = 1.4;
        artGroup.add(cannon);

        this.scene.add(artGroup);
        this.addVisualMarker('maratha_artillery', new THREE.Vector3(26, 0.3, -10));

        // Solid Physical Colliders for Maratha World
        this.addBoxCollider(-8.5, 8.5, -9.5, -2.5);     // Shaniwar Wada Spiked Dilli Darwaza
        this.addBoxCollider(-17.5, 17.5, -39.5, -32.5); // Raigad Fort Gateway & Ramparts
        this.addCircleCollider(-26, -10, 4.2);          // Shivaji Maharaj Royal Durbar Plinth
        this.addCircleCollider(26, -10, 2.8);           // Maratha Mountain Artillery
    }

    // ERA 7: THE ARRIVAL OF FOREIGN COMPANIES
    buildForeignCompaniesWorld() {
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0x5a544c, roughness: 0.8 });
        const woodMat = new THREE.MeshStandardMaterial({ color: 0x3d2719, roughness: 0.85 });
        const sailMat = new THREE.MeshStandardMaterial({ color: 0xd4cdbf, roughness: 0.6, side: THREE.DoubleSide });

        // 1. European Trade Mint & Bullion Scale [Center: 0, 0, -6]
        const mintGroup = new THREE.Group();
        mintGroup.position.set(0, 0.3, -6);

        const table = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.4, 2.8), woodMat);
        table.position.y = 0.7;
        mintGroup.add(table);

        const scaleShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8 }));
        scaleShaft.position.y = 2.4;
        const scaleBeam = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 0.08), new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8 }));
        scaleBeam.position.y = 3.4;
        mintGroup.add(scaleShaft, scaleBeam);

        this.scene.add(mintGroup);
        this.addVisualMarker('coinage_mint', new THREE.Vector3(0, 0.3, -6));

        // 2. Fort St. George Colonial Factory [North: 0, 0, -36]
        const fortGroup = new THREE.Group();
        fortGroup.position.set(0, 0.3, -36);

        const mansion = new THREE.Mesh(new THREE.BoxGeometry(28, 12, 14), new THREE.MeshStandardMaterial({ color: 0xc8c3b7, roughness: 0.75 }));
        mansion.position.y = 6;
        fortGroup.add(mansion);

        // Classical Portico Columns
        for (let c = -2; c <= 2; c++) {
            const col = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 10, 12), new THREE.MeshStandardMaterial({ color: 0xd4cfc5 }));
            col.position.set(c * 2.8, 5, 7.5);
            fortGroup.add(col);
        }

        const pediment = new THREE.Mesh(new THREE.ConeGeometry(8, 3.5, 4), new THREE.MeshStandardMaterial({ color: 0xc8c3b7 }));
        pediment.rotation.y = Math.PI / 4;
        pediment.position.set(0, 11.5, 7.5);
        fortGroup.add(pediment);

        this.scene.add(fortGroup);
        this.addVisualMarker('factory_fort', new THREE.Vector3(0, 0.3, -22));

        // 3. Full-Rigged East Indiaman Galleon Ship [East: 28, 0, -10]
        const shipGroup = new THREE.Group();
        shipGroup.position.set(28, 0.3, -10);

        const hull = new THREE.Mesh(new THREE.BoxGeometry(6, 4, 18), woodMat);
        hull.position.y = 2;
        shipGroup.add(hull);

        const bow = new THREE.Mesh(new THREE.ConeGeometry(3, 6, 4), woodMat);
        bow.rotation.x = Math.PI / 2;
        bow.position.set(0, 2, -11);
        shipGroup.add(bow);

        // 3 Tall Masts with Sails
        for (let m = -1; m <= 1; m++) {
            const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 16, 8), woodMat);
            mast.position.set(0, 10, m * 6);
            shipGroup.add(mast);

            const sail = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.0), sailMat);
            sail.position.set(0, 11, m * 6 + 0.3);
            shipGroup.add(sail);
        }

        this.scene.add(shipGroup);
        this.addVisualMarker('galleon_ship', new THREE.Vector3(28, 0.3, -10));

        // 4. Harbor Maritime Warehouse & Crates [West: -26, 0, -10]
        const dockGroup = new THREE.Group();
        dockGroup.position.set(-26, 0.3, -10);

        const dockPlank = new THREE.Mesh(new THREE.BoxGeometry(16, 0.8, 12), woodMat);
        dockPlank.position.y = 0.4;
        dockGroup.add(dockPlank);

        // Stacked Wooden Crates
        const crateMat = new THREE.MeshStandardMaterial({ color: 0x543d2b, roughness: 0.85 });
        for (let i = 0; i < 6; i++) {
            const crate = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), crateMat);
            crate.position.set((i % 3) * 1.6 - 1.6, 1.5 + Math.floor(i / 3) * 1.4, (i % 2) * 1.5);
            dockGroup.add(crate);
        }

        this.scene.add(dockGroup);
        this.addVisualMarker('trade_warehouse', new THREE.Vector3(-26, 0.3, -10));

        // Solid Physical Colliders for Foreign Companies World
        this.addBoxCollider(-2.8, 2.8, -7.6, -4.4);     // Trade Mint & Bullion Scale
        this.addBoxCollider(-14.5, 14.5, -43.5, -28.5); // Fort St. George Colonial Factory
        this.addBoxCollider(24.5, 31.5, -23.5, 3.5);    // East Indiaman Galleon Ship Hull
        this.addBoxCollider(-34.5, -17.5, -16.5, -3.5); // Harbor Dock & Wooden Crates
    }

    // ERA 8: 1857 FIRST WAR OF INDEPENDENCE
    buildRevolt1857World() {
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x73382c, roughness: 0.9 });
        const brassMat = new THREE.MeshStandardMaterial({ color: 0x8a6e34, metalness: 0.8, roughness: 0.35 });

        // 1. 1857 Freedom Memorial Brazier [Center: 0, 0, -6]
        const memGroup = new THREE.Group();
        memGroup.position.set(0, 0.3, -6);

        const memBase = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.8, 0.8, 16), wallMat);
        memBase.position.y = 0.4;
        memGroup.add(memBase);

        const brazier = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.4, 12), brassMat);
        brazier.rotation.x = Math.PI;
        brazier.position.y = 1.4;
        memGroup.add(brazier);

        const eternalFlame = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff6600 }));
        eternalFlame.position.y = 2.4;
        memGroup.add(eternalFlame);

        this.scene.add(memGroup);
        this.addVisualMarker('freedom_memorial', new THREE.Vector3(0, 0.3, -6));

        // 2. Delhi Red Fort Breached Wall & Ramparts [North: 0, 0, -36]
        const fortGroup = new THREE.Group();
        fortGroup.position.set(0, 0.3, -36);

        const leftWall = new THREE.Mesh(new THREE.BoxGeometry(14, 10, 5), wallMat);
        leftWall.position.set(-10, 5, 0);
        const rightWall = new THREE.Mesh(new THREE.BoxGeometry(14, 10, 5), wallMat);
        rightWall.position.set(10, 5, 0);
        fortGroup.add(leftWall, rightWall);

        // Breached rubble in middle
        for (let r = 0; r < 8; r++) {
            const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8, 0), wallMat);
            rock.position.set((Math.random() - 0.5) * 5, Math.random() * 2, (Math.random() - 0.5) * 3);
            fortGroup.add(rock);
        }

        this.scene.add(fortGroup);
        this.addVisualMarker('red_fort_breach', new THREE.Vector3(0, 0.3, -22));

        // 3. Meerut Cantonment Barracks [West: -26, 0, -10]
        const barracksGroup = new THREE.Group();
        barracksGroup.position.set(-26, 0.3, -10);

        const building = new THREE.Mesh(new THREE.BoxGeometry(22, 6.5, 10), new THREE.MeshStandardMaterial({ color: 0xb5aa98, roughness: 0.8 }));
        building.position.y = 3.25;
        barracksGroup.add(building);

        const roof = new THREE.Mesh(new THREE.ConeGeometry(13, 3.5, 4), new THREE.MeshStandardMaterial({ color: 0x8a3c26 }));
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 8.25;
        barracksGroup.add(roof);

        this.scene.add(barracksGroup);
        this.addVisualMarker('meerut_barracks', new THREE.Vector3(-26, 0.3, -10));

        // 4. Rebel Artillery Emplacement [East: 26, 0, -10]
        const cannonGroup = new THREE.Group();
        cannonGroup.position.set(26, 0.3, -10);

        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.45, 3.4, 12), brassMat);
        barrel.rotation.z = Math.PI / 2.2;
        barrel.position.y = 1.3;
        cannonGroup.add(barrel);

        this.scene.add(cannonGroup);
        this.addVisualMarker('revolt_artillery', new THREE.Vector3(26, 0.3, -10));

        // Solid Physical Colliders for 1857 Revolt World
        this.addCircleCollider(0, -6, 3.0);             // 1857 Freedom Memorial Brazier
        this.addBoxCollider(-17.5, 17.5, -39.0, -33.0); // Delhi Red Fort Ramparts & Breach
        this.addBoxCollider(-37.5, -14.5, -15.5, -4.5); // Meerut Cantonment Barracks
        this.addCircleCollider(26, -10, 2.8);           // Rebel Artillery Battery
    }

    // ERA 9: GANDHI'S ERA & FREEDOM STRUGGLE
    buildGandhiWorld() {
        const whiteMat = new THREE.MeshStandardMaterial({ color: 0xd9d5cb, roughness: 0.75 });
        const roofMat = new THREE.MeshStandardMaterial({ color: 0xa84a29, roughness: 0.85 });
        const woodMat = new THREE.MeshStandardMaterial({ color: 0x4a321e, roughness: 0.8 });

        // 1. Historic Charkha (Spinning Wheel) Memorial [Center: 0, 0, -6]
        const charkhaGroup = new THREE.Group();
        charkhaGroup.position.set(0, 0.3, -6);

        const plinth = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4.0, 0.8, 20), whiteMat);
        plinth.position.y = 0.4;
        charkhaGroup.add(plinth);

        // Charkha Wheel
        const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.08, 8, 24), woodMat);
        wheel.position.set(-0.8, 2.4, 0);
        charkhaGroup.add(wheel);

        // Spokes
        for (let s = 0; s < 6; s++) {
            const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.2, 6), woodMat);
            spoke.rotation.z = (s * Math.PI) / 6;
            spoke.position.set(-0.8, 2.4, 0);
            charkhaGroup.add(spoke);
        }

        const baseFrame = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.25, 0.8), woodMat);
        baseFrame.position.set(0, 1.0, 0);
        charkhaGroup.add(baseFrame);

        this.scene.add(charkhaGroup);
        this.addVisualMarker('charkha_monument', new THREE.Vector3(0, 0.3, -6));

        // 2. Sabarmati Ashram Hriday Kunj [North: 0, 0, -36]
        const ashramGroup = new THREE.Group();
        ashramGroup.position.set(0, 0.3, -36);

        const cottage = new THREE.Mesh(new THREE.BoxGeometry(24, 6.0, 12), whiteMat);
        cottage.position.y = 3.0;
        ashramGroup.add(cottage);

        const pitchedRoof = new THREE.Mesh(new THREE.ConeGeometry(14, 4.2, 4), roofMat);
        pitchedRoof.rotation.y = Math.PI / 4;
        pitchedRoof.position.y = 7.8;
        ashramGroup.add(pitchedRoof);

        // Wooden Verandah Pillars
        for (let p = -3; p <= 3; p++) {
            const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 5.0, 8), woodMat);
            col.position.set(p * 3.5, 2.5, 6.8);
            ashramGroup.add(col);
        }

        this.scene.add(ashramGroup);
        this.addVisualMarker('sabarmati_ashram', new THREE.Vector3(0, 0.3, -22));

        // 3. Dandi Salt March Memorial [East: 26, 0, -10]
        const dandiGroup = new THREE.Group();
        dandiGroup.position.set(26, 0.3, -10);

        const saltMound = new THREE.Mesh(new THREE.ConeGeometry(4.5, 2.8, 16), new THREE.MeshStandardMaterial({ color: 0xe6e1d8, roughness: 0.6 }));
        saltMound.position.y = 1.4;
        dandiGroup.add(saltMound);

        // Marchers Statues
        for (let i = 0; i < 4; i++) {
            const figure = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0x221a14 }));
            figure.position.set(i * 1.5 - 2.5, 1.1, 3.2);
            dandiGroup.add(figure);
        }

        this.scene.add(dandiGroup);
        this.addVisualMarker('dandi_march', new THREE.Vector3(26, 0.3, -10));

        // 4. Satyagraha Peace Grove & Banyan Tree [West: -26, 0, -10]
        const groveGroup = new THREE.Group();
        groveGroup.position.set(-26, 0.3, -10);

        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.8, 6.0, 10), woodMat);
        trunk.position.y = 3.0;
        const foliage = new THREE.Mesh(new THREE.SphereGeometry(6.0, 16, 12), new THREE.MeshStandardMaterial({ color: 0x2e5c38, roughness: 0.9 }));
        foliage.position.y = 8.5;
        groveGroup.add(trunk, foliage);

        this.scene.add(groveGroup);
        this.addVisualMarker('peace_garden', new THREE.Vector3(-26, 0.3, -10));

        // Solid Physical Colliders for Gandhi's Era World
        this.addCircleCollider(0, -6, 4.2);             // Monumental Wooden Charkha Plinth
        this.addBoxCollider(-12.5, 12.5, -42.5, -29.5); // Sabarmati Ashram Hriday Kunj
        this.addCircleCollider(26, -10, 4.8);           // Dandi Salt March Memorial
        this.addCircleCollider(-26, -10, 2.5);          // Peace Grove Banyan Tree Trunk
    }

    /* ------------------------------------------------------------------------
       6. CHARACTER PHYSICS & CONTROLS UPDATE
       ------------------------------------------------------------------------ */
    updatePlayer(delta) {
        if (!this.player) return;

        let moveX = 0;
        let moveZ = 0;

        // Camera Forward/Right relative movement
        const camEuler = new THREE.Euler().setFromQuaternion(this.camera.quaternion, 'YXZ');
        const yaw = camEuler.y;

        const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
        const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

        if (this.keys.forward) {
            moveX += forward.x;
            moveZ += forward.z;
        }
        if (this.keys.backward) {
            moveX -= forward.x;
            moveZ -= forward.z;
        }
        if (this.keys.left) {
            moveX -= right.x;
            moveZ -= right.z;
        }
        if (this.keys.right) {
            moveX += right.x;
            moveZ += right.z;
        }

        const isMoving = (moveX !== 0 || moveZ !== 0);

        if (isMoving) {
            const dir = new THREE.Vector3(moveX, 0, moveZ).normalize();
            const stepDist = this.playerSpeed * delta;

            // Physical solid obstacle collision resolution with sliding response
            const resolved = this.resolveMovement(this.player.position.x, this.player.position.z, dir.x, dir.z, stepDist);
            this.player.position.x = resolved.x;
            this.player.position.z = resolved.z;

            // Turn player avatar towards movement direction
            const targetRotation = Math.atan2(dir.x, dir.z);
            let diff = targetRotation - this.player.rotation.y;
            while (diff < -Math.PI) diff += Math.PI * 2;
            while (diff > Math.PI) diff -= Math.PI * 2;
            this.player.rotation.y += diff * 12 * delta;

            // Walk cycle leg/arm swing
            this.walkCycle += delta * 12;
            const swing = Math.sin(this.walkCycle) * 0.65;
            if (this.playerLimbMeshes.leftLeg) this.playerLimbMeshes.leftLeg.rotation.x = swing;
            if (this.playerLimbMeshes.rightLeg) this.playerLimbMeshes.rightLeg.rotation.x = -swing;
            if (this.playerLimbMeshes.leftArm) this.playerLimbMeshes.leftArm.rotation.x = -swing * 0.8;
            if (this.playerLimbMeshes.rightArm) this.playerLimbMeshes.rightArm.rotation.x = swing * 0.8;
        } else {
            // Smoothly return limbs to idle
            if (this.playerLimbMeshes.leftLeg) this.playerLimbMeshes.leftLeg.rotation.x *= 0.85;
            if (this.playerLimbMeshes.rightLeg) this.playerLimbMeshes.rightLeg.rotation.x *= 0.85;
            if (this.playerLimbMeshes.leftArm) this.playerLimbMeshes.leftArm.rotation.x *= 0.85;
            if (this.playerLimbMeshes.rightArm) this.playerLimbMeshes.rightArm.rotation.x *= 0.85;
        }

        // Smoothly follow player with OrbitControls target & camera
        if (this.controls) {
            const playerCenterY = this.player.position.y + 1.8;
            const dx = (this.player.position.x - this.controls.target.x) * 0.12;
            const dy = (playerCenterY - this.controls.target.y) * 0.12;
            const dz = (this.player.position.z - this.controls.target.z) * 0.12;

            this.controls.target.x += dx;
            this.controls.target.y += dy;
            this.controls.target.z += dz;

            this.camera.position.x += dx;
            this.camera.position.y += dy;
            this.camera.position.z += dz;

            this.controls.update();
        }
    }

    /* ------------------------------------------------------------------------
       7. PROXIMITY DETECTION & MARGDARSHAK GUIDER
       ------------------------------------------------------------------------ */
    checkProximity() {
        if (!this.player || this.visualHotspots.length === 0) return;

        let closest = null;
        let minDist = Infinity;

        this.visualHotspots.forEach(hotspot => {
            const dist = this.player.position.distanceTo(hotspot.position);
            if (dist < minDist) {
                minDist = dist;
                closest = hotspot;
            }
        });

        const promptEl = document.getElementById('chroniclesEraActionPrompt');

        if (closest && minDist <= this.proximityThreshold) {
            this.currentActiveVisual = closest.id;
            if (promptEl) {
                promptEl.classList.add('show');
                const promptKey = promptEl.querySelector('.prompt-text');
                if (promptKey && typeof ChroniclesGuiderData !== 'undefined') {
                    promptKey.textContent = ChroniclesGuiderData.persona[this.lang].nearPrompt;
                }
            }
        } else {
            const card = document.getElementById('chroniclesEraGuiderCard');
            const isCardOpen = card && card.classList.contains('active');
            if (minDist > this.proximityThreshold + 3 && !isCardOpen) {
                this.currentActiveVisual = null;
            }
            if (minDist > this.proximityThreshold + 1 && promptEl) {
                promptEl.classList.remove('show');
            }
        }
    }

    openGuiderForVisual(visualId) {
        if (typeof ChroniclesGuiderData === 'undefined') return;
        this.currentActiveVisual = visualId;
        const textData = ChroniclesGuiderData.getGuiderText(visualId, this.lang);
        if (!textData) return;

        this.showGuiderMessage(
            textData.title,
            textData.era,
            textData.summary,
            textData.deepHistory,
            textData.fact,
            textData.narration
        );
    }

    showGuiderToast(title, msg) {
        // Non-intrusive floating toast on launch
        const promptEl = document.getElementById('chroniclesEraActionPrompt');
        if (promptEl) {
            promptEl.classList.add('show');
            const promptKey = promptEl.querySelector('.prompt-text');
            if (promptKey) {
                promptKey.textContent = `${title}: ${msg}`;
            }
            setTimeout(() => {
                if (!this.currentActiveVisual && promptEl) {
                    promptEl.classList.remove('show');
                }
            }, 5500);
        }
    }

    showGuiderMessage(title, subtitle, summary, deepHistory = null, fact = null, narrationScript = null) {
        const card = document.getElementById('chroniclesEraGuiderCard');
        if (!card) return;

        const titleEl = document.getElementById('chroniclesEraGuiderTitle');
        const eraEl = document.getElementById('chroniclesEraGuiderEra');
        const summaryEl = document.getElementById('chroniclesEraGuiderSummary');
        const historyEl = document.getElementById('chroniclesEraGuiderHistory');
        const factEl = document.getElementById('chroniclesEraGuiderFact');

        if (titleEl) titleEl.textContent = title;
        if (eraEl) eraEl.textContent = subtitle;
        if (summaryEl) summaryEl.textContent = summary;
        if (historyEl) {
            historyEl.textContent = deepHistory || '';
            historyEl.style.display = deepHistory ? 'block' : 'none';
        }
        if (factEl) {
            factEl.innerHTML = fact ? `<i class="fa-solid fa-lightbulb"></i> <strong>${this.lang === 'hi' ? 'रोचक तथ्य: ' : 'Historic Fact: '}</strong>${fact}` : '';
            factEl.style.display = fact ? 'block' : 'none';
        }

        card.classList.add('active');
        this.activeNarrationText = narrationScript || `${title}. ${summary} ${deepHistory || ''}`;
    }

    hideGuiderCard() {
        const card = document.getElementById('chroniclesEraGuiderCard');
        if (card) card.classList.remove('active');
        this.stopSpeech();
    }

    /* ------------------------------------------------------------------------
       8. BILINGUAL TEXT-TO-SPEECH (TTS) AUDIO SYSTEM
       ------------------------------------------------------------------------ */
    toggleVoiceNarration() {
        if (this.isSpeaking) {
            this.stopSpeech();
        } else {
            this.playSpeech(this.activeNarrationText);
        }
    }

    playSpeech(text) {
        if (!this.synth || !text) return;
        this.stopSpeech();

        this.currentUtterance = new SpeechSynthesisUtterance(text);
        const isHi = this.lang === 'hi';
        this.currentUtterance.lang = isHi ? 'hi-IN' : 'en-IN';
        this.currentUtterance.rate = isHi ? 0.95 : 0.98;
        this.currentUtterance.pitch = 1.0;

        const voices = this.synth.getVoices();
        const targetVoice = voices.find(v => (isHi ? v.lang.startsWith('hi') : v.lang.startsWith('en')));
        if (targetVoice) this.currentUtterance.voice = targetVoice;

        this.currentUtterance.onstart = () => {
            this.isSpeaking = true;
            this.updateVoiceButtonUI(true);
        };

        this.currentUtterance.onend = () => {
            this.isSpeaking = false;
            this.updateVoiceButtonUI(false);
        };

        this.currentUtterance.onerror = () => {
            this.isSpeaking = false;
            this.updateVoiceButtonUI(false);
        };

        this.synth.speak(this.currentUtterance);
    }

    stopSpeech() {
        if (this.synth) this.synth.cancel();
        this.isSpeaking = false;
        this.updateVoiceButtonUI(false);
    }

    updateVoiceButtonUI(isPlaying) {
        const btn = document.getElementById('chroniclesEraVoiceBtn');
        if (!btn || typeof ChroniclesGuiderData === 'undefined') return;
        const persona = ChroniclesGuiderData.persona[this.lang];
        if (isPlaying) {
            btn.innerHTML = `<i class="fa-solid fa-volume-high fa-beat"></i> ${persona.pauseVoice}`;
            btn.classList.add('playing');
        } else {
            btn.innerHTML = `<i class="fa-solid fa-headphones"></i> ${persona.playVoice}`;
            btn.classList.remove('playing');
        }
    }

    toggleLanguage() {
        this.lang = this.lang === 'en' ? 'hi' : 'en';
        try {
            localStorage.setItem('chronicles_lang_pref', this.lang);
        } catch (e) { }

        this.stopSpeech();
        this.updateLanguageUI();
        this.updateHUDMeta();

        if (this.currentActiveVisual) {
            this.openGuiderForVisual(this.currentActiveVisual);
        }
    }

    updateLanguageUI() {
        const langToggleBtn = document.getElementById('chroniclesEraLangToggle');
        if (langToggleBtn) {
            langToggleBtn.innerHTML = `<i class="fa-solid fa-language"></i> ${this.lang === 'en' ? 'हिन्दी' : 'English'}`;
        }
        this.updateVoiceButtonUI(false);
    }

    updateHUDMeta() {
        const titleEl = document.getElementById('chroniclesEraViewerTitle');
        const eraTagEl = document.getElementById('chroniclesEraViewerTag');
        if (!titleEl) return;

        const eraNames = {
            maurya: { en: "Maurya Empire (c. 322 – 185 BCE)", hi: "मौर्य साम्राज्य (322 – 185 ईसा पूर्व)" },
            gupta: { en: "Gupta Period & Golden Age (c. 320 – 550 CE)", hi: "गुप्त काल एवं स्वर्ण युग (320 – 550 ईस्वी)" },
            delhi_sultanate: { en: "Delhi Sultanate (c. 1206 – 1526 CE)", hi: "दिल्ली सल्तनत (1206 – 1526 ईस्वी)" },
            mughal: { en: "Mughal Empire (c. 1526 – 1857 CE)", hi: "मुगल साम्राज्य (1526 – 1857 ईस्वी)" },
            vijayanagara: { en: "Vijayanagara Empire (c. 1336 – 1646 CE)", hi: "विजयनगर साम्राज्य (1336 – 1646 ईस्वी)" },
            maratha: { en: "Maratha Power (c. 1674 – 1818 CE)", hi: "मराठा साम्राज्य (1674 – 1818 ईस्वी)" },
            foreign_companies: { en: "The Arrival of Foreign Companies (c. 1600 – 1757 CE)", hi: "यूरोपीय कंपनियों का आगमन (1600 – 1757 ईस्वी)" },
            revolt_1857: { en: "1857 First War of Independence", hi: "1857 का प्रथम स्वतंत्रता संग्राम" },
            gandhi: { en: "Gandhi's Era & Freedom Struggle (1915 – 1947 CE)", hi: "गांधी युग एवं स्वतंत्रता संग्राम (1915 – 1947 ईस्वी)" }
        };

        const meta = eraNames[this.currentEraId] || { en: "Chronicles 3D Explorer", hi: "क्रॉनिकल्स 3D अन्वेषण" };
        titleEl.textContent = this.lang === 'hi' ? meta.hi : meta.en;
        if (eraTagEl) eraTagEl.textContent = "3D OPEN CHRONICLE";
    }

    /* ------------------------------------------------------------------------
       9. ANIMATION LOOP & RADAR MINIMAP
       ------------------------------------------------------------------------ */
    animate() {
        if (!this.isActive) return;
        this.animationId = requestAnimationFrame(this.animate.bind(this));

        const delta = Math.min(this.clock.getDelta(), 0.1);
        const time = this.clock.getElapsedTime();

        this.updatePlayer(delta);
        this.checkProximity();

        // Update animated 3D meshes (rotating gems, pulsing rings, particles)
        this.animatedMeshes.forEach(mesh => mesh.update(time));

        this.updateMinimap();

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

    updateMinimap() {
        const minimap = document.getElementById('chroniclesEraMinimap');
        if (!minimap || !this.player) return;
        const ctx = minimap.getContext('2d');
        if (!ctx) return;

        const w = minimap.width;
        const h = minimap.height;
        ctx.clearRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;
        const scale = 1.1;

        // Radar circles
        ctx.strokeStyle = 'rgba(245, 195, 66, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, 28, 0, Math.PI * 2);
        ctx.arc(cx, cy, 54, 0, Math.PI * 2);
        ctx.stroke();

        // Hotspots
        this.visualHotspots.forEach(hs => {
            const hx = cx + (hs.position.x - this.player.position.x) * scale * 0.45;
            const hy = cy + (hs.position.z - this.player.position.z) * scale * 0.45;

            if (hx >= 4 && hx <= w - 4 && hy >= 4 && hy <= h - 4) {
                ctx.fillStyle = '#f5c342';
                ctx.beginPath();
                ctx.arc(hx, hy, 4, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        // Player Dot & Orientation Arrow
        ctx.fillStyle = '#00f0ff';
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - Math.sin(this.player.rotation.y) * 10, cy - Math.cos(this.player.rotation.y) * 10);
        ctx.stroke();
    }

    /* ------------------------------------------------------------------------
       10. EVENT BINDING & INTERACTION
       ------------------------------------------------------------------------ */
    bindUI() {
        const exitBtn = document.getElementById('chroniclesEraExitBtn');
        if (exitBtn) exitBtn.onclick = () => this.exit();

        const closeCardBtn = document.getElementById('chroniclesEraCloseGuiderCard');
        if (closeCardBtn) closeCardBtn.onclick = () => this.hideGuiderCard();

        const voiceBtn = document.getElementById('chroniclesEraVoiceBtn');
        if (voiceBtn) voiceBtn.onclick = () => this.toggleVoiceNarration();

        const langToggle = document.getElementById('chroniclesEraLangToggle');
        if (langToggle) langToggle.onclick = () => this.toggleLanguage();

        // Prompt Click also triggers Margdarshak guide
        const promptEl = document.getElementById('chroniclesEraActionPrompt');
        if (promptEl) {
            promptEl.onclick = () => {
                if (this.currentActiveVisual) {
                    this.openGuiderForVisual(this.currentActiveVisual);
                }
            };
        }

        // Quick Era Switcher Dropdown in HUD
        const eraSelect = document.getElementById('chroniclesEraQuickSelect');
        if (eraSelect) {
            eraSelect.onchange = (e) => {
                const newEra = e.target.value;
                if (newEra) {
                    this.stopSpeech();
                    this.launchEra(newEra);
                }
            };
        }
    }

    bindEvents() {
        window.addEventListener('keydown', this._onKeyDown);
        window.addEventListener('keyup', this._onKeyUp);
        window.addEventListener('resize', this._onResize);

        const actionPrompt = document.getElementById('chroniclesEraActionPrompt');
        if (actionPrompt) {
            actionPrompt.onclick = () => {
                if (this.currentActiveVisual) {
                    this.openGuiderForVisual(this.currentActiveVisual);
                }
            };
        }

        this.bindMobileTouchControls();
    }

    bindMobileTouchControls() {
        const bindBtn = (id, onDown, onUp) => {
            const el = document.getElementById(id);
            if (!el) return;
            const startHandler = (e) => {
                e.preventDefault();
                e.stopPropagation();
                onDown();
            };
            const endHandler = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (onUp) onUp();
            };
            el.addEventListener('touchstart', startHandler, { passive: false });
            el.addEventListener('touchend', endHandler, { passive: false });
            el.addEventListener('touchcancel', endHandler, { passive: false });
            el.addEventListener('mousedown', startHandler);
            el.addEventListener('mouseup', endHandler);
            el.addEventListener('mouseleave', endHandler);
        };

        bindBtn('eraBtnUp', () => { this.keys.forward = true; }, () => { this.keys.forward = false; });
        bindBtn('eraBtnDown', () => { this.keys.backward = true; }, () => { this.keys.backward = false; });
        bindBtn('eraBtnLeft', () => { this.keys.left = true; }, () => { this.keys.left = false; });
        bindBtn('eraBtnRight', () => { this.keys.right = true; }, () => { this.keys.right = false; });
        bindBtn('eraBtnJump', () => {
            this.keys.jump = true;
            setTimeout(() => { this.keys.jump = false; }, 250);
        });
        bindBtn('eraBtnGuide', () => {
            if (this.currentActiveVisual) {
                this.openGuiderForVisual(this.currentActiveVisual);
            }
        });
    }

    unbindEvents() {
        window.removeEventListener('keydown', this._onKeyDown);
        window.removeEventListener('keyup', this._onKeyUp);
        window.removeEventListener('resize', this._onResize);
    }

    onKeyDown(e) {
        if (!this.isActive) return;
        const key = e.key.toLowerCase();
        if (key === 'w' || key === 'arrowup') this.keys.forward = true;
        if (key === 's' || key === 'arrowdown') this.keys.backward = true;
        if (key === 'a' || key === 'arrowleft') this.keys.left = true;
        if (key === 'd' || key === 'arrowright') this.keys.right = true;
        if (key === 'e') {
            if (this.currentActiveVisual) {
                this.openGuiderForVisual(this.currentActiveVisual);
            }
        }
        if (key === 'escape') {
            this.exit();
        }
    }

    onKeyUp(e) {
        const key = e.key.toLowerCase();
        if (key === 'w' || key === 'arrowup') this.keys.forward = false;
        if (key === 's' || key === 'arrowdown') this.keys.backward = false;
        if (key === 'a' || key === 'arrowleft') this.keys.left = false;
        if (key === 'd' || key === 'arrowright') this.keys.right = false;
    }

    onResize() {
        if (!this.renderer || !this.camera || !this.canvas) return;
        const width = this.canvas.clientWidth || window.innerWidth;
        const height = this.canvas.clientHeight || window.innerHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height, false);
    }
}

// Global Singleton Instance
if (typeof window !== 'undefined') {
    window.chroniclesEra3D = new ChroniclesEra3DEngine();
}
