/**
 * ============================================================================
 * CHRONICLES OF BHARAT: CHOLA EMPIRE 3D WORLD BUILDER
 * 12 Explorable Historical Districts with Procedural Dravidian Architecture
 * ============================================================================
 */

class CholaWorldBuilder {
    constructor() {
        // Shared Materials with optimal reuse & GPU performance
        this.materials = {
            graniteDark: new THREE.MeshStandardMaterial({ color: 0x5a544d, roughness: 0.85, metalness: 0.1 }),
            graniteWarm: new THREE.MeshStandardMaterial({ color: 0x8a7a68, roughness: 0.8, metalness: 0.1 }),
            graniteGold: new THREE.MeshStandardMaterial({ color: 0xbfa37c, roughness: 0.7, metalness: 0.2 }),
            goldKumbam: new THREE.MeshStandardMaterial({ color: 0xf5c342, roughness: 0.25, metalness: 0.85 }),
            brickRed: new THREE.MeshStandardMaterial({ color: 0x9e432d, roughness: 0.9 }),
            terracottaRoof: new THREE.MeshStandardMaterial({ color: 0xa84a29, roughness: 0.85 }),
            timberDark: new THREE.MeshStandardMaterial({ color: 0x3d2719, roughness: 0.8 }),
            timberLight: new THREE.MeshStandardMaterial({ color: 0x6e472a, roughness: 0.8 }),
            canvasSail: new THREE.MeshStandardMaterial({ color: 0xe8dec8, roughness: 0.9, side: THREE.DoubleSide }),
            paddyGreen: new THREE.MeshStandardMaterial({ color: 0x4a7c36, roughness: 0.8 }),
            waterBlue: new THREE.MeshStandardMaterial({
                color: 0x2b6e7f,
                roughness: 0.15,
                metalness: 0.8,
                transparent: true,
                opacity: 0.85
            }),
            bronzeNataraja: new THREE.MeshStandardMaterial({ color: 0x966838, roughness: 0.35, metalness: 0.8 }),
            marbleCourt: new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: 0.6 }),
            clothRed: new THREE.MeshStandardMaterial({ color: 0xa82424, roughness: 0.8, side: THREE.DoubleSide }),
            clothYellow: new THREE.MeshStandardMaterial({ color: 0xdb961a, roughness: 0.8, side: THREE.DoubleSide }),
            clothIndigo: new THREE.MeshStandardMaterial({ color: 0x22427a, roughness: 0.8, side: THREE.DoubleSide }),
            treeLeaf: new THREE.MeshStandardMaterial({ color: 0x285923, roughness: 0.8 }),
            palmLeaf: new THREE.MeshStandardMaterial({ color: 0x386b25, roughness: 0.75 }),
            fireGlow: new THREE.MeshBasicMaterial({ color: 0xff6600 })
        };
    }

    buildAllDistricts(scene, interactiveObjects, colliders, animatedNPCs) {
        this.scene = scene;
        this.interactiveObjects = interactiveObjects;
        this.colliders = colliders;
        this.animatedNPCs = animatedNPCs;

        // 1. Terrain Base & Rivers
        this.buildTerrain();

        // 2. District 1: Great Temple Complex (Center [0, 0, 0])
        this.buildGreatTemple(0, 0, 0);

        // 3. District 2: Royal Palace & Durbar (North [0, 0, -110])
        this.buildRoyalPalace(0, 0, -110);

        // 4. District 3: Fortified Citadel & City Gate (North-West [-100, 0, -100])
        this.buildFortifiedCitadel(-100, 0, -100);

        // 5. District 4: Military Camp (West [-120, 0, 0])
        this.buildMilitaryCamp(-120, 0, 0);

        // 6. District 5: Temple Construction Zone (South-West [-90, 0, 90])
        this.buildConstructionZone(-90, 0, 90);

        // 7. District 6: Agricultural Village & Water System (South [0, 0, 120])
        this.buildAgriculturalVillage(0, 0, 120);

        // 8. District 7: Marketplace - Angadi (East [110, 0, 0])
        this.buildMarketplace(110, 0, 0);

        // 9. District 8: Naval Harbour & Shipyard (South-East [110, 0, 120])
        this.buildNavalHarbour(110, 0, 120);

        // 10. District 9: Art & Bronze Quarter (North-East [100, 0, -90])
        this.buildArtAndBronzeQuarter(100, 0, -90);

        // 11. District 10: Knowledge Center & Ghatika (Central-East [55, 0, -45])
        this.buildKnowledgeGhatika(55, 0, -45);

        // 12. District 11: Residential Quarters (Central-West [-55, 0, -45])
        this.buildResidentialQuarters(-55, 0, -45);

        // 13. District 12: Roads, Bridges & Pathways linking everything
        this.buildRoadsAndPathways();

        // 14. Natural Vegetation & Banyan / Palm Trees
        this.buildFloraAndEnvironment();
    }

    /* ------------------------------------------------------------------------
       1. TERRAIN & NATURAL RIVER
       ------------------------------------------------------------------------ */
    buildTerrain() {
        // Main fertile Kaveri delta plain
        const terrainGeo = new THREE.PlaneGeometry(500, 500, 32, 32);
        const terrainMat = new THREE.MeshStandardMaterial({
            color: 0x475e38,
            roughness: 0.9,
            metalness: 0.05
        });
        const ground = new THREE.Mesh(terrainGeo, terrainMat);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = 0;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Kaveri river tributary winding through the south/east toward harbour
        const riverGeo = new THREE.PlaneGeometry(45, 300);
        const river = new THREE.Mesh(riverGeo, this.materials.waterBlue);
        river.rotation.x = -Math.PI / 2;
        river.position.set(160, 0.1, 80);
        river.receiveShadow = true;
        this.scene.add(river);
    }

    /* ------------------------------------------------------------------------
       2. GREAT TEMPLE COMPLEX (BRIHADEESWARAR INSPIRED)
       ------------------------------------------------------------------------ */
    buildGreatTemple(x, y, z) {
        const templeGroup = new THREE.Group();

        // Temple Courtyard Enclosure Platform (Granite upapitha)
        const courtyard = new THREE.Mesh(new THREE.BoxGeometry(65, 1.2, 85), this.materials.graniteDark);
        courtyard.position.set(0, 0.6, 0);
        courtyard.receiveShadow = true;
        templeGroup.add(courtyard);

        // Monumental Pyramidal Stepped Vimana (13 Storeys)
        const vimanaBase = new THREE.Mesh(new THREE.BoxGeometry(22, 6, 22), this.materials.graniteWarm);
        vimanaBase.position.set(0, 4.2, -22);
        vimanaBase.castShadow = true;
        vimanaBase.receiveShadow = true;
        templeGroup.add(vimanaBase);

        // Stepped pyramidal tiers
        for (let i = 0; i < 12; i++) {
            const scale = 20 - i * 1.35;
            const height = 2.2;
            const tier = new THREE.Mesh(new THREE.BoxGeometry(scale, height, scale), this.materials.graniteWarm);
            tier.position.set(0, 7.2 + i * 2.1, -22);
            tier.castShadow = true;
            templeGroup.add(tier);
        }

        // Crowning Monolithic Octagonal Shikhara & Golden Kalasam (Kumbam)
        const shikhara = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4.5, 3.5, 8), this.materials.graniteGold);
        shikhara.position.set(0, 33.5, -22);
        shikhara.castShadow = true;
        templeGroup.add(shikhara);

        const kalasam = new THREE.Mesh(new THREE.ConeGeometry(1.6, 4.5, 16), this.materials.goldKumbam);
        kalasam.position.set(0, 37, -22);
        kalasam.castShadow = true;
        templeGroup.add(kalasam);

        // Pillared Mukhamandapa & Ardhamandapa (Assembly Halls)
        const mandapa = new THREE.Mesh(new THREE.BoxGeometry(16, 5.5, 26), this.materials.graniteDark);
        mandapa.position.set(0, 3.8, 2);
        mandapa.castShadow = true;
        mandapa.receiveShadow = true;
        templeGroup.add(mandapa);

        // Detailed Pillared Colonnade around Mandapa
        for (let row = -1; row <= 1; row += 2) {
            for (let c = -4; c <= 4; c++) {
                const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.7, 5.5, 0.7), this.materials.graniteWarm);
                pillar.position.set(row * 7.5, 3.8, c * 2.8 + 2);
                pillar.castShadow = true;
                templeGroup.add(pillar);
            }
        }

        // Monolithic Nandi Mandapa Pavilion (Facing the Vimana)
        const nandiBase = new THREE.Mesh(new THREE.BoxGeometry(10, 2, 10), this.materials.graniteDark);
        nandiBase.position.set(0, 1.8, 25);
        nandiBase.castShadow = true;
        templeGroup.add(nandiBase);

        // Sacred Black Monolithic Nandi Bull (Recumbent)
        const nandiBody = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 5.2), this.materials.graniteDark);
        nandiBody.position.set(0, 3.6, 25);
        nandiBody.castShadow = true;
        templeGroup.add(nandiBody);

        const nandiHead = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2.4), this.materials.graniteDark);
        nandiHead.position.set(0, 4.5, 22.8);
        nandiHead.castShadow = true;
        templeGroup.add(nandiHead);

        // Golden Dhvajastambha (Flagstaff)
        const flagstaff = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 16, 12), this.materials.goldKumbam);
        flagstaff.position.set(0, 9, 16);
        flagstaff.castShadow = true;
        templeGroup.add(flagstaff);

        // Temple Gopuram Entrance Gateway
        const gopuram = new THREE.Mesh(new THREE.BoxGeometry(18, 14, 8), this.materials.graniteWarm);
        gopuram.position.set(0, 7.8, 40);
        gopuram.castShadow = true;
        templeGroup.add(gopuram);

        // Gopuram Passage Portal
        const portal = new THREE.Mesh(new THREE.BoxGeometry(5.5, 7.5, 9), new THREE.MeshBasicMaterial({ color: 0x111111 }));
        portal.position.set(0, 4.5, 40);
        templeGroup.add(portal);

        templeGroup.position.set(x, y, z);
        this.scene.add(templeGroup);

        // Register Interactive Monument
        this.registerInteractive(templeGroup, {
            id: 'temple_monument',
            district: 'temple',
            name: 'Peruvudaiyar Kovil (Brihadeeswarar Vimana)',
            badge: 'HISTORICALLY VERIFIED',
            title: 'Brihadeeswarar Temple • Consecrated 1010 CE',
            desc: 'A UNESCO World Heritage site and crowning glory of Dravidian architecture. The pyramidal granite vimana stands 216 feet high, capped by an 80-tonne monolithic stone dome. Over 130,000 tonnes of granite were transported to the alluvial Kaveri delta where no granite quarries existed naturally.',
            dialogue: [
                'Emperor Rajaraja I envisioned this monumental temple not merely as a shrine, but as an empire\'s cultural and economic epicenter.',
                'The intricate inscriptions carved into its plinths detail the exact names of 400 temple dancers, musicians, accountants, and land endowments down to fractions of a coin.',
                'The mortarless interlocking granite blocks have survived earthquakes, monsoons, and a millennium of time intact.'
            ]
        });

        // Add precise solid colliders
        // 1. Central Pyramidal Vimana Monolith
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 12, y, z - 34), max: new THREE.Vector3(x + 12, y + 42, z - 10) });
        // 2. Inner Sanctum & Mandapa Pillars
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 8.5, y, z - 11), max: new THREE.Vector3(x + 8.5, y + 8, z + 15) });
        // 3. Monolithic Nandi Bull Pavilion
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 4, y, z + 21), max: new THREE.Vector3(x + 4, y + 6, z + 29) });
        // 4. Gopuram Gateway Bastion Walls (flanking central 5.5m passage portal at z + 40)
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 9.5, y, z + 36), max: new THREE.Vector3(x - 2.8, y + 15, z + 44) });
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x + 2.8, y, z + 36), max: new THREE.Vector3(x + 9.5, y + 15, z + 44) });

        // Spawn Temple Living NPCs
        this.spawnNPC(x + 3, y + 1.2, z + 6, 'Priest Sivacharya', 'temple', 'PRAY', [
            'Om Namah Shivaya! I perform the sacred daily puja endowments decreed on the temple plinth.',
            'Did you know? Every vessel of ghee, milk, and camphor given by devotees is recorded on stone by imperial royal scribes.'
        ]);

        this.spawnNPC(x - 6, y + 1.2, z + 12, 'Dancer Madhuravani', 'temple', 'WORK', [
            'Vanakkam! In this sacred mandapa, we offer classical Bharatanatyam dance as an expression of spiritual devotion.',
            'King Rajaraja endowed 400 talicceri dancers with land, houses, and food grains to preserve Tamil cultural arts.'
        ]);
    }

    /* ------------------------------------------------------------------------
       3. ROYAL PALACE & DURBAR
       ------------------------------------------------------------------------ */
    buildRoyalPalace(x, y, z) {
        const palaceGroup = new THREE.Group();

        // Elevated Grand Platform
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(50, 2, 45), this.materials.marbleCourt);
        plinth.position.set(0, 1, 0);
        plinth.receiveShadow = true;
        palaceGroup.add(plinth);

        // Grand Pillared Durbar Hall (Open Administrative Pavilion)
        const roof = new THREE.Mesh(new THREE.BoxGeometry(46, 1.8, 40), this.materials.terracottaRoof);
        roof.position.set(0, 9.5, 0);
        roof.castShadow = true;
        palaceGroup.add(roof);

        // Teak & Stone Columns with Carved Capitals
        for (let px = -18; px <= 18; px += 6) {
            for (let pz = -15; pz <= 15; pz += 6) {
                const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 8, 8), this.materials.timberLight);
                pillar.position.set(px, 5, pz);
                pillar.castShadow = true;
                palaceGroup.add(pillar);
            }
        }

        // Royal Throne of the Chola Emperor (Simhasana)
        const throneBase = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.2, 4), this.materials.goldKumbam);
        throneBase.position.set(0, 2.2, -12);
        palaceGroup.add(throneBase);

        const throneBack = new THREE.Mesh(new THREE.BoxGeometry(4.5, 4.5, 0.6), this.materials.goldKumbam);
        throneBack.position.set(0, 4.5, -13.8);
        palaceGroup.add(throneBack);

        // Crimson Silk Royal Canopy
        const canopy = new THREE.Mesh(new THREE.BoxGeometry(6, 0.4, 5.5), this.materials.clothRed);
        canopy.position.set(0, 7.5, -12);
        palaceGroup.add(canopy);

        // Interactive "Royal Territorial Expansion Map Table"
        const mapTable = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 1.4, 16), this.materials.graniteDark);
        mapTable.position.set(0, 2.4, 2);
        palaceGroup.add(mapTable);

        const mapSurface = new THREE.Mesh(new THREE.CircleGeometry(2.3, 16), this.materials.goldKumbam);
        mapSurface.rotation.x = -Math.PI / 2;
        mapSurface.position.set(0, 3.12, 2);
        palaceGroup.add(mapSurface);

        palaceGroup.position.set(x, y, z);
        this.scene.add(palaceGroup);

        // Register Royal Map Table as interactive object
        this.registerInteractive(mapTable, {
            id: 'palace_royal_map',
            district: 'palace',
            name: 'Imperial Chola Territorial Map Table',
            badge: 'HISTORICALLY VERIFIED',
            title: 'Chola Imperial Expansion & Hegemony',
            desc: 'Study the territorial bounds of the Chola Empire across different reigns from Vijayalaya (848 CE) to Rajendra Chola (1044 CE) and Kulothunga I.',
            action: 'OPEN_ROYAL_MAP'
        });

        // Register the King NPC
        this.spawnNPC(x, y + 2.2, z - 11, 'Emperor Rajaraja I', 'palace', 'TALK', [
            'Greetings, traveler! I am Rajaraja I, crowned in 985 CE as sovereign of Cholamandalam.',
            'Under our reign, we conducted the great land survey of 1001 CE, built the grand Rajarajeswaram temple, and launched our maritime fleets across the southern seas.',
            'Inspect the Royal Map before my throne to observe how our empire united South India and linked trade with China and Southeast Asia!'
        ], { isKing: true, rulerId: 'rajaraja_1' });

        this.spawnNPC(x + 5, y + 1.5, z - 4, 'Chief Scribe Arulmozhi', 'palace', 'WORK', [
            'I record royal decrees on palm leaves (Olai) before stonecutters inscribe them permanently into granite temple walls.',
            'We begin each inscription with the royal "Meikeerthi" — an authentic historical poem recording our victories!'
        ]);

        this.spawnNPC(x - 5, y + 1.5, z - 4, 'Prime Minister Aniruddha', 'palace', 'IDLE', [
            'Our bureaucracy is organized into Perundanam (senior nobility) and Sirudanam (junior officials) to administer justice, revenue, and irrigation.'
        ]);

        // Precise Palace Colliders: Throne dais, rear wall, and side colonnades (keeping central pavilion open)
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 24, y, z - 21), max: new THREE.Vector3(x + 24, y + 11, z - 10) }); // Throne & Rear Wall
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 24, y, z - 10), max: new THREE.Vector3(x - 17, y + 11, z + 20) }); // Left colonnade
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x + 17, y, z - 10), max: new THREE.Vector3(x + 24, y + 11, z + 20) }); // Right colonnade
    }

    /* ------------------------------------------------------------------------
       4. FORTIFIED CITADEL & CITY GATES
       ------------------------------------------------------------------------ */
    buildFortifiedCitadel(x, y, z) {
        const fortGroup = new THREE.Group();

        // Massive Dressed Stone Fortification Wall
        const wallMat = this.materials.graniteDark;
        const mainWall = new THREE.Mesh(new THREE.BoxGeometry(60, 10, 4), wallMat);
        mainWall.position.set(0, 5, 0);
        mainWall.castShadow = true;
        fortGroup.add(mainWall);

        // Wall Crenellations / Battlements
        for (let bx = -28; bx <= 28; bx += 3.5) {
            const parapet = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.6, 4.4), wallMat);
            parapet.position.set(bx, 10.8, 0);
            fortGroup.add(parapet);
        }

        // Two Octagonal Watchtowers
        [-30, 30].forEach(tx => {
            const tower = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5.2, 14, 8), wallMat);
            tower.position.set(tx, 7, 0);
            tower.castShadow = true;
            fortGroup.add(tower);

            const towerRoof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 3.5, 8), this.materials.terracottaRoof);
            towerRoof.position.set(tx, 15.5, 0);
            fortGroup.add(towerRoof);
        });

        // Arched Gate Portal
        const gatePortal = new THREE.Mesh(new THREE.BoxGeometry(8, 7.5, 4.6), new THREE.MeshBasicMaterial({ color: 0x1a120c }));
        gatePortal.position.set(0, 3.8, 0);
        fortGroup.add(gatePortal);

        // Heavy Iron-Studded Wooden Gate Leaves
        const gateWood = new THREE.Mesh(new THREE.BoxGeometry(7.6, 7.2, 0.6), this.materials.timberDark);
        gateWood.position.set(0, 3.7, 0.4);
        fortGroup.add(gateWood);

        fortGroup.position.set(x, y, z);
        this.scene.add(fortGroup);

        this.registerInteractive(fortGroup, {
            id: 'fort_citadel_gate',
            district: 'fortified',
            name: 'Imperial City Citadel Gate & Bastion',
            badge: 'HISTORICALLY INSPIRED RECONSTRUCTION',
            title: 'Chola Fortifications & Urban Defense',
            desc: 'Chola capitals such as Thanjavur and Gangaikonda Cholapuram were surrounded by outer earthen moats and inner double-brick walls (Mathil) with watchtowers to protect the civic core from enemy incursions.',
            dialogue: [
                'While primarily celebrated for temples and navy, Chola epigraphs frequently reference stone ramparts, fortified gates, and border outposts.'
            ]
        });

        this.spawnNPC(x + 6, y, z + 5, 'Gate Watchman Muthu', 'fortified', 'PATROL', [
            'Halt, explorer! All merchants, pilgrims, and foreign envoys must register with the city checkpoint before entering the royal boulevard.',
            'We keep vigil for suspicious movement and inspect incoming cargo wagons.'
        ]);

        // Fortified Citadel Ramparts & Watchtowers (leaving central gate portal open for passage)
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 34, y, z - 3.5), max: new THREE.Vector3(x - 4, y + 15, z + 3.5) }); // Left wall & watchtower
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x + 4, y, z - 3.5), max: new THREE.Vector3(x + 34, y + 15, z + 3.5) }); // Right wall & watchtower
    }

    /* ------------------------------------------------------------------------
       5. MILITARY CAMP (SENAI MUKAM)
       ------------------------------------------------------------------------ */
    buildMilitaryCamp(x, y, z) {
        const campGroup = new THREE.Group();

        // Encampment Tents
        const tentMat = this.materials.clothIndigo;
        for (let ti = -2; ti <= 2; ti++) {
            const tent = new THREE.Mesh(new THREE.ConeGeometry(4, 5, 6), tentMat);
            tent.position.set(ti * 12, 2.5, -15);
            tent.castShadow = true;
            campGroup.add(tent);
        }

        // Training Ring / Sparring Arena
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 0.4, 24), this.materials.graniteWarm);
        ring.position.set(0, 0.2, 4);
        ring.receiveShadow = true;
        campGroup.add(ring);

        // Weapon Racks (Bronze and Iron Spears)
        for (let side = -1; side <= 1; side += 2) {
            const rack = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.2, 5), this.materials.timberDark);
            rack.position.set(side * 12, 1.1, 4);
            campGroup.add(rack);

            for (let sp = -1.8; sp <= 1.8; sp += 0.8) {
                const spear = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.2, 6), this.materials.goldKumbam);
                spear.position.set(side * 12, 1.6, 4 + sp);
                campGroup.add(spear);
            }
        }

        // Interactive Strategic Military Campaign Map Table
        const warTable = new THREE.Mesh(new THREE.BoxGeometry(6, 1.2, 4), this.materials.timberDark);
        warTable.position.set(0, 1.2, -4);
        campGroup.add(warTable);

        const warMapMat = new THREE.MeshStandardMaterial({ color: 0xaa3926, roughness: 0.6 });
        const warMap = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.2, 3.6), warMapMat);
        warMap.position.set(0, 1.85, -4);
        campGroup.add(warMap);

        campGroup.position.set(x, y, z);
        this.scene.add(campGroup);

        this.registerInteractive(warTable, {
            id: 'military_battle_map',
            district: 'military',
            name: 'Imperial Military Campaign Map',
            badge: 'HISTORICALLY VERIFIED',
            title: 'Chola Strategic Battle Operations',
            desc: 'Inspect documented campaigns involving the Pallavas, Pandyas, Cheras, Rashtrakutas, Western Chalukyas, and Sri Lanka.',
            action: 'OPEN_BATTLE_MAP'
        });

        this.spawnNPC(x - 2, y, z + 3, 'Senapathi Krishnan Raman', 'military', 'TRAIN', [
            'Stand at attention! I am Senapathi Krishnan Raman, commander of the Imperial Army (Senai).',
            'Our forces deploy disciplined divisions: Kaikoalar (infantry), Kudirai-sevagar (cavalry), and Anaiyatkal (armoured war elephants).',
            'Examine our Strategic War Table to understand how we defended our borders against the Rashtrakutas and Western Chalukyas!'
        ]);

        this.spawnNPC(x + 4, y, z + 4, 'Elite Velaikkara Warrior', 'military', 'TRAIN', [
            'We are the King\'s Velaikkarar — the oath-bound elite royal guard who have sworn to protect the sovereign with our lives in every battle.'
        ]);

        // Military Camp Colliders: Tents row and weapon racks (leaving training arena and war map open)
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 28, y, z - 19), max: new THREE.Vector3(x + 28, y + 6, z - 11) }); // Row of Encampment Tents
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 13, y, z + 1), max: new THREE.Vector3(x - 11, y + 4, z + 7) }); // Left weapon rack
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x + 11, y, z + 1), max: new THREE.Vector3(x + 13, y + 4, z + 7) }); // Right weapon rack
    }

    /* ------------------------------------------------------------------------
       6. TEMPLE CONSTRUCTION ZONE & QUARRY WORKS
       ------------------------------------------------------------------------ */
    buildConstructionZone(x, y, z) {
        const buildGroup = new THREE.Group();

        // Wooden Scaffolding Frame
        const poleMat = this.materials.timberLight;
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 3; j++) {
                const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 12, 6), poleMat);
                pole.position.set(-8 + i * 5, 6, -6 + j * 5);
                buildGroup.add(pole);
            }
        }

        // Horizontal Scaffolding Planks
        for (let h = 3; h <= 10; h += 3.5) {
            const plank = new THREE.Mesh(new THREE.BoxGeometry(18, 0.3, 12), poleMat);
            plank.position.set(-0.5, h, -1);
            buildGroup.add(plank);
        }

        // Giant Granite Blocks ready for hauling & chiseling
        const blockMat = this.materials.graniteWarm;
        for (let b = 0; b < 6; b++) {
            const block = new THREE.Mesh(new THREE.BoxGeometry(3, 2, 2.5), blockMat);
            block.position.set(6 + (b % 3) * 3.5, 1, 4 + Math.floor(b / 3) * 3);
            block.castShadow = true;
            buildGroup.add(block);
        }

        // Earthen Incline Ramp Model (Simulating how capstone was rolled up)
        const rampGeo = new THREE.ConeGeometry(8, 6, 4);
        const ramp = new THREE.Mesh(rampGeo, this.materials.graniteDark);
        ramp.rotation.y = Math.PI / 4;
        ramp.rotation.z = -Math.PI / 6;
        ramp.position.set(-15, 2.2, 0);
        buildGroup.add(ramp);

        buildGroup.position.set(x, y, z);
        this.scene.add(buildGroup);

        this.registerInteractive(buildGroup, {
            id: 'construction_site',
            district: 'construction',
            name: 'Temple Construction Site & Ramp System',
            badge: 'HISTORICALLY INSPIRED RECONSTRUCTION',
            title: 'Granite Engineering & Capstone Hauling',
            desc: 'Tradition holds that an inclined earthen ramp extending over 4 miles from Sarapallam was constructed to haul the 80-tonne granite capstone to the summit of the Brihadeeswarar Vimana using rollers and elephant teams.',
            action: 'OPEN_TEMPLE_PUZZLE'
        });

        this.spawnNPC(x - 2, y, z + 2, 'Architect Kunjaramallan', 'construction', 'BUILD', [
            'Greetings! I am Kunjaramallan Rajaraja Perunthachan, master architect (Sthapati) of this grand sanctuary.',
            'We fit massive granite blocks using mortarless interlocking tongue-and-groove joints. Gravity itself locks the sacred edifice together!'
        ]);

        this.spawnNPC(x + 7, y, z + 4, 'Stonecutter Murugan', 'construction', 'WORK', [
            '*Ting! Ting!* With tempered iron chisels and wooden wedges soaked in water, we split granite boulders with mathematical precision.'
        ]);

        // Construction Site Colliders: Earthen ramp, scaffolding back frame, and granite block stack
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 20, y, z - 5), max: new THREE.Vector3(x - 10, y + 6, z + 5) }); // Earthen Incline Ramp
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 9, y, z - 7), max: new THREE.Vector3(x + 8, y + 10, z - 3) }); // Scaffolding rear frame
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x + 5, y, z + 3), max: new THREE.Vector3(x + 14, y + 3, z + 8) }); // Granite Blocks stack
    }

    /* ------------------------------------------------------------------------
       7. AGRICULTURAL VILLAGE & HYDRAULIC IRRIGATION SYSTEM
       ------------------------------------------------------------------------ */
    buildAgriculturalVillage(x, y, z) {
        const agriGroup = new THREE.Group();

        // 1. Large Water Tank Reservoir (Eri)
        const tankWater = new THREE.Mesh(new THREE.BoxGeometry(40, 0.4, 25), this.materials.waterBlue);
        tankWater.position.set(0, 0.6, -18);
        agriGroup.add(tankWater);

        // Stone Embankments (Karai) around Eri
        const bundMat = this.materials.graniteDark;
        const northBund = new THREE.Mesh(new THREE.BoxGeometry(44, 2, 2.5), bundMat);
        northBund.position.set(0, 1.2, -31);
        agriGroup.add(northBund);

        const southBund = new THREE.Mesh(new THREE.BoxGeometry(44, 2, 2.5), bundMat);
        southBund.position.set(0, 1.2, -5.5);
        agriGroup.add(southBund);

        // 2. Regulated Stone Sluice Gate (Kalingu)
        const sluice = new THREE.Mesh(new THREE.BoxGeometry(5, 3.5, 3), this.materials.graniteWarm);
        sluice.position.set(0, 1.8, -5.5);
        agriGroup.add(sluice);

        // 3. Visible Animated Irrigation Channel (Tank -> Sluice -> Fields)
        const canalWater = new THREE.Mesh(new THREE.BoxGeometry(4, 0.3, 30), this.materials.waterBlue);
        canalWater.position.set(0, 0.4, 10);
        agriGroup.add(canalWater);

        // Canal stone borders
        [-2.4, 2.4].forEach(bx => {
            const border = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1, 30), bundMat);
            border.position.set(bx, 0.6, 10);
            agriGroup.add(border);
        });

        // 4. Terraced Rice Paddies (Paddy Fields)
        for (let side = -1; side <= 1; side += 2) {
            const field = new THREE.Mesh(new THREE.BoxGeometry(18, 0.3, 24), this.materials.paddyGreen);
            field.position.set(side * 14, 0.3, 14);
            agriGroup.add(field);

            // Small sub-channels branching to fields
            const subCanal = new THREE.Mesh(new THREE.BoxGeometry(12, 0.25, 1.2), this.materials.waterBlue);
            subCanal.position.set(side * 8, 0.35, 14);
            agriGroup.add(subCanal);
        }

        // 5. Village Assembly Tree (Gramam Sabha meeting place)
        const treeTrunk = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 8, 8), this.materials.timberDark);
        treeTrunk.position.set(-22, 4, 10);
        agriGroup.add(treeTrunk);

        const treeCrown = new THREE.Mesh(new THREE.SphereGeometry(6, 12, 10), this.materials.treeLeaf);
        treeCrown.position.set(-22, 9, 10);
        agriGroup.add(treeCrown);

        agriGroup.position.set(x, y, z);
        this.scene.add(agriGroup);

        this.registerInteractive(sluice, {
            id: 'irrigation_sluice_gate',
            district: 'agriculture',
            name: 'Kalingu (Granite Sluice Gate)',
            badge: 'HISTORICALLY VERIFIED',
            title: 'Chola Hydraulic Agrarian Engineering',
            desc: 'Water travels from the Eri reservoir through adjustable stone sluice vents (Kalingu) into main canals (Vaykal) and minor field distributaries, ensuring triple rice harvests in the Kaveri delta.',
            action: 'OPEN_IRRIGATION_PUZZLE'
        });

        this.spawnNPC(x - 2, y, z - 3, 'Sluice Master Kalkatti', 'agriculture', 'WORK', [
            'Welcome to our Eri! I control the stone sluice gate to feed three villages downstream.',
            'Follow the water with your eyes: Reservoir (Eri) → Stone Sluice (Kalingu) → Canal (Vaykal) → Green Rice Paddies!'
        ]);

        this.spawnNPC(x + 10, y, z + 12, 'Paddy Farmer Velan', 'agriculture', 'WORK', [
            'Thanks to our village irrigation committee (Eri-variyam), we harvest rich samba rice twice or three times every single year!'
        ]);

        this.spawnNPC(x - 20, y, z + 10, 'Village Scribe Maran', 'agriculture', 'TALK', [
            'Under the Kudavolai system, village council members are chosen by lottery: palm leaves with names are drawn from a clay pot by a young boy.'
        ]);

        // Agricultural District Colliders: Deep Eri Water Reservoir & Village Assembly Tree
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 22, y, z - 31), max: new THREE.Vector3(x + 22, y + 4, z - 6) }); // Eri Water Reservoir
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 24, y, z + 8), max: new THREE.Vector3(x - 20, y + 8, z + 12) }); // Ancient Assembly Banyan Tree Trunk
    }

    /* ------------------------------------------------------------------------
       8. MARKETPLACE (ANGADI)
       ------------------------------------------------------------------------ */
    buildMarketplace(x, y, z) {
        const marketGroup = new THREE.Group();

        // Stalls with Fabric Awnings
        const awningMats = [this.materials.clothRed, this.materials.clothYellow, this.materials.clothIndigo];
        for (let row = -1; row <= 1; row += 2) {
            for (let s = 0; s < 4; s++) {
                const stallX = row * 10;
                const stallZ = -15 + s * 10;

                // Wooden Stall Table
                const table = new THREE.Mesh(new THREE.BoxGeometry(4, 1.2, 3), this.materials.timberLight);
                table.position.set(stallX, 0.6, stallZ);
                marketGroup.add(table);

                // Stall Canvas Awning Roof
                const awning = new THREE.Mesh(new THREE.ConeGeometry(3, 1.5, 4), awningMats[s % 3]);
                awning.rotation.y = Math.PI / 4;
                awning.position.set(stallX, 3.2, stallZ);
                marketGroup.add(awning);

                // Terracotta pots & spice sacks on tables
                const pot = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), this.materials.brickRed);
                pot.position.set(stallX - 1, 1.5, stallZ);
                marketGroup.add(pot);
            }
        }

        // Central Guild Assembly Platform (Ayyavole 500 Guild)
        const guildPlinth = new THREE.Mesh(new THREE.CylinderGeometry(5, 5.4, 0.8, 16), this.materials.graniteWarm);
        guildPlinth.position.set(0, 0.4, 0);
        marketGroup.add(guildPlinth);

        marketGroup.position.set(x, y, z);
        this.scene.add(marketGroup);

        this.registerInteractive(guildPlinth, {
            id: 'market_guild_hall',
            district: 'market',
            name: 'Merchant Guild Assembly Post',
            badge: 'HISTORICALLY VERIFIED',
            title: 'Commerce & Merchant Guilds (Manigramam & Ayyavole 500)',
            desc: 'Chola markets hummed with vibrant commerce. Renowned merchant guilds operated trade networks crossing oceans, exchanging Tamil silks, pepper, betel, and pearls for Chinese porcelain and Arabian horses.',
            dialogue: [
                'Day markets (Nangadi) and evening markets (Allangadi) were strictly regulated with standardized weights and measures.'
            ]
        });

        this.spawnNPC(x, y, z + 2, 'Guild Merchant Chettiar', 'market', 'TRADE', [
            'Vanakkam! I represent the Nanadesi merchant guild.',
            'We trade spices from Kerala, fine woven muslins from Kanchipuram, and pearls from the Gulf of Mannar!'
        ]);

        this.spawnNPC(x - 10, y, z - 5, 'Silk Weaver Sundaram', 'market', 'WORK', [
            'Touch this silk! Woven with gold and silver zari threads using ancient Kaveri looms, fit for royal durbars and sacred deities.'
        ]);

        this.spawnNPC(x + 10, y, z + 5, 'Potter Kannan', 'market', 'WORK', [
            'From daily storage pots for rice and sesame oil to decorative terracotta figurines, my potter\'s wheel never stops spinning.'
        ]);

        // Market Stall Rows (leaving the central bazaar promenade open for exploration)
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 12.5, y, z - 18), max: new THREE.Vector3(x - 7.5, y + 4, z + 18) }); // Left stalls
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x + 7.5, y, z - 18), max: new THREE.Vector3(x + 12.5, y + 4, z + 18) }); // Right stalls
    }

    /* ------------------------------------------------------------------------
       9. NAVAL HARBOUR & MARITIME SHIPYARD
       ------------------------------------------------------------------------ */
    buildNavalHarbour(x, y, z) {
        const portGroup = new THREE.Group();

        // Ocean Harbor Water Basin
        const harborWater = new THREE.Mesh(new THREE.PlaneGeometry(80, 70), this.materials.waterBlue);
        harborWater.rotation.x = -Math.PI / 2;
        harborWater.position.set(20, 0.1, 0);
        portGroup.add(harborWater);

        // Wooden Wharf Docking Pier
        const pier = new THREE.Mesh(new THREE.BoxGeometry(12, 1.4, 55), this.materials.timberDark);
        pier.position.set(-6, 0.8, 0);
        pier.castShadow = true;
        pier.receiveShadow = true;
        portGroup.add(pier);

        // Chola Maritime War Dhow / Merchant Vessel
        const shipGroup = new THREE.Group();
        const hull = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 2.5, 22, 12, 1, false, 0, Math.PI), this.materials.timberLight);
        hull.rotation.z = Math.PI / 2;
        hull.rotation.y = Math.PI / 2;
        hull.position.set(12, 1.8, -5);
        hull.castShadow = true;
        shipGroup.add(hull);

        // Ship Wooden Mast & Canvas Sails
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 14, 8), this.materials.timberDark);
        mast.position.set(12, 9, -5);
        shipGroup.add(mast);

        const sail = new THREE.Mesh(new THREE.PlaneGeometry(8, 7), this.materials.canvasSail);
        sail.position.set(12, 9.5, -4.5);
        shipGroup.add(sail);

        portGroup.add(shipGroup);

        // Interactive Maritime Route Map Table on the Pier
        const seaMapTable = new THREE.Mesh(new THREE.BoxGeometry(4, 1.2, 3), this.materials.timberDark);
        seaMapTable.position.set(-6, 1.9, 8);
        portGroup.add(seaMapTable);

        portGroup.position.set(x, y, z);
        this.scene.add(portGroup);

        this.registerInteractive(seaMapTable, {
            id: 'harbour_maritime_map',
            district: 'harbour',
            name: 'Indian Ocean & Srivijaya Maritime Navigation Map',
            badge: 'HISTORICALLY VERIFIED',
            title: 'Chola Maritime Supremacy across the Bay of Bengal',
            desc: 'Study the trans-oceanic routes sailed by Rajendra Chola\'s armada in 1025 CE, navigating through the Andaman & Nicobar islands to Kedah and Srivijaya (Sumatra).',
            action: 'OPEN_MARITIME_MAP'
        });

        this.spawnNPC(x - 6, y + 1.4, z + 2, 'Naval Captain Maravan', 'harbour', 'TALK', [
            'Ahoy! I command an ocean-going dhow under the imperial fleet of Rajendra Chola.',
            'Our timber hulls are stitched with durable coconut coir to survive rough oceanic monsoon swells across the Bay of Bengal!',
            'Examine our Navigation Chart to retrace our 1025 CE expedition to Kedah and the Strait of Malacca.'
        ]);

        this.spawnNPC(x - 6, y + 1.4, z - 12, 'Arab Merchant Ibn Wahab', 'harbour', 'TRADE', [
            'Peace be upon you. We sail from Siraf and Oman bringing Frankincense and thoroughbred Arabian warhorses in exchange for Kaveri pepper and silks.'
        ]);

        // Naval Harbour Colliders: Moored Warship Hull, Mast, and Deep Sea Water Basin (keeping pier walkable)
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x + 5, y, z - 16), max: new THREE.Vector3(x + 19, y + 16, z + 6) }); // Warship Hull & Rigging
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x + 1, y, z - 35), max: new THREE.Vector3(x + 50, y + 5, z + 35) }); // Open Ocean Deep Water Basin
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 13, y, z - 36), max: new THREE.Vector3(x + 1, y + 5, z - 28) }); // Pier North Water Barrier
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 13, y, z + 28), max: new THREE.Vector3(x + 1, y + 5, z + 36) }); // Pier South Water Barrier
    }

    /* ------------------------------------------------------------------------
       10. ART & BRONZE FOUNDRY QUARTER
       ------------------------------------------------------------------------ */
    buildArtAndBronzeQuarter(x, y, z) {
        const artGroup = new THREE.Group();

        // Bronze Foundry Workshop Plinth
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(26, 1.2, 22), this.materials.brickRed);
        plinth.position.set(0, 0.6, 0);
        artGroup.add(plinth);

        // Foundry Furnace with Fire Glow
        const furnace = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.5, 3.5, 12), this.materials.brickRed);
        furnace.position.set(-6, 2.5, -4);
        artGroup.add(furnace);

        const flame = new THREE.Mesh(new THREE.SphereGeometry(0.8, 8, 8), this.materials.fireGlow);
        flame.position.set(-6, 3.8, -4);
        artGroup.add(flame);

        // Masterpiece Panchaloha Bronze Nataraja on Display Altar
        const altar = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2, 1.4, 16), this.materials.graniteWarm);
        altar.position.set(4, 1.4, 0);
        artGroup.add(altar);

        // Stylized Nataraja Bronze Figure with Flaming Prabhamandala (Halo)
        const natarajaGroup = new THREE.Group();
        const halo = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.12, 8, 24), this.materials.bronzeNataraja);
        halo.position.set(0, 3.6, 0);
        natarajaGroup.add(halo);

        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 1.6, 8), this.materials.bronzeNataraja);
        body.position.set(0, 3.4, 0);
        natarajaGroup.add(body);

        artGroup.add(natarajaGroup);

        artGroup.position.set(x, y, z);
        this.scene.add(artGroup);

        this.registerInteractive(altar, {
            id: 'bronze_nataraja_forge',
            district: 'art_culture',
            name: 'Panchaloha Bronze Foundry & Nataraja Altar',
            badge: 'HISTORICALLY VERIFIED',
            title: 'Lost-Wax (Cire-Perdue) Bronze Casting',
            desc: 'Chola bronze sculptors mastered the sacred five-metal alloy (Panchaloha: copper, zinc, tin, gold, and silver). The Ananda Tandava Nataraja symbolizes the cosmic cycle of creation, preservation, destruction, and liberation.',
            action: 'OPEN_BRONZE_MINIGAME'
        });

        this.spawnNPC(x - 2, y + 1.2, z + 3, 'Master Sthapati Deva', 'art_culture', 'WORK', [
            'Vanakkam! We create sacred bronzes using the lost-wax method: first sculpting pure beeswax, coating it in river clay, draining the melted wax, and pouring molten Panchaloha bronze.',
            'Click on our casting altar to create your own Nataraja bronze sculpture step-by-step!'
        ]);

        // Bronze Foundry Colliders: Furnace kiln, chimney, and rear casting altar (keeping workshop floor walkable)
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 10, y, z - 8), max: new THREE.Vector3(x - 4, y + 8, z - 1) }); // Furnace & Kiln
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 3, y, z - 8), max: new THREE.Vector3(x + 4, y + 6, z - 1) }); // Nataraja Casting Altar
    }

    /* ------------------------------------------------------------------------
       11. KNOWLEDGE CENTER & GHATIKA
       ------------------------------------------------------------------------ */
    buildKnowledgeGhatika(x, y, z) {
        const ghatikaGroup = new THREE.Group();

        // Open Pillared Pavilion
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(22, 1, 18), this.materials.graniteWarm);
        plinth.position.set(0, 0.5, 0);
        ghatikaGroup.add(plinth);

        const roof = new THREE.Mesh(new THREE.BoxGeometry(24, 1.2, 20), this.materials.terracottaRoof);
        roof.position.set(0, 6, 0);
        ghatikaGroup.add(roof);

        // Columns
        for (let gx = -9; gx <= 9; gx += 6) {
            for (let gz = -7; gz <= 7; gz += 7) {
                const col = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 5, 8), this.materials.timberDark);
                col.position.set(gx, 3, gz);
                ghatikaGroup.add(col);
            }
        }

        // Palm-Leaf Manuscript Archives Desks
        const desk = new THREE.Mesh(new THREE.BoxGeometry(5, 1.2, 2.5), this.materials.timberLight);
        desk.position.set(0, 1.1, -2);
        ghatikaGroup.add(desk);

        // Sundial / Astronomical Gnomon Pillar
        const sundial = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 3, 12), this.materials.graniteWarm);
        sundial.position.set(6, 2, 4);
        ghatikaGroup.add(sundial);

        ghatikaGroup.position.set(x, y, z);
        this.scene.add(ghatikaGroup);

        this.registerInteractive(desk, {
            id: 'ghatika_manuscript_desk',
            district: 'education',
            name: 'Ghatika Palm-Leaf Scriptorium',
            badge: 'HISTORICALLY VERIFIED',
            title: 'Literature, Inscriptions & Astronomy',
            desc: 'Chola higher educational institutions (Ghatikas and Ennayiram colleges) provided free boarding for hundreds of students studying Sanskrit grammar, Tamil literature, astronomy, mathematics, and philosophy.',
            dialogue: [
                'Inscriptions at Ennayiram record that 340 students and 14 teachers received daily food rations and gold stipends from royal village endowments.'
            ]
        });

        this.spawnNPC(x, y + 1, z, 'Pandithar Madhavan', 'education', 'TALK', [
            'Knowledge is preserved on cured Palmyra palm leaves (Olai Chuvadi), incised with a sharp iron stylus (Ezhuthani) and highlighted with soot and herbal oil.',
            'Our scholars calculated planetary movements, eclipse cycles, and temple architectural geometry with flawless accuracy.'
        ]);

        // Ghatika Knowledge Center Colliders: Rear manuscript wall and study scriptorium desk
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 10, y, z - 9), max: new THREE.Vector3(x + 10, y + 6, z - 4) }); // Manuscript Archives Back Wall
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 3, y, z - 3.5), max: new THREE.Vector3(x + 3, y + 3, z - 0.5) }); // Study Desk
    }

    /* ------------------------------------------------------------------------
       12. RESIDENTIAL QUARTERS
       ------------------------------------------------------------------------ */
    buildResidentialQuarters(x, y, z) {
        const resGroup = new THREE.Group();

        // 3 Traditional Clay-Tile Courtyard Houses
        for (let i = -1; i <= 1; i++) {
            const houseX = i * 15;
            const house = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 9), this.materials.graniteWarm);
            house.position.set(houseX, 2, 0);
            house.castShadow = true;
            resGroup.add(house);

            // Slanted terracotta tiled roof
            const roof = new THREE.Mesh(new THREE.ConeGeometry(7.5, 3, 4), this.materials.terracottaRoof);
            roof.rotation.y = Math.PI / 4;
            roof.position.set(houseX, 5.2, 0);
            roof.castShadow = true;
            resGroup.add(roof);
        }

        // Communal Village Water Well
        const well = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 1.4, 16), this.materials.brickRed);
        well.position.set(0, 0.7, 10);
        resGroup.add(well);

        resGroup.position.set(x, y, z);
        this.scene.add(resGroup);

        this.registerInteractive(well, {
            id: 'residential_village_well',
            district: 'residential',
            name: 'Civic Residential Quarter & Well',
            badge: 'HISTORICALLY INSPIRED RECONSTRUCTION',
            title: 'Daily Life in a Chola Kudiyana Settlement',
            desc: 'Daily life centered around courtyard homes, communal stone wells, and sacred domestic rituals. Thresholds were decorated with powdered rice kolams to welcome prosperity and feed tiny insects.',
            dialogue: [
                'Houses were designed with central open-sky courtyards (Muttam) to collect rainwater and capture cooling cross-ventilation.'
            ]
        });

        this.spawnNPC(x - 5, y, z + 8, 'Civic Mother Parvathi', 'residential', 'TALK', [
            'Vanakkam! Every dawn, we draw fresh water from the stone well and draw intricate white rice flour kolams at our doorway to bless our home.'
        ]);

        // Residential Quarters Colliders: Individual courtyard homes and stone well
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 20, y, z - 5), max: new THREE.Vector3(x - 10, y + 7, z + 5) }); // Left House
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x - 5, y, z - 5), max: new THREE.Vector3(x + 5, y + 7, z + 5) });   // Center House
        this.colliders.push({ type: 'box', min: new THREE.Vector3(x + 10, y, z - 5), max: new THREE.Vector3(x + 20, y + 7, z + 5) }); // Right House
        this.colliders.push({ type: 'cylinder', center: new THREE.Vector3(x, y, z + 10), radius: 2.0 }); // Communal Stone Well
    }

    /* ------------------------------------------------------------------------
       13. CONNECTING HIGHWAYS, BRIDGES & WATERWAYS
       ------------------------------------------------------------------------ */
    buildRoadsAndPathways() {
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x8a7862, roughness: 0.95 });

        // North-South Central Imperial Highway
        const nsRoad = new THREE.Mesh(new THREE.PlaneGeometry(10, 240), roadMat);
        nsRoad.rotation.x = -Math.PI / 2;
        nsRoad.position.set(0, 0.05, 0);
        nsRoad.receiveShadow = true;
        this.scene.add(nsRoad);

        // East-West Central Highway
        const ewRoad = new THREE.Mesh(new THREE.PlaneGeometry(240, 10), roadMat);
        ewRoad.rotation.x = -Math.PI / 2;
        ewRoad.position.set(0, 0.06, 0);
        ewRoad.receiveShadow = true;
        this.scene.add(ewRoad);

        // Diagonal Highway to Military Camp & Construction Zone
        const diagRoad1 = new THREE.Mesh(new THREE.PlaneGeometry(140, 8), roadMat);
        diagRoad1.rotation.x = -Math.PI / 2;
        diagRoad1.rotation.z = Math.PI / 4;
        diagRoad1.position.set(-60, 0.04, -60);
        this.scene.add(diagRoad1);

        // Arched Stone Bridge over South Irrigation Channel
        const bridge = new THREE.Mesh(new THREE.BoxGeometry(12, 1.2, 8), this.materials.graniteWarm);
        bridge.position.set(0, 0.8, 70);
        bridge.castShadow = true;
        this.scene.add(bridge);

        // Brass Oil Lamps (Deepa Stambha) along Imperial Road
        const lampPositions = [
            [-8, -40], [8, -40],
            [-8, 40], [8, 40],
            [-40, -8], [-40, 8],
            [40, -8], [40, 8]
        ];
        lampPositions.forEach(([lx, lz]) => {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 3.2, 8), this.materials.graniteDark);
            post.position.set(lx, 1.6, lz);
            this.scene.add(post);

            const bowl = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.3, 8), this.materials.goldKumbam);
            bowl.position.set(lx, 3.2, lz);
            this.scene.add(bowl);
        });
    }

    /* ------------------------------------------------------------------------
       14. FLORA & VEGETATION (PALMS & BANYANS)
       ------------------------------------------------------------------------ */
    buildFloraAndEnvironment() {
        const treeCoords = [
            [-35, -75], [35, -75], [-45, 60], [45, 60],
            [70, 70], [-75, -25], [60, -30], [-30, 30]
        ];

        treeCoords.forEach(([tx, tz]) => {
            // Slender Indian Palmyra Palm
            const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 9, 7), this.materials.timberDark);
            trunk.position.set(tx, 4.5, tz);
            trunk.castShadow = true;
            this.scene.add(trunk);

            const crown = new THREE.Mesh(new THREE.SphereGeometry(2.8, 8, 6), this.materials.palmLeaf);
            crown.position.set(tx, 9.2, tz);
            crown.scale.set(1.4, 0.6, 1.4);
            crown.castShadow = true;
            this.scene.add(crown);
            this.colliders.push({ type: 'cylinder', center: new THREE.Vector3(tx, 0, tz), radius: 0.8 });
        });
    }

    /* ------------------------------------------------------------------------
       HELPERS: NPC SPAWNER & INTERACTIVE REGISTRY
       ------------------------------------------------------------------------ */
    spawnNPC(x, y, z, name, district, state = 'IDLE', dialogues = [], meta = {}) {
        const npcGroup = new THREE.Group();

        // Stylized Historical Citizen Avatar
        const skinMat = new THREE.MeshStandardMaterial({ color: 0x825332, roughness: 0.8 });
        const dhotiMat = meta.isKing ? this.materials.goldKumbam : this.materials.clothRed;

        // Head
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), skinMat);
        head.position.set(0, 1.55, 0);
        npcGroup.add(head);

        // Crown / Turban if King or Priest
        if (meta.isKing) {
            const crown = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.6, 8), this.materials.goldKumbam);
            crown.position.set(0, 1.95, 0);
            npcGroup.add(crown);
        }

        // Torso
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.85, 8), skinMat);
        torso.position.set(0, 0.95, 0);
        npcGroup.add(torso);

        // Traditional Dhoti / Angavastram lower garment
        const dhoti = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.8, 8), dhotiMat);
        dhoti.position.set(0, 0.45, 0);
        npcGroup.add(dhoti);

        npcGroup.position.set(x, y, z);
        this.scene.add(npcGroup);

        const npcData = {
            id: `npc_${name.toLowerCase().replace(/\s+/g, '_')}`,
            name: name,
            district: district,
            state: state,
            dialogues: dialogues,
            meta: meta,
            basePos: new THREE.Vector3(x, y, z),
            mesh: npcGroup,
            animTimer: Math.random() * Math.PI * 2
        };

        this.animatedNPCs.push(npcData);

        this.registerInteractive(npcGroup, {
            id: npcData.id,
            isNPC: true,
            npcData: npcData,
            name: name,
            district: district,
            title: `${name} • ${district.toUpperCase()}`,
            badge: 'HISTORICALLY VERIFIED',
            dialogue: dialogues,
            meta: meta
        });
    }

    registerInteractive(mesh, data) {
        mesh.userData = { isInteractive: true, data: data };
        this.interactiveObjects.push(mesh);
    }
}

// Expose globally
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CholaWorldBuilder;
} else {
    window.CholaWorldBuilder = CholaWorldBuilder;
}
