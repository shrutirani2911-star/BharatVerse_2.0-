/**
 * HeritageQuest 3D Scene Manager
 * Three.js WebGL Engine, OrbitControls, Procedural Geometries, Lighting & Hotspot Raycasting
 */

class ThreeSceneManager {
    constructor() {
        this.canvas = null;
        this.container = null;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.controls = null;
        this.animationId = null;
        this.interactiveObjects = [];
        this.hotspots = [];
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.currentMode = 'city';
        this.isHovered = false;
        this.webGLAvailable = this.checkWebGL();
    }

    checkWebGL() {
        try {
            const canvas = document.createElement('canvas');
            return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
        } catch (e) {
            return false;
        }
    }

    init(canvasId = 'threeDCanvas', containerId = 'threeDCanvasWrap', mode = 'city') {
        this.canvas = document.getElementById(canvasId);
        this.container = document.getElementById(containerId);
        this.currentMode = mode;

        if (!this.canvas || !this.container) return;

        if (!this.webGLAvailable || typeof THREE === 'undefined') {
            this.showFallback();
            return;
        }

        this.dispose();

        // 1. Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x130d08);
        this.scene.fog = new THREE.FogExp2(0x130d08, 0.035);

        // 2. Camera
        const width = this.container.clientWidth || 800;
        const height = this.container.clientHeight || 500;
        this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        this.camera.position.set(9, 8, 12);

        // 3. Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // 4. OrbitControls
        if (THREE.OrbitControls) {
            this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
            this.controls.enableDamping = true;
            this.controls.dampingFactor = 0.05;
            this.controls.maxPolarAngle = Math.PI / 2 - 0.02; // Don't flip below ground
            this.controls.minDistance = 3;
            this.controls.maxDistance = 28;
            this.controls.target.set(0, 1, 0);
        }

        // 5. Lights
        this.setupLighting();

        // 6. Ground & Environment
        this.setupGround();

        // 7. Load World
        this.loadWorld(mode);

        // 8. Event Listeners
        this.bindEvents();

        // 9. Start Render Loop
        this.animate();
    }

    setupLighting() {
        const ambientLight = new THREE.AmbientLight(0xfff1d6, 1.2);
        this.scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xfff7e6, 1.8);
        sunLight.position.set(12, 20, 10);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 1024;
        sunLight.shadow.mapSize.height = 1024;
        sunLight.shadow.camera.near = 0.5;
        sunLight.shadow.camera.far = 40;
        const d = 12;
        sunLight.shadow.camera.left = -d;
        sunLight.shadow.camera.right = d;
        sunLight.shadow.camera.top = d;
        sunLight.shadow.camera.bottom = -d;
        this.scene.add(sunLight);

