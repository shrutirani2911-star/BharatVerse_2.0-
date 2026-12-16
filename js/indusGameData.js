/**
 * ============================================================================
 * INDUS VALLEY 3D GAME: HISTORICAL & GAMEPLAY DATASET
 * "Architect of the Lost Citadel & Lothal Port"
 * HeritageQuest Interactive Educational Platform
 * ============================================================================
 * Verified Historical Context:
 * - Period: Mature Harappan Phase (c. 2600 – 1900 BCE)
 * - Geography: Indus River Basin, Saraswati-Ghaggar system, Lothal coastal port (Gujarat)
 * - Civil Engineering: Standard 1:2:4 burnt bricks, gypsum-mortar waterproofing,
 *   subterranean covered drainage networks, tidal dockyard engineering,
 *   binary weight ratios (1, 2, 4, 8, 16...), and steatite unicorn seals.
 */

window.IndusGameData = {
    meta: {
        title: "Indus Valley: Architect of the Lost Citadel",
        subtitle: "Bronze Age Civil Engineering & Maritime Trade",
        period: "Ancient India (c. 2600 – 1900 BCE)",
        location: "Mohenjo-daro (Sindh) & Lothal Tidal Port (Gujarat)",
        civilization: "Indus Valley (Harappan) Civilization",
        badge: "Harappan Master Architect",
        description: "Experience the pinnacle of Bronze Age urban planning. Inspect municipal sanitation systems, engineer tidal gates at Lothal dockyard, and secure the Citadel Granary before the seasonal floodwaters rise."
    },

    // ------------------------------------------------------------------------
    // 3 PROGRESSIVE GAMEPLAY LEVELS
    // ------------------------------------------------------------------------
    levels: [
        {
            id: 1,
            levelNum: 1,
            difficulty: "Easy",
            name: "Level 1: The Great Bath & Urban Grid of Mohenjo-Daro",
            locationName: "Citadel of Mohenjo-Daro (Upper City)",
            goal: "Inspect the Great Bath waterproofing and restore the subterranean drainage grid.",
            timeLimit: 120, // seconds
            maxScore: 300,
            xpReward: 150,
            coinsReward: 30,
            tasks: [
                {
                    id: "great_bath_bitumen",
                    title: "Inspect Gypsum-Bitumen Waterproofing",
                    hint: "Approach the northern sunken staircase of the Great Bath pool.",
                    interactPrompt: "Inspect Bath Lining",
                    pos: { x: 0, z: -8 },
                    radius: 3.2,
                    fact: {
                        heading: "World's First Waterproof Reservoir",
                        body: "The Great Bath (12m x 7m x 2.4m) was lined with tight-fitted burnt bricks set on edge in gypsum mortar, sealed with a 3cm layer of natural bitumen (tar) to prevent seepage. It was used for ritual civic purification ceremonies.",
                        rewardXP: 25
                    }
                },
                {
                    id: "freshwater_well",
                    title: "Inspect the Brick-Lined Domestic Well",
                    hint: "Find the circular brick-lined public well east of the bath platform.",
                    interactPrompt: "Inspect Freshwater Well",
                    pos: { x: 12, z: -4 },
                    radius: 3.0,
                    fact: {
                        heading: "Pioneering Hydrology & Deep Wells",
                        body: "Mohenjo-daro boasted over 700 brick-lined cylindrical wells—an average of one well for every third house! Wedge-shaped bricks prevented cave-ins against shifting alluvial soil pressure.",
                        rewardXP: 25
                    }
                },
                {
                    id: "covered_drain",
                    title: "Clear the Subterranean Wastewater Drain",
                    hint: "Head to the main street boulevard drain with limestone inspection covers.",
                    interactPrompt: "Clear Silt from Drain",
                    pos: { x: -10, z: 8 },
                    radius: 3.0,
                    fact: {
                        heading: "Unmatched Municipal Sanitation",
                        body: "Every private home had a bathing floor discharging into covered street drains via pottery pipes. Drains featured regular limestone inspection traps and soak pits to remove solid sediment.",
                        rewardXP: 25
                    }
                }
            ]
        },
        {
            id: 2,
            levelNum: 2,
            difficulty: "Medium",
            name: "Level 2: Lothal Tidal Dockyard & Maritime Meluhha",
            locationName: "Lothal Coastal Port, Gulf of Khambhat",
            goal: "Regulate the tidal sluice gate, inspect export cargo, and stamp merchant seals.",
            timeLimit: 100,
            maxScore: 400,
            xpReward: 200,
            coinsReward: 45,
            tasks: [
                {
                    id: "lothal_sluice_gate",
                    title: "Lock the Tidal Sluice Gate",
                    hint: "Approach the southern brick weir gate separating the dockyard basin from the estuary.",
                    interactPrompt: "Operate Sluice Wooden Gate",
                    pos: { x: 16, z: -18 },
                    radius: 3.5,
                    fact: {
                        heading: "World's Earliest Engineered Tidal Basin",
                        body: "Lothal dockyard (214m x 36m) engineered an inlet channel and a wooden sluice gate. At high tide, sea waters from the Gulf of Khambhat filled the basin; at low tide, the gate closed, keeping merchant ships afloat and safe from silting.",
                        rewardXP: 30
                    }
                },
                {
                    id: "carnelian_cargo",
                    title: "Verify Carnelian Bead Export Crates",
                    hint: "Inspect the bead workshop wharf next to the merchant dhow mooring posts.",
                    interactPrompt: "Examine Bead Crates",
                    pos: { x: 6, z: -24 },
                    radius: 3.2,
                    fact: {
                        heading: "Lothal: Gemstone Capital of the Bronze Age",
                        body: "Lothal artisans perfected high-temperature kilns to turn carnelian agate bright red and used ultra-hard chert micro-drills to pierce 10cm-long etched carnelian beads, traded all the way to royal tombs in Mesopotamia (Ur).",
                        rewardXP: 30
                    }
                },
                {
                    id: "stamp_unicorn_seal",
                    title: "Stamp Cargo with Steatite Unicorn Seal",
                    hint: "Reach the harbor customs office at the northwest quay.",
                    interactPrompt: "Apply Steatite Clay Seal",
                    pos: { x: -14, z: -20 },
                    radius: 3.2,
                    fact: {
                        heading: "Seals, Clay Bullae & Maritime Trade",
                        body: "Indus merchants tied reeds and ropes over cargo and pressed wet clay stamped with carved steatite seals. Archaeologists found clay impressions in Lothal with cloth marks on one side and Indus seals on the other, proving secure international shipping.",
                        rewardXP: 30
                    }
                }
            ]
        },
        {
            id: 3,
            levelNum: 3,
            difficulty: "Hard",
            name: "Level 3: Citadel Granary & Secret Harappan Script",
            locationName: "Great Granary Podium & State Acropolis",
            goal: "Standardize binary chert weights, inspect granary air ducts, and decipher ancient seal glyphs.",
            timeLimit: 90,
            maxScore: 500,
            xpReward: 250,
            coinsReward: 60,
            tasks: [
                {
                    id: "granary_air_ducts",
                    title: "Inspect Moisture-Proofing Air Ducts",
                    hint: "Inspect the crisscrossed wooden ventilation flues beneath the brick granary blocks.",
                    interactPrompt: "Clear Granary Air Ducts",
                    pos: { x: -18, z: 2 },
                    radius: 3.2,
                    fact: {
                        heading: "Advanced Grain Preservation Technology",
                        body: "The Great Granary was built on a massive 45m x 45m brick platform with 27 timber-floored divisions divided by narrow air aisles. Circulating dry air prevented fungal rot and insect infestation in stored surplus wheat and barley.",
                        rewardXP: 35
                    }
                },
                {
                    id: "chert_cubical_weights",
                    title: "Standardize State Binary Chert Weights",
                    hint: "Visit the civic warehouse inspection table in the central courtyard.",
                    interactPrompt: "Calibrate Chert Weights",
                    pos: { x: -4, z: 16 },
                    radius: 3.0,
                    fact: {
                        heading: "Universal Metric & Binary Standard",
                        body: "Harappan weights were remarkably accurate cubical stones of polished chert. They followed a binary system (1, 2, 4, 8, 16, 32, 64) for small trade and a decimal system for bulk commodities across a distance of 1,500 km!",
                        rewardXP: 35
                    }
                },
                {
                    id: "pashupati_decipher",
                    title: "Decipher Pashupati Seal Pictographs",
                    hint: "Reach the acropolis inner sanctum pedestal on the high citadel terrace.",
                    interactPrompt: "Transcribe Harappan Glyphs",
                    pos: { x: 8, z: 20 },
                    radius: 3.2,
                    fact: {
                        heading: "The Undeciphered Harappan Script & Pashupati",
                        body: "The famous steatite seal depicts a horned three-faced figure seated in yogic posture surrounded by an elephant, tiger, rhinoceros, and buffalo. The inscription above contains ~400 distinct signs written right-to-left, representing one of archaeology's greatest unsolved mysteries.",
                        rewardXP: 35
                    }
                }
            ]
        }
    ],

    // ------------------------------------------------------------------------
    // HISTORICAL DISCOVERIES & COLLECTIBLE RELICS IN 3D WORLD
    // ------------------------------------------------------------------------
    relics: [
        {
            id: "priest_king",
            name: "Priest-King Steatite Bust",
            era: "c. 2000 BCE",
            material: "Soapstone (Steatite)",
            significance: "Sculpted with a trefoil-patterned shawl, headband fillet with circular medallion, and trimmed beard. Highlights refined elite Harappan ceremonial attire.",
            xp: 20
        },
        {
            id: "dancing_girl",
            name: "Dancing Girl Bronze Statuette",
            era: "c. 2500 BCE",
            material: "Cast Bronze (Lost-Wax Method)",
            significance: "10.5 cm figurine standing in a dynamic contrapposto posture with 25 bangles on her left arm. Demonstrates mastery of metallurgy 4,500 years ago.",
            xp: 20
        },
        {
            id: "terracotta_bull_cart",
            name: "Terracotta Toy Cart with Zebu Bull",
            era: "c. 2300 BCE",
            material: "Kiln-Fired Terracotta",
            significance: "Proves that wheeled transport with draft oxen was used daily for agricultural haulage from fields into civic granaries.",
            xp: 20
        },
        {
            id: "steatite_seal_unicorn",
            name: "Unicorn Steatite Seal & Boss",
            era: "c. 2600–1900 BCE",
            material: "Glazed Carved Steatite",
            significance: "The single-horned mythical bull is the most prevalent motif on Indus seals, often accompanied by a sacred feeding stand or incense brazier.",
            xp: 20
        }
    ],

    // ------------------------------------------------------------------------
    // EDUCATIONAL POST-GAME QUIZ (6 QUESTIONS WITH EDUCATIONAL EXPLANATIONS)
    // ------------------------------------------------------------------------
    quizQuestions: [
        {
            id: "q1",
            question: "What standard mathematical ratio was used for Harappan burnt bricks across all cities?",
            options: [
                "1 : 2 : 4 (Thickness : Width : Length)",
                "1 : 3 : 5 (Uniform Pyramid Ratio)",
                "2 : 3 : 6 (Modular Roman Ratio)",
                "1 : 1 : 2 (Square Block Ratio)"
            ],
            correct: 0,
            explanation: "Harappan burnt bricks strictly adhered to a 1:2:4 ratio (typically 7 x 14 x 28 cm) from Mohenjo-daro in Sindh to Kalibangan in Rajasthan, ensuring structural interlocking strength."
        },
        {
            id: "q2",
            question: "How was the floor and walls of the Great Bath made completely watertight?",
            options: [
                "Coated with melted copper sheets",
                "Sealed with gypsum mortar and a thick layer of natural bitumen (tar)",
                "Built using glazed Chinese porcelain tiles",
                "Covered in crushed river seashells and cement"
            ],
            correct: 1,
            explanation: "Excavations revealed bricks laid on edge with gypsum mortar, backed by a 3 cm waterproof barrier of bitumen (natural asphalt), making it the oldest known synthetic water reservoir."
        },
        {
            id: "q3",
            question: "What unique maritime civil engineering feature made Lothal famous throughout the ancient world?",
            options: [
                "A natural deep-water coral lagoon",
                "The world's earliest engineered tidal dockyard with an inlet channel and sluice gate",
                "A lighthouse powered by mirror reflection",
                "An underwater stone breakwater tunnel"
            ],
            correct: 1,
            explanation: "Lothal engineers constructed a 214m x 36m brick basin connected to the Gulf of Khambhat. Incoming tides filled the dock, and a wooden sluice gate locked the water inside so ships could unload cargo during low tide."
        },
        {
            id: "q4",
            question: "Which high-value gemstone was industrially processed in Lothal and exported to royal Mesopotamia?",
            options: [
                "Burmese Green Jade",
                "High-temperature fired Red Carnelian beads",
                "Sri Lankan Sapphires",
                "Persian Turquoise"
            ],
            correct: 1,
            explanation: "Lothal was the ancient world's premier bead factory. Raw agate was heated in kilns to turn carnelian into an intense crimson hue, then drilled with specialized hard chert bits for export to Sumer and Akkad."
        },
        {
            id: "q5",
            question: "How did the Great Granary at Mohenjo-daro protect grain from humidity and rot?",
            options: [
                "By burning incense charcoal under the floor",
                "By storing grain inside sealed ceramic amphorae",
                "By building raised brick podiums with crisscrossing air ducts for ventilation",
                "By freezing grain in underground ice wells"
            ],
            correct: 2,
            explanation: "The granary rested on a massive brick foundation with narrow ventilation channels (air ducts) running under the wooden floors, ensuring cross-ventilation against humid river vapors."
        },
        {
            id: "q6",
            question: "What mathematical system was used by Indus merchants for small precision balance weights?",
            options: [
                "Strictly decimal system (multiples of 10)",
                "Binary progression: 1, 2, 4, 8, 16, 32, 64...",
                "Sexagesimal system (base 60)",
                "Duodecimal system (base 12)"
            ],
            correct: 1,
            explanation: "Harappan weights made of polished chert used a binary system (1, 2, 4, 8, 16, 32...) for measuring precious metals and spices, shifting to decimal divisions for large commodity grain trading."
        }
    ],

    // ------------------------------------------------------------------------
    // COMPREHENSIVE HISTORICAL SUMMARY (POST-GAME STUDY)
    // ------------------------------------------------------------------------
    summary: {
        title: "Historical Summary: Indus Valley (Harappan) Civilization",
        periodText: "c. 2600 – 1900 BCE (Mature Urban Phase)",
        whatYouExperienced: "You walked the grid-pattern streets of Mohenjo-daro and Lothal, operated the world's first tidal dockyard sluice gate, standardized binary chert weights, examined bitumen waterproofing on the Great Bath, and inspected the moisture-proof ventilation of the Great Granary.",
        keyPillars: [
            {
                title: "1. Urban Planning & Sanitation",
                desc: "Streets laid out on strict north-south and east-west cardinal grids. Covered masonry drains beneath streets with soak-traps, domestic private bathrooms in multi-story brick houses, and public hygiene unrivaled until 2,000 years later in Rome."
            },
            {
                title: "2. Maritime Commerce & Lothal Port",
                desc: "Lothal operated as the principal maritime gate of ancient Meluhha (the Indus region in Mesopotamian cuneiform records). Ships carried etched carnelian, lapis lazuli, ivory comb crafts, copper, and cotton textiles across the Arabian Sea."
            },
            {
                title: "3. Standardization & Administration",
                desc: "Universal brick ratios (1:2:4), standardized cubic chert weights, and uniform town planning across 1.5 million square kilometers indicate centralized civic municipal governance, peaceful civic order, and sophisticated trade regulations."
            }
        ],
        timeline: [
            { date: "c. 7000 BCE", event: "Neolithic farming and early cattle domestication at Mehrgarh, Balochistan." },
            { date: "c. 3300 – 2600 BCE", event: "Early Harappan Phase: Development of village settlements, early kilns, and fortification walls." },
            { date: "c. 2600 – 1900 BCE", event: "Mature Harappan Phase: Apex of planned cities (Harappa, Mohenjo-daro, Lothal, Dholavira, Rakhigarhi)." },
            { date: "c. 2350 BCE", event: "Peak international maritime trade with Sargon of Akkad and Sumerian ports (Dilmun, Magan, Meluhha)." },
            { date: "c. 1900 – 1300 BCE", event: "Late Harappan Phase: Gradual de-urbanization driven by climate shifts, Saraswati river drying, and monsoon pattern changes." }
        ]
    },

    // ------------------------------------------------------------------------
    // LEARNING ANALYSIS (OUTCOMES & RECOMMENDATIONS)
    // ------------------------------------------------------------------------
    learningAnalysis: {
        topicsMastered: [
            "Bronze Age Urban Grid Planning & burnt brick geometry (1:2:4 ratio)",
            "World's first recorded municipal covered drainage & domestic hygiene",
            "Gypsum-bitumen hydraulic waterproofing in the Great Bath",
            "Lothal tidal dockyard engineering & Arabian Sea maritime trade",
            "Binary chert weight measurement & steatite unicorn seal bureaucracy",
            "Air-duct ventilation and grain preservation in the Citadel Granary"
        ],
        nextRecommendations: [
            {
                era: "maurya",
                title: "Maurya Empire (c. 322 – 185 BCE)",
                reason: "Discover how the Second Urbanization in the Gangetic plains gave birth to Emperor Ashoka's pan-Indian empire and monumental stone edicts."
            },
            {
                era: "chola",
                title: "Chola Dynasty & Imperial Navy (c. 1010 CE)",
                reason: "Explore how ancient Indian maritime supremacy evolved from Lothal into Rajendra Chola's trans-oceanic armada across the Bay of Bengal."
            }
        ]
    },

    // ------------------------------------------------------------------------
    // INTERACTIVE POP-UP MINI-GAMES CONFIGURATION
    // ------------------------------------------------------------------------
    miniGames: {
        brickGrid: {
            id: "brick_grid",
            title: "Citadel Wall Rebuilding Challenge",
            subtitle: "Interlocking Burnt Bricks in 1:2:4 Mathematical Ratio",
            instructions: "Select and lay 4 standard burnt bricks with gypsum mortar to restore the breach in the western citadel defensive wall.",
            requiredBricks: 4,
            rewardXP: 50,
            rewardCoins: 15,
            badge: "Master Mason"
        },
        bitumenWaterproofing: {
            id: "bitumen_spread",
            title: "Great Bath Hydraulic Waterproofing",
            subtitle: "Natural Asphalt & Gypsum Mortar Application",
            instructions: "Coat all 6 stone floor sectors with boiling natural bitumen tar to achieve a 100% watertight barrier.",
            sectorsCount: 6,
            rewardXP: 50,
            rewardCoins: 15,
            badge: "Hydraulic Engineer"
        },
        scriptDecipher: {
            id: "script_decipher",
            title: "Harappan Script Deciphering Chamber",
            subtitle: "Identify Ancient Pictographic Symbols & Merchant Seals",
            instructions: "Match the 4 iconic Harappan steatite seals with their historically verified archaeological designations.",
            puzzles: [
                {
                    glyph: "🦄",
                    sealName: "Single-Horned Bull (Unicorn) Seal",
                    options: [
                        "Royal Maritime Customs & Merchant Identity",
                        "Military Siege Banner",
                        "Astronomy Star Constellation",
                        "Royal Tomb Epitaph"
                    ],
                    correct: 0,
                    fact: "The single-horned mythical bull is the most prevalent motif on Harappan seals, symbolizing elite mercantile guilds and official port clearance."
                },
                {
                    glyph: "🧘",
                    sealName: "Pashupati Seal (Proto-Shiva)",
                    options: [
                        "War General giving command",
                        "Lord of Animals seated in Yogic Posture",
                        "Rice Harvest Merchant",
                        "Astronomer mapping eclipse"
                    ],
                    correct: 1,
                    fact: "Depicts a horned deity in dhyana yoga posture surrounded by an elephant, tiger, rhinoceros, and buffalo—representing early Indian spiritual asceticism."
                },
                {
                    glyph: "🐟",
                    sealName: "Fish Sign (Matsya Glyph)",
                    options: [
                        "Celestial Star & River Maritime Deity",
                        "Tax on grain flour",
                        "Archery unit regiment",
                        "Pottery kiln temperature"
                    ],
                    correct: 0,
                    fact: "Dravidian and Vedic linguistic hypotheses suggest the fish sign was a rebus for 'meen' (both fish and shining celestial star)."
                },
                {
                    glyph: "🌿",
                    sealName: "Peepal (Sacred Fig) Tree Glyph",
                    options: [
                        "Cotton textile export weight",
                        "Sacred Tree of Life & Forest Spirit Deity",
                        "Copper mine boundary",
                        "Bronze sword armory"
                    ],
                    correct: 1,
                    fact: "Peepal leaves (Ficus religiosa) are prominently depicted on seals and painted pottery, indicating deep reverence for nature and continuous cultural sanctity across 4,500 years."
                }
            ],
            rewardXP: 75,
            rewardCoins: 20,
            badge: "Harappan Epigraphist"
        }
    }
};