        // Warm terracotta fill light
        const fillLight = new THREE.PointLight(0xff9944, 0.8, 25);
        fillLight.position.set(-8, 6, -6);
        this.scene.add(fillLight);
    }

    setupGround() {
        const groundGeo = new THREE.PlaneGeometry(36, 36);
        const groundMat = new THREE.MeshStandardMaterial({
            color: 0x472d1a,
            roughness: 0.95,
            metalness: 0.05
        });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Subtle geometric grid
        const grid = new THREE.GridHelper(36, 36, 0x8a5a36, 0x331f12);
        grid.position.y = 0.02;
        this.scene.add(grid);
    }

    loadWorld(mode) {
        this.interactiveObjects = [];
        this.hotspots = [];

        switch (mode) {
            case 'city':
                this.buildHarappanCity();
                break;
            case 'temple':
                this.buildTemple();
                break;
            case 'tajMahal':
            case 'monument_taj':
                this.buildTajMahal();
                break;
            case 'qutubMinar':
            case 'monument_qutub':
                this.buildQutubMinar();
                break;
            case 'sanchiStupa':
            case 'monument_sanchi':
                this.buildSanchiStupa();
                break;
            case 'bath':
                this.buildGreatBathFocus();
                break;
            case 'fort':
                this.buildFortress();
                break;
            case 'artifact':
            case 'pashupati_seal':
                this.buildArtifactViewer('seal');
                break;
            case 'chola_nataraja':
                this.buildArtifactViewer('nataraja');
                break;
            case 'punch_marked_coin':
                this.buildArtifactViewer('coin');
                break;
            case 'court':
                this.buildRoyalCourt();
                break;
            default:
                this.buildHarappanCity();
        }
    }

    // ================= PROCEDURAL GEOMETRIES =================

    // 1. Harappan City
    buildHarappanCity() {
        const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xba7643, roughness: 0.85 });
        const darkBrickMat = new THREE.MeshStandardMaterial({ color: 0x874922, roughness: 0.9 });
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x5a3922, roughness: 0.95 });
        const waterMat = new THREE.MeshStandardMaterial({ color: 0x227788, roughness: 0.2, metalness: 0.1 });

        // Main North-South Avenue
        const road = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.08, 20), roadMat);
        road.position.set(0, 0.04, 0);
        road.receiveShadow = true;
        this.scene.add(road);

        // East-West Street
        const eastWestRoad = new THREE.Mesh(new THREE.BoxGeometry(20, 0.08, 2), roadMat);
        eastWestRoad.position.set(0, 0.04, 2);
        eastWestRoad.receiveShadow = true;
        this.scene.add(eastWestRoad);

        // Covered Street Drain
        const drain = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 20), darkBrickMat);
        drain.position.set(1.4, 0.07, 0);
        drain.userData = {
            title: "Covered Burnt-Brick Drain",
            infoKey: "indus",
            desc: "Sanitation channel covered with removable limestone slabs for periodic inspection."
        };
        this.scene.add(drain);
        this.interactiveObjects.push(drain);

        // Houses in grid
        const housePositions = [
            [-4.5, 1.2, -4], [-4.5, 1.2, 5],
            [4.5, 1.2, -4], [4.5, 1.2, 5],
            [-4.5, 1.2, -8], [4.5, 1.2, -8]
        ];

        housePositions.forEach((pos, i) => {
            const house = new THREE.Group();
            const walls = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.2, 2.8), terracottaMat);
            walls.position.y = 1.1;
            walls.castShadow = true;
            walls.receiveShadow = true;
            house.add(walls);

            // Inner courtyard cutout effect / upper floor
            const upper = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.6, 2.2), darkBrickMat);
            upper.position.y = 2.4;
            upper.castShadow = true;
            house.add(upper);

            house.position.set(...pos);
            house.userData = {
                title: `Harappan Courtyard House #${i + 1}`,
                infoKey: "indus",
                desc: "Standardized burnt-brick home with central private courtyard and roof rainwater drainage."
            };
            this.scene.add(house);
            this.interactiveObjects.push(walls);
        });

        // The Great Bath
        const bathGroup = new THREE.Group();
        const bathOuter = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.0, 4.0), terracottaMat);
        bathOuter.position.y = 0.5;
        bathOuter.castShadow = true;
        bathGroup.add(bathOuter);

        const bathWater = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.3, 2.8), waterMat);
        bathWater.position.y = 0.85;
        bathGroup.add(bathWater);

        bathGroup.position.set(-5, 0, 0);
        bathGroup.userData = {
            title: "The Great Bath",
            infoKey: "bath",
            desc: "Communal water pool sealed with bitumen tar, flanked by brick colonnades."
        };
        this.scene.add(bathGroup);
        this.interactiveObjects.push(bathOuter);

        // Public Well
        const wellGroup = new THREE.Group();
        const wellCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.2, 16), terracottaMat);
        wellCylinder.position.y = 0.6;
        wellCylinder.castShadow = true;
        wellGroup.add(wellCylinder);

        const wellWater = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.1, 16), waterMat);
        wellWater.position.y = 0.95;
        wellGroup.add(wellWater);

        wellGroup.position.set(3.5, 0, 0.5);
        wellGroup.userData = {
            title: "Trapezoidal Brick Well",
            infoKey: "indus",
            desc: "Wedge-shaped brick construction engineered to resist underground soil pressure."
        };
        this.scene.add(wellGroup);
        this.interactiveObjects.push(wellCylinder);

        this.addHotspot([ -5, 1.8, 0 ], "The Great Bath", "bath");
        this.addHotspot([ 3.5, 1.6, 0.5 ], "City Well", "indus");
        this.addHotspot([ 1.4, 0.6, 2 ], "Covered Drainage", "indus");
    }

    // 2. Classical Indian Temple
    buildTemple() {
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc89862, roughness: 0.8 });
        const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x986c3d, roughness: 0.85 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.7 });

        // Adhisthana (Moulded Plinth Base)
        const base = new THREE.Mesh(new THREE.BoxGeometry(9, 1.2, 12), darkStoneMat);
        base.position.set(0, 0.6, 0);
        base.castShadow = true;
        base.receiveShadow = true;
        base.userData = { title: "Adhisthana (Temple Plinth)", infoKey: "temple", desc: "Elevates the sacred precinct above the ordinary earthly realm." };
        this.scene.add(base);
        this.interactiveObjects.push(base);

        // Garbhagriha (Inner Sanctum)
        const sanctum = new THREE.Mesh(new THREE.BoxGeometry(4.5, 3.5, 4.5), stoneMat);
        sanctum.position.set(0, 2.95, -3);
        sanctum.castShadow = true;
        sanctum.userData = { title: "Garbhagriha (Womb Chamber)", infoKey: "temple", desc: "Unadorned cubic sanctuary housing the presiding divine presence." };
        this.scene.add(sanctum);
        this.interactiveObjects.push(sanctum);

        // Shikhara (Soaring Tower)
        const shikhara = new THREE.Mesh(new THREE.ConeGeometry(2.4, 6.5, 8), stoneMat);
        shikhara.position.set(0, 7.95, -3);
        shikhara.castShadow = true;
        shikhara.userData = { title: "Shikhara / Vimana (Spire)", infoKey: "temple", desc: "Symbolizes Mount Meru, the cosmic axis connecting Earth and Heavens." };
        this.scene.add(shikhara);
        this.interactiveObjects.push(shikhara);

        // Kalasha & Amalaka (Finial)
        const amalaka = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.4, 16), darkStoneMat);
        amalaka.position.set(0, 11.3, -3);
        this.scene.add(amalaka);

        const kalasha = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.0, 16), goldMat);
        kalasha.position.set(0, 12.0, -3);
        kalasha.userData = { title: "Kalasha (Golden Finial)", infoKey: "temple", desc: "Sacred crowning vessel symbolizing divine abundance and spiritual energy." };
        this.scene.add(kalasha);
        this.interactiveObjects.push(kalasha);

        // Mandapa (Pillared Hall)
        const mandapaRoof = new THREE.Mesh(new THREE.ConeGeometry(3.6, 2.0, 4), darkStoneMat);
        mandapaRoof.position.set(0, 4.5, 2.5);
        mandapaRoof.rotation.y = Math.PI / 4;
        mandapaRoof.castShadow = true;
        mandapaRoof.userData = { title: "Mandapa (Assembly Hall)", infoKey: "temple", desc: "Hypostyle hall used for devotional singing, sacred dance, and assemblies." };
        this.scene.add(mandapaRoof);
        this.interactiveObjects.push(mandapaRoof);

        // Carved Pillars
        const pillarCoords = [
            [-2, 2.2, 1], [2, 2.2, 1],
            [-2, 2.2, 4], [2, 2.2, 4]
        ];
        pillarCoords.forEach(pos => {
            const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 2.2, 12), stoneMat);
            pillar.position.set(...pos);
            pillar.castShadow = true;
            pillar.userData = { title: "Carved Stone Pillar", infoKey: "temple", desc: "Monolithic pillar carved with celestial figures and Yali guardians." };
            this.scene.add(pillar);
            this.interactiveObjects.push(pillar);
        });

        this.addHotspot([ 0, 8.5, -3 ], "Shikhara Spire", "temple");
        this.addHotspot([ 0, 3.2, -3 ], "Garbhagriha Sanctum", "temple");
        this.addHotspot([ 0, 3.0, 2.5 ], "Mandapa Assembly Hall", "temple");
    }

    // 3. Taj Mahal
    buildTajMahal() {
        const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf4f0ea, roughness: 0.35, metalness: 0.05 });
        const darkMarbleMat = new THREE.MeshStandardMaterial({ color: 0xd8d2c8, roughness: 0.45 });
        const poolWaterMat = new THREE.MeshStandardMaterial({ color: 0x1f5c6b, roughness: 0.15, metalness: 0.2 });

        // Marble Plinth
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(10, 1.2, 10), marbleMat);
        plinth.position.set(0, 0.6, -2);
        plinth.castShadow = true;
        plinth.receiveShadow = true;
        this.scene.add(plinth);

        // Main Tomb Chamber
        const tomb = new THREE.Mesh(new THREE.BoxGeometry(6, 4.5, 6), marbleMat);
        tomb.position.set(0, 3.45, -2);
        tomb.castShadow = true;
        tomb.userData = { title: "Taj Mahal Central Tomb", infoKey: "mughal", desc: "Bilateral symmetrical white Makrana marble tomb chamber." };
        this.scene.add(tomb);
        this.interactiveObjects.push(tomb);

        // Central Onion Dome
        const dome = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2), marbleMat);
        dome.position.set(0, 5.7, -2);
        dome.scale.set(1, 1.35, 1);
        dome.castShadow = true;
        dome.userData = { title: "Central Bulbous Marble Dome", infoKey: "mughal", desc: "Soaring 73-meter double dome with acoustic resonance." };
        this.scene.add(dome);
        this.interactiveObjects.push(dome);

        // Four Corner Minarets
        const minaretOffsets = [
            [-4.2, -6.2], [4.2, -6.2],
            [-4.2, 2.2], [4.2, 2.2]
        ];
        minaretOffsets.forEach(pos => {
            const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.55, 7.5, 16), marbleMat);
            minaret.position.set(pos[0], 4.95, pos[1]);
            minaret.castShadow = true;
            minaret.userData = { title: "Guard Minaret", infoKey: "mughal", desc: "Slender 40m minaret angled 2 degrees outward to protect the central dome in an earthquake." };
            this.scene.add(minaret);
            this.interactiveObjects.push(minaret);
        });

        // Reflecting Pool
        const pool = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.08, 9), poolWaterMat);
        pool.position.set(0, 0.05, 5);
        this.scene.add(pool);

        this.addHotspot([ 0, 7.0, -2 ], "Central Onion Dome", "mughal");
        this.addHotspot([ 4.2, 5.0, 2.2 ], "Outward-Tilted Minaret", "mughal");
        this.addHotspot([ 0, 0.4, 5 ], "Charbagh Water Pool", "mughal");
    }

    // 4. Qutub Minar
    buildQutubMinar() {
        const redStone = new THREE.MeshStandardMaterial({ color: 0x9e3f2d, roughness: 0.8 });
        const buffStone = new THREE.MeshStandardMaterial({ color: 0xc48259, roughness: 0.8 });
        const ironMat = new THREE.MeshStandardMaterial({ color: 0x3d3936, roughness: 0.6, metalness: 0.8 });

        // Five Tiers of Minar
        const tiers = [
            { radiusBottom: 2.2, radiusTop: 1.8, height: 3.5, y: 1.75, mat: redStone },
            { radiusBottom: 1.7, radiusTop: 1.4, height: 3.0, y: 5.0, mat: redStone },
            { radiusBottom: 1.3, radiusTop: 1.0, height: 2.5, y: 7.75, mat: redStone },
            { radiusBottom: 0.95, radiusTop: 0.75, height: 2.0, y: 10.0, mat: buffStone },
            { radiusBottom: 0.7, radiusTop: 0.5, height: 1.8, y: 11.9, mat: buffStone }
        ];

        tiers.forEach((t, i) => {
            const tier = new THREE.Mesh(new THREE.CylinderGeometry(t.radiusTop, t.radiusBottom, t.height, 20), t.mat);
            tier.position.y = t.y;
            tier.castShadow = true;
            tier.userData = { title: `Qutub Minar Storey #${i + 1}`, infoKey: "sultanate", desc: "Fluted sandstone tower with cantilevered stalactite balconies and calligraphic inscriptions." };
            this.scene.add(tier);
            this.interactiveObjects.push(tier);

            // Balcony disc
            const disc = new THREE.Mesh(new THREE.CylinderGeometry(t.radiusTop + 0.35, t.radiusTop + 0.35, 0.25, 20), t.mat);
            disc.position.y = t.y + t.height / 2;
            this.scene.add(disc);
        });

        // Rust-Resistant Gupta Iron Pillar
        const ironPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 4.5, 16), ironMat);
        ironPillar.position.set(4, 2.25, 2);
        ironPillar.castShadow = true;
        ironPillar.userData = {
            title: "Gupta Rust-Resistant Iron Pillar",
            infoKey: "science",
            desc: "1,600-year-old metallurgical masterpiece that has defied corrosion due to a protective high-phosphorus iron film."
        };
        this.scene.add(ironPillar);
        this.interactiveObjects.push(ironPillar);

        this.addHotspot([ 0, 6.0, 0 ], "Qutub Minar (72.5m)", "sultanate");
        this.addHotspot([ 4, 2.5, 2 ], "Rust-Resistant Iron Pillar", "science");
    }

    // 5. Great Stupa at Sanchi
    buildSanchiStupa() {
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0xb59a7a, roughness: 0.85 });
        const darkStone = new THREE.MeshStandardMaterial({ color: 0x7a634b, roughness: 0.9 });

        // Terraced Plinth (Medhi)
        const medhi = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 7.0, 1.2, 32), darkStone);
        medhi.position.y = 0.6;
        medhi.castShadow = true;
        medhi.receiveShadow = true;
        this.scene.add(medhi);

        // Hemispherical Dome (Anda)
        const anda = new THREE.Mesh(new THREE.SphereGeometry(5.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), stoneMat);
        anda.position.y = 1.2;
        anda.castShadow = true;
        anda.userData = { title: "Anda (Hemispherical Dome)", infoKey: "maurya", desc: "Cosmic dome enshrining sacred relics of the Buddha." };
        this.scene.add(anda);
        this.interactiveObjects.push(anda);

        // Harmika & Chhatra
        const harmika = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 1.6), darkStone);
        harmika.position.y = 6.8;
        this.scene.add(harmika);

        const chhatraLevels = [7.4, 7.9, 8.4];
        chhatraLevels.forEach((y, idx) => {
            const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.2 - idx * 0.25, 1.2 - idx * 0.25, 0.1, 16), stoneMat);
            disc.position.y = y;
            this.scene.add(disc);
        });

        // Carved Torana Gateway (South)
        const pillarLeft = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.5, 0.4), darkStone);
        pillarLeft.position.set(-1.6, 2.25, 7.2);
        this.scene.add(pillarLeft);

        const pillarRight = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.5, 0.4), darkStone);
        pillarRight.position.set(1.6, 2.25, 7.2);
        this.scene.add(pillarRight);

        const crossbeam = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.4, 0.4), stoneMat);
        crossbeam.position.set(0, 4.2, 7.2);
        crossbeam.userData = { title: "Carved Torana Gateway", infoKey: "maurya", desc: "Ornate narrative gateway carved with Jataka tales and Buddhist emblems." };
        this.scene.add(crossbeam);
        this.interactiveObjects.push(crossbeam);

        this.addHotspot([ 0, 4.5, 0 ], "Hemispherical Anda", "maurya");
        this.addHotspot([ 0, 7.8, 0 ], "Three-Tiered Chhatra", "maurya");
        this.addHotspot([ 0, 3.2, 7.2 ], "Carved Torana Gateway", "maurya");
    }

    // 6. Great Bath Focus View
    buildGreatBathFocus() {
        this.buildHarappanCity();
        if (this.camera) {
            this.camera.position.set(-5, 4.5, 5);
            if (this.controls) this.controls.target.set(-5, 1, 0);
        }
    }

    // 7. Fortress & Defenses
    buildFortress() {
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0x7c5d41, roughness: 0.9 });
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x937254, roughness: 0.85 });

        // 4 Fortress Walls
        const wallPositions = [
            [0, 1.5, -6, 14, 3, 1.2],
            [0, 1.5, 6, 14, 3, 1.2],
            [-6, 1.5, 0, 1.2, 3, 12],
            [6, 1.5, 0, 1.2, 3, 12]
        ];
        wallPositions.forEach(w => {
            const wall = new THREE.Mesh(new THREE.BoxGeometry(w[3], w[4], w[5]), wallMat);
            wall.position.set(w[0], w[1], w[2]);
            wall.castShadow = true;
            this.scene.add(wall);
        });

        // 4 Corner Bastions
        const bastions = [[-6, -6], [6, -6], [-6, 6], [6, 6]];
        bastions.forEach(b => {
            const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 4.5, 16), stoneMat);
            tower.position.set(b[0], 2.25, b[1]);
            tower.castShadow = true;
            tower.userData = { title: "Fortification Bastion", infoKey: "forts", desc: "Semi-circular watchtower providing 360-degree archery and cannon defense lines." };
            this.scene.add(tower);
            this.interactiveObjects.push(tower);
        });

        // Spiked Iron Gate
        const gate = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3.2, 0.4), new THREE.MeshStandardMaterial({ color: 0x4a3525, roughness: 0.7 }));
        gate.position.set(0, 1.6, 6);
        gate.userData = { title: "Elephant-Proof Spiked Gate", infoKey: "forts", desc: "Massive wooden gate fitted with iron spikes to prevent elephant battering." };
        this.scene.add(gate);
        this.interactiveObjects.push(gate);

        this.addHotspot([ 0, 2.5, 6 ], "Fortress Gate", "forts");
        this.addHotspot([ 6, 3.5, 6 ], "Defensive Bastion", "forts");
    }

    // 8. 3D Artifact Viewer
    buildArtifactViewer(type) {
        if (this.camera) {
            this.camera.position.set(0, 2, 5);
            if (this.controls) this.controls.target.set(0, 1.2, 0);
        }

        const pedMat = new THREE.MeshStandardMaterial({ color: 0x2e1f14, roughness: 0.7 });
        const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.8, 1.2, 24), pedMat);
        pedestal.position.y = 0.6;
        pedestal.receiveShadow = true;
        this.scene.add(pedestal);

        if (type === 'seal') {
            const sealMat = new THREE.MeshStandardMaterial({ color: 0xc4b395, roughness: 0.6 });
            const seal = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.25, 1.8), sealMat);
            seal.position.y = 1.6;
            seal.rotation.x = Math.PI / 6;
            seal.castShadow = true;
            seal.userData = { title: "Pashupati Steatite Seal", infoKey: "indus", desc: "Steatite trade seal with horned yogic figure and Indus script." };
            this.scene.add(seal);
            this.interactiveObjects.push(seal);
            this.addHotspot([ 0, 2.0, 0 ], "Pashupati Seal", "indus");
        } else if (type === 'nataraja') {
            const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x996535, roughness: 0.4, metalness: 0.7 });
            const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.12, 16, 48), bronzeMat);
            ring.position.y = 2.4;
            ring.castShadow = true;
            ring.userData = { title: "Chola Bronze Nataraja", infoKey: "chola", desc: "Lost-wax bronze casting depicting Shiva's cosmic dance of rhythm and creation." };
            this.scene.add(ring);
            this.interactiveObjects.push(ring);
            this.addHotspot([ 0, 2.6, 0 ], "Chola Bronze Nataraja", "chola");
        } else {
            const coinMat = new THREE.MeshStandardMaterial({ color: 0xbcbcbc, roughness: 0.35, metalness: 0.8 });
            const coin = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.1, 8), coinMat);
            coin.position.y = 1.8;
            coin.rotation.x = Math.PI / 4;
            coin.castShadow = true;
            coin.userData = { title: "Mauryan Punch-Marked Coin", infoKey: "maurya", desc: "Silver Karshapana stamped with imperial solar and royal wheel symbols." };
            this.scene.add(coin);
            this.interactiveObjects.push(coin);
            this.addHotspot([ 0, 2.1, 0 ], "Silver Punch-Marked Coin", "maurya");
        }
    }

    // 9. Royal Court
    buildRoyalCourt() {
        const floorMat = new THREE.MeshStandardMaterial({ color: 0x8a4f28, roughness: 0.7 });
        const pillarMat = new THREE.MeshStandardMaterial({ color: 0xd6a86c, roughness: 0.6 });
        const goldThroneMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.7 });

        const courtFloor = new THREE.Mesh(new THREE.BoxGeometry(12, 0.4, 10), floorMat);
        courtFloor.position.y = 0.2;
        this.scene.add(courtFloor);

        // Ornate Throne
        const throne = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.2, 1.8), goldThroneMat);
        throne.position.set(0, 1.5, -3);
        throne.castShadow = true;
        throne.userData = { title: "Imperial Throne (Takht)", infoKey: "mughal", desc: "Seat of royal justice and imperial audience." };
        this.scene.add(throne);
        this.interactiveObjects.push(throne);

        // Columns
        for (let x = -4; x <= 4; x += 4) {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 4.5, 16), pillarMat);
            p.position.set(x, 2.45, 0);
            p.castShadow = true;
            this.scene.add(p);
        }

        this.addHotspot([ 0, 2.6, -3 ], "Imperial Throne", "mughal");
    }

    // ================= HOTSPOT SYSTEM =================
    addHotspot(position, label, infoKey) {
        // Create 3D pulsating marker
        const markerGeo = new THREE.SphereGeometry(0.22, 16, 16);
        const markerMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
        const marker = new THREE.Mesh(markerGeo, markerMat);
        marker.position.set(...position);
        marker.userData = { isHotspot: true, label, infoKey };

        // Outer glow ring
        const ringGeo = new THREE.RingGeometry(0.3, 0.42, 24);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xffb703, side: THREE.DoubleSide, transparent: true, opacity: 0.7 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2;
        marker.add(ring);

        this.scene.add(marker);
        this.interactiveObjects.push(marker);
        this.hotspots.push(marker);
    }

    // ================= EVENT HANDLING =================
    bindEvents() {
        this.onPointerDown = (e) => this.handlePointerDown(e);
        this.onPointerMove = (e) => this.handlePointerMove(e);
        this.onWindowResize = () => this.handleResize();

        this.canvas.addEventListener('pointerdown', this.onPointerDown);
        this.canvas.addEventListener('pointermove', this.onPointerMove);
        window.addEventListener('resize', this.onWindowResize);
    }

    updateMouse(e) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    }

    handlePointerMove(e) {
        this.updateMouse(e);
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.interactiveObjects, true);

        if (intersects.length > 0) {
            this.canvas.style.cursor = 'pointer';
            const hit = intersects[0].object;
            const title = hit.userData?.title || hit.parent?.userData?.title || hit.userData?.label;
            const statusEl = document.getElementById('threeDHierarchy');
            if (statusEl && title) {
                statusEl.textContent = `🔍 Selected: ${title} (Click to inspect details)`;
            }
        } else {
            this.canvas.style.cursor = 'grab';
        }
    }

    handlePointerDown(e) {
        this.updateMouse(e);
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.interactiveObjects, true);

        if (intersects.length > 0) {
            const hit = intersects[0].object;
            const infoKey = hit.userData?.infoKey || hit.parent?.userData?.infoKey;
            const title = hit.userData?.title || hit.parent?.userData?.title || hit.userData?.label;

            if (title && window.showToast) {
                window.showToast(`Exploring: ${title}`);
            }

            if (infoKey && window.heritageModalSystem) {
                window.heritageModalSystem.open(infoKey);
            }
        }
    }

    handleResize() {
        if (!this.container || !this.camera || !this.renderer) return;
        const width = this.container.clientWidth || 800;
        const height = this.container.clientHeight || 500;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    showFallback() {
        if (!this.container) return;
        const fallback = document.createElement('div');
        fallback.className = 'webgl-fallback';
        fallback.innerHTML = `
            <div style="padding: 40px 20px; text-align: center; color: #ffb703;">
                <i class="fa-solid fa-cube" style="font-size: 3rem; margin-bottom: 12px; opacity: 0.8;"></i>
                <h3>3D Interactive Mode Available</h3>
                <p style="color: #d6c5b2; max-width: 420px; margin: 10px auto;">
                    Explore high-resolution architectural reconstructions and historical models through our interactive learning deck.
                </p>
            </div>
        `;
        this.container.appendChild(fallback);
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());

        if (this.controls) {
            this.controls.update();
        }

        // Gently pulse hotspots
        const time = performance.now() * 0.003;
        this.hotspots.forEach(h => {
            const s = 1 + Math.sin(time) * 0.15;
            h.scale.set(s, s, s);
        });

        // Slowly rotate standalone artifacts
        if (this.currentMode === 'artifact' || this.currentMode.startsWith('pashupati') || this.currentMode.startsWith('chola')) {
            this.interactiveObjects.forEach(obj => {
                if (!obj.userData?.isHotspot && obj.rotation) {
                    obj.rotation.y += 0.005;
                }
            });
        }

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

    dispose() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }

        if (this.canvas) {
            this.canvas.removeEventListener('pointerdown', this.onPointerDown);
            this.canvas.removeEventListener('pointermove', this.onPointerMove);
        }
        window.removeEventListener('resize', this.onWindowResize);

        if (this.scene) {
            this.scene.traverse(child => {
                if (child.geometry) child.geometry.dispose();
                if (child.material) {
                    if (Array.isArray(child.material)) {
                        child.material.forEach(m => m.dispose());
                    } else {
                        child.material.dispose();
                    }
                }
            });
            this.scene = null;
        }

        if (this.renderer) {
            this.renderer.dispose();
            this.renderer = null;
        }

        this.interactiveObjects = [];
        this.hotspots = [];
    }
}

window.threeSceneManager = new ThreeSceneManager();
