/**
 * ============================================================================
 * BHARAT TIME ODYSSEY — 3D HISTORICAL RUNNER DATA & ERA CONFIGURATIONS
 * "Run Through India's Millennia — From Indus Valley to Modern India"
 * ============================================================================
 */

window.BHARAT_RUNNER_DATA = {
    // Game balance constants
    CONFIG: {
        INITIAL_SPEED: 18.0,
        MAX_SPEED: 38.0,
        SPEED_INCREMENT_PER_ERA: 2.0,
        LANE_WIDTH: 2.6,
        SEGMENT_LENGTH: 32.0,
        VISIBLE_SEGMENTS: 9,
        GRAVITY: -38.0,
        JUMP_VELOCITY: 14.5,
        SLIDE_DURATION: 0.85, // seconds
        METER_SCALE: 2.5,     // units to meters
        METERS_PER_ERA: 300,  // EXACTLY 300 METERS PER CIVILIZATION
        MAGNET_RADIUS: 14.0,
        POWERUP_DURATION: 8.0 // seconds
    },

    // 9 Chronological Civilizations in User's Exact Sequence:
    // 1. Indus Valley (0-300m)
    // 2. Maurya Empire (300-600m)
    // 3. Gupta Period (600-900m)
    // 4. Chola Power (900-1200m)
    // 5. Delhi Sultanate (1200-1500m)
    // 6. Vijayanagar Empire (1500-1800m)
    // 7. Mughal Empire (1800-2100m)
    // 8. Maratha Power (2100-2400m)
    // 9. Modern India (2400m+)
    ERAS: [
        // 1. INDUS VALLEY CIVILIZATION (0m – 300m)
        {
            id: 'indus',
            level: 1,
            milestoneMeters: 0,
            nameEn: 'Indus Valley Civilization',
            nameHi: 'सिंधु घाटी सभ्यता',
            period: 'c. 2600 – 1900 BCE (Bronze Age)',
            themeColor: '#d97746',
            skyTop: '#4a2810',
            skyBottom: '#d99864',
            fogColor: '#c98a58',
            ambientLight: 0xffdfb8,
            dirLight: 0xffeedd,
            
            // Real Image Backgrounds (3 Distinct Authentic Historical Landmarks)
            realBackgroundImages: [
                {
                    titleEn: 'Mohenjo-daro Great Bath & Citadel',
                    titleHi: 'मोहनजोदड़ो का विशाल स्नानागार एवं दुर्ग',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Mohenjo-daro_ruins.jpg/1200px-Mohenjo-daro_ruins.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mohenjo-daro.jpg?width=1200',
                    landmark: 'Mohenjo-daro Citadel & Great Bath'
                },
                {
                    titleEn: 'Harappan Kiln-Brick Streets & Granary',
                    titleHi: 'हड़प्पा की पकी ईंटों की सड़कें एवं विशाल अन्नागार',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Harappa_excavations.jpg/1200px-Harappa_excavations.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Harappa_granary.jpg?width=1200',
                    landmark: 'Harappa Grid Streets & Municipal Drains'
                },
                {
                    titleEn: 'Lothal Ancient Tidal Dockyard & Maritime Port',
                    titleHi: 'लोथल का विश्व-प्राचीन गोदीबाड़ा एवं बंदरगाह',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Lothal_dockyard.jpg/1200px-Lothal_dockyard.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lothal_dock.jpg?width=1200',
                    landmark: 'Lothal Tidal Dock & Bead Factory'
                }
            ],
            realBackgroundImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Mohenjo-daro_ruins.jpg/1200px-Mohenjo-daro_ruins.jpg',
            realBackgroundFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mohenjo-daro.jpg?width=1200',

            // Roadside Milestone Sign Board (Zero Hindrance)
            signboard: {
                titleEn: 'ENTERING INDUS VALLEY',
                titleHi: 'सिंधु घाटी सभ्यता में प्रवेश',
                period: 'c. 2600 – 1900 BCE',
                landmark: 'Mohenjo-daro Citadel • Great Bath • Grid Streets',
                icon: '🏺',
                boardColor: '#9a3412',
                textColor: '#fef08a'
            },

            // Authentic Historical Road Elements
            road: {
                type: 'baked_terracotta_brick',
                titleEn: 'Kiln-Fired Harappan Mud-Brick Street',
                titleHi: 'पकी ईंटों की हड़प्पा कालीन सड़कें',
                descEn: 'Standard 1:2:4 ratio baked terracotta bricks laid in interlocking bonds with covered drainage canals and clay curbs.',
                baseColor: '#b4532a',
                brickColor: '#9c3f1b',
                mortarColor: '#78350f',
                curbColor: '#854d0e',
                hasSideDrains: true,
                drainColor: '#5c2b0c',
                sidewalkItem: 'indus_pithos'
            },

            // Dynamic Historical Costume
            costume: {
                titleEn: 'Harappan Artisan Attire',
                titleHi: 'हड़प्पा कालीन वस्त्र',
                dhotiColor: '#c25e2e',
                sashColor: '#d97706',
                skinColor: '#a16207',
                hairColor: '#1c1917',
                headwear: 'headband',
                headwearColor: '#e0a96d',
                ornamentColor: '#b45309',
                hasChestSash: true,
                shoesColor: '#78350f'
            },

            // Period Obstacles
            obstacles: [
                {
                    type: 'jump',
                    name: 'Harappan Kiln Brick Wall',
                    nameHi: 'पकी ईंटों की टूटी दीवार',
                    model: 'brick_wall',
                    height: 1.1,
                    width: 2.2,
                    color: '#9a3412'
                },
                {
                    type: 'slide',
                    name: 'Low Bullock Cart Axle',
                    nameHi: 'बैलगाड़ी का निचला धुरा',
                    model: 'wooden_cart_beam',
                    clearanceHeight: 1.5,
                    color: '#713f12'
                },
                {
                    type: 'dodge',
                    name: 'Massive Grain Pithos Jar',
                    nameHi: 'अन्न भंडारण का बड़ा मटका',
                    model: 'grain_jar',
                    height: 1.8,
                    color: '#c2410c'
                }
            ],

            coin: {
                name: 'Harappan Steatite / Copper Token',
                color: '#ca8a04',
                emblem: '🐂'
            },

            factoidEn: 'Harappan streets were built on a strict cardinal grid with the world’s earliest covered municipal drainage system!',
            factoidHi: 'हड़प्पा की सड़कें ग्रिड प्रणाली पर बनी थीं और उनमें विश्व की पहली ढकी हुई जल निकासी व्यवस्था थी।'
        },

        // 2. MAURYA EMPIRE (300m – 600m)
        {
            id: 'maurya',
            level: 2,
            milestoneMeters: 300,
            nameEn: 'Maurya Empire',
            nameHi: 'मौर्य साम्राज्य',
            period: 'c. 322 – 185 BCE (Iron Age / Imperial)',
            themeColor: '#eab308',
            skyTop: '#1e3a8a',
            skyBottom: '#ca8a04',
            fogColor: '#b47e24',
            ambientLight: 0xffecc4,
            dirLight: 0xfff6dd,

            // Real Image Backgrounds (3 Distinct Authentic Historical Landmarks)
            realBackgroundImages: [
                {
                    titleEn: 'Sarnath Lion Capital of Emperor Ashoka',
                    titleHi: 'सम्राट अशोक का सारनाथ सिंह चतुर्मुख स्तंभ',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Sarnath_Lion_Capital_of_Ashoka.jpg/1200px-Sarnath_Lion_Capital_of_Ashoka.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sarnath_capital.jpg?width=1200',
                    landmark: 'Sarnath Ashoka Pillar & Dharmachakra'
                },
                {
                    titleEn: 'Sanchi Great Stupa & Torana Gateway',
                    titleHi: 'सांची का महान स्तूप एवं नक्काशीदार तोरण द्वार',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Great_Stupa_at_Sanchi_-_Eastern_Gateway.jpg/1200px-Great_Stupa_at_Sanchi_-_Eastern_Gateway.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sanchi_Stupa.jpg?width=1200',
                    landmark: 'Sanchi Stupa & UNESCO Torana Gate'
                },
                {
                    titleEn: 'Ashokan Rock Inscription & Barabar Caves',
                    titleHi: 'अशोक के चतुर्दश शिलालेख एवं बराबर गुफाएं',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Ashoka_Edicts_Rock_Inscription.jpg/1200px-Ashoka_Edicts_Rock_Inscription.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Barabar_caves.jpg?width=1200',
                    landmark: 'Imperial Edicts & Polished Granite Caves'
                }
            ],
            realBackgroundImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Sarnath_Lion_Capital_of_Ashoka.jpg/1200px-Sarnath_Lion_Capital_of_Ashoka.jpg',
            realBackgroundFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sarnath_capital.jpg?width=1200',

            // Roadside Milestone Sign Board (Zero Hindrance)
            signboard: {
                titleEn: 'ENTERING MAURYA EMPIRE',
                titleHi: 'मौर्य साम्राज्य में प्रवेश',
                period: 'c. 322 – 185 BCE',
                landmark: 'Imperial Grand Highway • Sanchi Stupa • Pataliputra',
                icon: '🦁',
                boardColor: '#b45309',
                textColor: '#fef08a'
            },

            road: {
                type: 'chunar_sandstone',
                titleEn: 'Imperial Royal Highway (Uttarapatha)',
                titleHi: 'उत्तरापथ - शाही बलुआ पत्थर राजमार्ग',
                descEn: 'Polished Chunar sandstone megalithic flagstones flanked by Ashokan monolithic lion pillars and royal stone markers.',
                baseColor: '#d97706',
                brickColor: '#b45309',
                mortarColor: '#78350f',
                curbColor: '#f59e0b',
                hasSideDrains: false,
                sidewalkItem: 'ashoka_pillar'
            },

            costume: {
                titleEn: 'Mauryan Royal Angavastram',
                titleHi: 'मौर्य शाही अंगवस्त्र एवं पगड़ी',
                dhotiColor: '#fef08a',
                sashColor: '#ca8a04',
                skinColor: '#a16207',
                hairColor: '#1c1917',
                headwear: 'maurya_pagdi',
                headwearColor: '#eab308',
                ornamentColor: '#fbbf24',
                hasChestSash: true,
                shoesColor: '#451a03'
            },

            obstacles: [
                {
                    type: 'jump',
                    name: 'Royal Chariot Barricade',
                    nameHi: 'शाही युद्ध रथ का अवरोध',
                    model: 'war_chariot',
                    height: 1.2,
                    width: 2.3,
                    color: '#854d0e'
                },
                {
                    type: 'slide',
                    name: 'Lowered Imperial Spears',
                    nameHi: 'मौर्य सैनिकों के झुके भाले',
                    model: 'spear_rack',
                    clearanceHeight: 1.55,
                    color: '#ca8a04'
                },
                {
                    type: 'dodge',
                    name: 'Ashokan Edict Sandstone Block',
                    nameHi: 'सम्राट अशोक का शिलालेख स्तंभ',
                    model: 'sandstone_stele',
                    height: 2.1,
                    color: '#b45309'
                }
            ],

            coin: {
                name: 'Silver Punch-Marked Karshapana',
                color: '#e2e8f0',
                emblem: '☸️'
            },

            factoidEn: 'Emperor Ashoka constructed the grand royal highway (precursor of the Grand Trunk Road) lined with banyan trees and water wells.',
            factoidHi: 'सम्राट अशोक ने विशाल उत्तरापथ राजमार्ग का निर्माण कराया जिसके किनारों पर फलदार वृक्ष और कुएं बनवाए गए थे।'
        },

        // 3. GUPTA PERIOD (600m – 900m)
        {
            id: 'gupta',
            level: 3,
            milestoneMeters: 600,
            nameEn: 'Gupta Period',
            nameHi: 'गुप्त काल - स्वर्ण युग',
            period: 'c. 320 – 550 CE (Classical Golden Age)',
            themeColor: '#f59e0b',
            skyTop: '#312e81',
            skyBottom: '#f59e0b',
            fogColor: '#d97706',
            ambientLight: 0xfff0c2,
            dirLight: 0xffffff,

            // Real Image Backgrounds (3 Distinct Authentic Historical Landmarks)
            realBackgroundImages: [
                {
                    titleEn: 'Nalanda Mahavihara Ancient International University',
                    titleHi: 'नालंदा महाविहार - विश्व का प्राचीनतम अंतर्राष्ट्रीय विश्वविद्यालय',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Nalanda_ruins.jpg/1200px-Nalanda_ruins.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Udayagiri_Caves_1.jpg?width=1200',
                    landmark: 'Nalanda Mahavihara Stupa & Monasteries'
                },
                {
                    titleEn: 'Ajanta Caves Monastic Architecture & Frescoes',
                    titleHi: 'अजंता गुफाएं - शास्त्रीय बौद्ध वास्तुकला एवं भित्तिचित्र',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Ajanta_Caves_panorama.jpg/1200px-Ajanta_Caves_panorama.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ajanta_cave_1.jpg?width=1200',
                    landmark: 'Ajanta Monolithic Rock Caves & Chaityas'
                },
                {
                    titleEn: 'Dashavatara Temple Deogarh & Rustless Iron Pillar',
                    titleHi: 'देवगढ़ का दशावतार मंदिर एवं दिल्ली का लौह स्तंभ',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Deogarh_Dashavatara_Temple.jpg/1200px-Deogarh_Dashavatara_Temple.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Iron_Pillar_Delhi.jpg?width=1200',
                    landmark: 'Panchayatana Temple & Metallurgical Wonder'
                }
            ],
            realBackgroundImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Nalanda_ruins.jpg/1200px-Nalanda_ruins.jpg',
            realBackgroundFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Udayagiri_Caves_1.jpg?width=1200',

            signboard: {
                titleEn: 'ENTERING GUPTA PERIOD',
                titleHi: 'गुप्त स्वर्ण युग में प्रवेश',
                period: 'c. 320 – 550 CE',
                landmark: 'Nalanda International University • Rustless Iron Pillar',
                icon: '👑',
                boardColor: '#d97706',
                textColor: '#ffffff'
            },

            road: {
                type: 'carved_marble_lotus',
                titleEn: 'Polished Makrana Marble & Temple Pavement',
                titleHi: 'उत्कीर्ण संगमरमर एवं मंदिर मार्ग',
                descEn: 'Paved Makrana limestone and marble slabs with carved lotus rosette borders and golden stambha lamp posts.',
                baseColor: '#e2e8f0',
                brickColor: '#cbd5e1',
                mortarColor: '#94a3b8',
                curbColor: '#f59e0b',
                hasSideDrains: false,
                sidewalkItem: 'golden_lamp_stambha'
            },

            costume: {
                titleEn: 'Gupta Silk Pitambara & Golden Mukut',
                titleHi: 'पीताम्बर रेशम एवं स्वर्णिम मुकुट',
                dhotiColor: '#fde047',
                sashColor: '#f97316',
                skinColor: '#a16207',
                hairColor: '#1c1917',
                headwear: 'gupta_mukut',
                headwearColor: '#eab308',
                ornamentColor: '#fef08a',
                hasChestSash: true,
                shoesColor: '#78350f'
            },

            obstacles: [
                {
                    type: 'jump',
                    name: 'Carved Sanskrit Edict Slab',
                    nameHi: 'संस्कृत शिलालेख का शिलापट्ट',
                    model: 'stone_slab',
                    height: 1.15,
                    width: 2.2,
                    color: '#94a3b8'
                },
                {
                    type: 'slide',
                    name: 'Temple Torana Floral Garland',
                    nameHi: 'तोरण द्वार की लटकती पुष्पमाला',
                    model: 'torana_arch',
                    clearanceHeight: 1.5,
                    color: '#f59e0b'
                },
                {
                    type: 'dodge',
                    name: 'Ornate Golden Treasure Vessel',
                    nameHi: 'स्वर्ण कलश एवं रत्न मंजूषा',
                    model: 'treasure_urn',
                    height: 1.9,
                    color: '#eab308'
                }
            ],

            coin: {
                name: 'Gupta Gold Dinar (Chandragupta / Samudragupta)',
                color: '#fbbf24',
                emblem: '👑'
            },

            factoidEn: 'During the Gupta Golden Age, zero and decimal numbers were formalized by Aryabhata and the rustless Iron Pillar of Delhi was forged!',
            factoidHi: 'गुप्त काल में आर्यभट ने शून्य और दशमलव प्रणाली का प्रतिपादन किया और कभी न जंग खाने वाला लौह स्तंभ बना!'
        },

        // 4. CHOLA POWER (900m – 1200m)
        {
            id: 'chola',
            level: 4,
            milestoneMeters: 900,
            nameEn: 'Chola Power',
            nameHi: 'चोल साम्राज्य - सागर स्वामी',
            period: 'c. 850 – 1200 CE (Medieval Maritime Zenith)',
            themeColor: '#0ea5e9',
            skyTop: '#0c4a6e',
            skyBottom: '#38bdf8',
            fogColor: '#0369a1',
            ambientLight: 0xddf4ff,
            dirLight: 0xffffff,

            // Real Image Backgrounds (3 Distinct Authentic Historical Landmarks)
            realBackgroundImages: [
                {
                    titleEn: 'Brihadisvara Temple Grand 216-ft Granite Vimana',
                    titleHi: 'तंजौर का बृहदीश्वर मंदिर - 216 फीट ऊंचा ग्रेनाइट विमान',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Thanjavur_Brihadisvara_temple_Vimana.jpg/1200px-Thanjavur_Brihadisvara_temple_Vimana.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brihadisvara_Temple,_Thanjavur.jpg?width=1200',
                    landmark: 'Thanjavur Brihadisvara 80-tonne Kumbam'
                },
                {
                    titleEn: 'Gangaikonda Cholapuram Imperial Temple',
                    titleHi: 'गंगैकोंडचोलपुरम का शाही राजराजेश्वर मंदिर',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Gangaikonda_Cholapuram_Temple_Front.jpg/1200px-Gangaikonda_Cholapuram_Temple_Front.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gangaikonda_temple.jpg?width=1200',
                    landmark: 'Rajendra Chola Temple & Kaveri Canals'
                },
                {
                    titleEn: 'Airavatesvara Temple & Chola Maritime Fleet',
                    titleHi: 'दारासुरम ऐरावतेश्वर मंदिर एवं चोल नौसेना पोत',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Airavatesvara_temple_front_view.jpg/1200px-Airavatesvara_temple_front_view.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Airavatesvara_Temple.jpg?width=1200',
                    landmark: 'Airavatesvara Chariot & Bronze Nataraja'
                }
            ],
            realBackgroundImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Thanjavur_Brihadisvara_temple_Vimana.jpg/1200px-Thanjavur_Brihadisvara_temple_Vimana.jpg',
            realBackgroundFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brihadisvara_Temple,_Thanjavur.jpg?width=1200',

            signboard: {
                titleEn: 'ENTERING CHOLA POWER',
                titleHi: 'चोल साम्राज्य में प्रवेश',
                period: 'c. 850 – 1200 CE',
                landmark: '216-ft Brihadisvara Vimana • Kaveri Eri • Maritime Fleet',
                icon: '🚢',
                boardColor: '#0369a1',
                textColor: '#fef08a'
            },

            road: {
                type: 'granite_temple_slabs',
                titleEn: 'Monolithic Granite Temple Processional Way',
                titleHi: 'तंजावुर बृहदीश्वर विशाल ग्रेनाइट मार्ग',
                descEn: 'Heavy interlocking gray granite flagstones flanked by Kaveri stone water conduits and bronze temple bell posts.',
                baseColor: '#64748b',
                brickColor: '#475569',
                mortarColor: '#334155',
                curbColor: '#0284c7',
                hasSideDrains: true,
                drainColor: '#0369a1',
                sidewalkItem: 'chola_bronze_bell'
            },

            costume: {
                titleEn: 'Chola Royal Veshti & Angavastram',
                titleHi: 'चोल रेशमी वेष्टि एवं रुद्राक्ष माला',
                dhotiColor: '#f8fafc',
                sashColor: '#dc2626',
                skinColor: '#92400e',
                hairColor: '#1c1917',
                headwear: 'chola_kondai',
                headwearColor: '#f59e0b',
                ornamentColor: '#b91c1c',
                hasChestSash: true,
                shoesColor: '#451a03'
            },

            obstacles: [
                {
                    type: 'jump',
                    name: 'Granite Nandi Sacred Stone',
                    nameHi: 'नंदीश्वर की अखंड ग्रेनाइट प्रतिमा',
                    model: 'nandi_stone',
                    height: 1.25,
                    width: 2.2,
                    color: '#475569'
                },
                {
                    type: 'slide',
                    name: 'Bronze Temple Bell Crossbeam',
                    nameHi: 'मंदिर की कांस्य घंटियों का निचला बीम',
                    model: 'bell_beam',
                    clearanceHeight: 1.55,
                    color: '#d97706'
                },
                {
                    type: 'dodge',
                    name: 'Maritime Fleet Spice Cargo Crate',
                    nameHi: 'नौसेना के मसालों का विशाल संदूक',
                    model: 'maritime_crate',
                    height: 1.95,
                    color: '#78350f'
                }
            ],

            coin: {
                name: 'Imperial Chola Gold Kasu (Tiger Crest)',
                color: '#f59e0b',
                emblem: '🐅'
            },

            factoidEn: 'The Cholas commanded the mightiest blue-water navy of medieval Asia, crossing the Bay of Bengal to trade with Sri Vijaya and China!',
            factoidHi: 'चोलों के पास मध्यकालीन एशिया की सबसे शक्तिशाली नौसेना थी जिसने बंगाल की खाड़ी पार कर दक्षिण-पूर्व एशिया तक प्रभाव स्थापित किया!'
        },

        // 5. DELHI SULTANATE (1200m – 1500m)
        {
            id: 'delhi_sultanate',
            level: 5,
            milestoneMeters: 1200,
            nameEn: 'Delhi Sultanate',
            nameHi: 'दिल्ली सल्तनत',
            period: 'c. 1206 – 1526 CE (Indo-Islamic Citadel)',
            themeColor: '#059669',
            skyTop: '#064e3b',
            skyBottom: '#10b981',
            fogColor: '#047857',
            ambientLight: 0xecfdf5,
            dirLight: 0xffffff,

            // Real Image Backgrounds (3 Distinct Authentic Historical Landmarks)
            realBackgroundImages: [
                {
                    titleEn: 'Qutb Minar 72.5m Fluted Sandstone Minaret',
                    titleHi: 'कुतुब मीनार - 72.5 मीटर ऊंची नक्काशीदार मीनार',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Qutb_Minar_Delhi_India.jpg/1200px-Qutb_Minar_Delhi_India.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Qutb_Minar_01.jpg?width=1200',
                    landmark: 'Qutb Complex & Rustless Iron Pillar'
                },
                {
                    titleEn: 'Alai Darwaza Red Sandstone Horseshoe Arches',
                    titleHi: 'अलाई दरवाजा - लाल बलुआ पत्थर के उत्कृष्ट मेहराब',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Alai_Darwaza_entrance_arches.jpg/1200px-Alai_Darwaza_entrance_arches.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Alai_Darwaza.jpg?width=1200',
                    landmark: 'Sultanate Horseshoe Arches & Arabic Inscriptions'
                },
                {
                    titleEn: 'Tughlaqabad Fort Massive Stone Ramparts',
                    titleHi: 'तुगलकाबाद किला - अभेद्य पाषाण प्राचीर एवं परकोटा',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Tughlaqabad_Fort_ramparts.jpg/1200px-Tughlaqabad_Fort_ramparts.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tughlaqabad_fort.jpg?width=1200',
                    landmark: 'Tughlaq Stone Bastions & Citadel'
                }
            ],
            realBackgroundImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Qutb_Minar_Delhi_India.jpg/1200px-Qutb_Minar_Delhi_India.jpg',
            realBackgroundFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Qutb_Minar_01.jpg?width=1200',

            signboard: {
                titleEn: 'ENTERING DELHI SULTANATE',
                titleHi: 'दिल्ली सल्तनत में प्रवेश',
                period: 'c. 1206 – 1526 CE',
                landmark: '72.5m Fluted Qutb Minar • Alai Darwaza True Arches',
                icon: '🕌',
                boardColor: '#065f46',
                textColor: '#fef08a'
            },

            road: {
                type: 'sultanate_red_stone',
                titleEn: 'Mehrauli Sandstone Citadel Highway',
                titleHi: 'महरौली लाल बलुआ पत्थर सुल्तानी मार्ग',
                descEn: 'Chiseled red sandstone blocks with arched borders and defensive stone battlements.',
                baseColor: '#991b1b',
                brickColor: '#7f1d1d',
                mortarColor: '#450a0a',
                curbColor: '#f59e0b',
                hasSideDrains: true,
                drainColor: '#1e293b',
                sidewalkItem: 'sultanate_minar_post'
            },

            costume: {
                titleEn: 'Sultanate Silk Robe & Dastar Turban',
                titleHi: 'सल्तनत रेशमी चोगा एवं दस्तार',
                dhotiColor: '#065f46',
                sashColor: '#d97706',
                skinColor: '#9a3412',
                hairColor: '#0f172a',
                headwear: 'sultanate_dastar',
                headwearColor: '#047857',
                ornamentColor: '#fbbf24',
                hasChestSash: true,
                shoesColor: '#78350f'
            },

            obstacles: [
                {
                    type: 'jump',
                    name: 'Sultanate Defense Cannon',
                    nameHi: 'सल्तनत की रक्षा तोप',
                    model: 'bronze_cannon',
                    height: 1.2,
                    width: 2.2,
                    color: '#78350f'
                },
                {
                    type: 'slide',
                    name: 'Spiked Fort Portcullis Gate',
                    nameHi: 'लोहे का नुकीला फाटक',
                    model: 'portcullis_gate',
                    clearanceHeight: 1.6,
                    color: '#334155'
                },
                {
                    type: 'dodge',
                    name: 'Mehrauli Sandstone Stele',
                    nameHi: 'कुव्वत-उल-इस्लाम शिलालेख',
                    model: 'sandstone_stele',
                    height: 2.1,
                    color: '#991b1b'
                }
            ],

            coin: {
                name: 'Silver Tanka / Copper Jital (Iltutmish / Alauddin)',
                color: '#e2e8f0',
                emblem: '🪙'
            },

            factoidEn: 'The Delhi Sultanate built the 72.5-meter Qutb Minar, the tallest brick minaret in the world, adorned with intricate geometric carvings and calligraphy.',
            factoidHi: 'दिल्ली सल्तनत ने विश्व की सबसे ऊंची 72.5 मीटर ईंट की मीनार कुतुब मीनार का निर्माण कराया।'
        },

        // 6. VIJAYANAGAR EMPIRE (1500m – 1800m)
        {
            id: 'vijayanagara',
            level: 6,
            milestoneMeters: 1500,
            nameEn: 'Vijayanagar Empire',
            nameHi: 'विजयनगर साम्राज्य',
            period: 'c. 1336 – 1646 CE (Hampi Renaissance)',
            themeColor: '#f59e0b',
            skyTop: '#1e1b4b',
            skyBottom: '#f59e0b',
            fogColor: '#d97706',
            ambientLight: 0xffedd5,
            dirLight: 0xffffff,

            // Real Image Backgrounds (3 Distinct Authentic Historical Landmarks)
            realBackgroundImages: [
                {
                    titleEn: 'Hampi Monolithic Stone Chariot (Vittala Temple)',
                    titleHi: 'हम्पी का एकाश्म पाषाण रथ (विट्ठल मंदिर परिसर)',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Stone_Chariot%2C_Hampi.jpg/1200px-Stone_Chariot%2C_Hampi.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hampi_Virupaksha_Temple.jpg?width=1200',
                    landmark: 'Vittala Monolithic Chariot & Garuda Shrine'
                },
                {
                    titleEn: 'Virupaksha Temple 50-Meter Sacred Gopuram',
                    titleHi: 'विरुपाक्ष मंदिर - 50 मीटर ऊंचा भव्य गोपुरम',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Virupaksha_Temple_Hampi_Gopuram.jpg/1200px-Virupaksha_Temple_Hampi_Gopuram.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Virupaksha_Gopura.jpg?width=1200',
                    landmark: 'Sacred Hemakuta Hill & Hampi Bazaar'
                },
                {
                    titleEn: 'Lotus Mahal & Royal Elephant Stables',
                    titleHi: 'कमल महल एवं शाही गजशाला - विजयनगर दरबार',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Lotus_Mahal_Hampi_Enclosure.jpg/1200px-Lotus_Mahal_Hampi_Enclosure.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hampi_Lotus_Mahal.jpg?width=1200',
                    landmark: 'Zenana Enclosure & Indo-Saracenic Pavilions'
                }
            ],
            realBackgroundImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Stone_Chariot%2C_Hampi.jpg/1200px-Stone_Chariot%2C_Hampi.jpg',
            realBackgroundFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hampi_Virupaksha_Temple.jpg?width=1200',

            signboard: {
                titleEn: 'ENTERING VIJAYANAGAR EMPIRE',
                titleHi: 'विजयनगर साम्राज्य में प्रवेश',
                period: 'c. 1336 – 1646 CE',
                landmark: 'Hampi Monolithic Stone Chariot • Virupaksha Gopuram',
                icon: '💎',
                boardColor: '#b45309',
                textColor: '#fef08a'
            },

            road: {
                type: 'hampi_granite_pavement',
                titleEn: 'Hampi Diamond Bazaar & Temple Stone Avenue',
                titleHi: 'हम्पी पाषाण रथ एवं रत्न बाजार मार्ग',
                descEn: 'Carved Hampi granite blocks flanked by monolithic pillars and Tungabhadra water stone channels.',
                baseColor: '#78716c',
                brickColor: '#57534e',
                mortarColor: '#44403c',
                curbColor: '#eab308',
                hasSideDrains: true,
                drainColor: '#0284c7',
                sidewalkItem: 'vijayanagara_chariot_pillar'
            },

            costume: {
                titleEn: 'Vijayanagara Royal Silk Veshti & Kiritam',
                titleHi: 'विजयनगर रेशमी वेष्टि एवं रत्नजड़ित किरीट',
                dhotiColor: '#fef08a',
                sashColor: '#b91c1c',
                skinColor: '#854d0e',
                hairColor: '#1c1917',
                headwear: 'vijayanagara_crown',
                headwearColor: '#f59e0b',
                ornamentColor: '#fbbf24',
                hasChestSash: true,
                shoesColor: '#451a03'
            },

            obstacles: [
                {
                    type: 'jump',
                    name: 'Hampi Carved Granite Pedestal',
                    nameHi: 'हम्पी की नक्काशीदार शिला',
                    model: 'stone_slab',
                    height: 1.2,
                    width: 2.2,
                    color: '#57534e'
                },
                {
                    type: 'slide',
                    name: 'Vittala Temple Musical Stone Beam',
                    nameHi: 'विट्ठल मंदिर का संगीत पाषाण बीम',
                    model: 'bell_beam',
                    clearanceHeight: 1.55,
                    color: '#d97706'
                },
                {
                    type: 'dodge',
                    name: 'Royal War Elephant Monolith',
                    nameHi: 'शाही युद्ध हाथी की पाषाण प्रतिमा',
                    model: 'grain_jar',
                    height: 2.0,
                    color: '#44403c'
                }
            ],

            coin: {
                name: 'Vijayanagara Gold Varaha / Gadyana (Gandaberunda Motif)',
                color: '#fbbf24',
                emblem: '🦅'
            },

            factoidEn: 'The Vijayanagara Empire had one of the world’s wealthiest capitals at Hampi, where ruby, emerald, and diamond merchants traded by the basketful!',
            factoidHi: 'विजयनगर की राजधानी हम्पी विश्व के सबसे धनी नगरों में थी जहाँ सड़कों पर हीरे और मोतियों का व्यापार खुलेआम होता था!'
        },

        // 7. MUGHAL EMPIRE (1800m – 2100m)
        {
            id: 'mughal',
            level: 7,
            milestoneMeters: 1800,
            nameEn: 'Mughal Empire',
            nameHi: 'मुगल साम्राज्य',
            period: 'c. 1526 – 1857 CE (Imperial Grandeur)',
            themeColor: '#10b981',
            skyTop: '#064e3b',
            skyBottom: '#34d399',
            fogColor: '#059669',
            ambientLight: 0xf0fdf4,
            dirLight: 0xfffbeb,

            // Real Image Backgrounds (3 Distinct Authentic Historical Landmarks)
            realBackgroundImages: [
                {
                    titleEn: 'Taj Mahal White Marble Monument of Eternal Wonder',
                    titleHi: 'ताज महल - श्वेत संगमरमर का विश्व-आश्चर्य',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1200px-Taj_Mahal_%28Edited%29.jpeg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Taj_Mahal_in_March_2004.jpg?width=1200',
                    landmark: 'Taj Mahal Marble Dome & Yamuna River'
                },
                {
                    titleEn: 'Agra Fort Red Sandstone Imperial Ramparts',
                    titleHi: 'आगरा किला - लाल बलुआ पत्थर की भव्य शाही प्राचीर',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Agra_Fort_Red_Sandstone_Ramparts.jpg/1200px-Agra_Fort_Red_Sandstone_Ramparts.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Agra_Fort,_Agra.jpg?width=1200',
                    landmark: 'Diwan-i-Aam & Jahangiri Mahal'
                },
                {
                    titleEn: 'Fatehpur Sikri Buland Darwaza Victory Gate',
                    titleHi: 'फतेहपुर सीकरी - 54 मीटर ऊंचा बुलंद दरवाजा',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Buland_Darwaza_Fatehpur_Sikri.jpg/1200px-Buland_Darwaza_Fatehpur_Sikri.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Buland_Darwaza.jpg?width=1200',
                    landmark: 'Buland Darwaza & Jama Masjid Court'
                }
            ],
            realBackgroundImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1200px-Taj_Mahal_%28Edited%29.jpeg',
            realBackgroundFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Agra_Fort,_Agra.jpg?width=1200',

            signboard: {
                titleEn: 'ENTERING MUGHAL EMPIRE',
                titleHi: 'मुगल साम्राज्य में प्रवेश',
                period: 'c. 1526 – 1857 CE',
                landmark: 'Taj Mahal • Agra Fort • Charbagh Waterways',
                icon: '🏰',
                boardColor: '#991b1b',
                textColor: '#ffffff'
            },

            road: {
                type: 'red_sandstone_mosaic',
                titleEn: 'Fatehpur Sikri Red Sandstone Pavement',
                titleHi: 'सिकरी लाल बलुआ पत्थर एवं संगमरमर जाली मार्ग',
                descEn: 'Deep red sandstone blocks inlaid with geometric white marble octagonal Islamic stars, flanked by Charbagh water canals.',
                baseColor: '#b91c1c',
                brickColor: '#991b1b',
                mortarColor: '#7f1d1d',
                curbColor: '#ffffff',
                hasSideDrains: true,
                drainColor: '#0284c7',
                sidewalkItem: 'mughal_cypress'
            },

            costume: {
                titleEn: 'Embroidered Mughal Sherwani & Plumed Turban',
                titleHi: 'कशीदाकारी शेरवानी एवं कलगीदार पगड़ी',
                dhotiColor: '#047857',
                sashColor: '#f59e0b',
                skinColor: '#9a3412',
                hairColor: '#0f172a',
                headwear: 'mughal_turban',
                headwearColor: '#065f46',
                ornamentColor: '#fbbf24',
                hasChestSash: true,
                shoesColor: '#b91c1c'
            },

            obstacles: [
                {
                    type: 'jump',
                    name: 'Heavy Bronze Swivel Cannon',
                    nameHi: 'शाही कांस्य तोप का अवरोध',
                    model: 'bronze_cannon',
                    height: 1.2,
                    width: 2.3,
                    color: '#78350f'
                },
                {
                    type: 'slide',
                    name: 'Lowered Spiked Portcullis Gate',
                    nameHi: 'लोहे का नुकीला किला फाटक',
                    model: 'portcullis_gate',
                    clearanceHeight: 1.6,
                    color: '#334155'
                },
                {
                    type: 'dodge',
                    name: 'Red Sandstone Geometric Jali Screen',
                    nameHi: 'लाल बलुआ पत्थर की नक्काशीदार जाली',
                    model: 'jali_screen',
                    height: 2.2,
                    color: '#991b1b'
                }
            ],

            coin: {
                name: 'Mughal Silver Rupee / Golden Mohur',
                color: '#f8fafc',
                emblem: '✨'
            },

            factoidEn: 'Sher Shah Suri and Emperor Akbar modernized the 2,500 km Grand Trunk Road, planting trees and building Kos Minar distance towers every two miles.',
            factoidHi: 'मुगल काल में 2,500 किमी लंबी ग्रांड ट्रंक रोड को आधुनिक बनाया गया और हर 2 कोस पर दूरी बताने वाली कोस मीनारें बनाई गईं।'
        },

        // 8. MARATHA POWER (2100m – 2400m)
        {
            id: 'maratha',
            level: 8,
            milestoneMeters: 2100,
            nameEn: 'Maratha Power',
            nameHi: 'मराठा साम्राज्य - हिंदवी स्वराज्य',
            period: 'c. 1674 – 1818 CE (Deccan Hill Forts)',
            themeColor: '#f97316',
            skyTop: '#7c2d12',
            skyBottom: '#fb923c',
            fogColor: '#c2410c',
            ambientLight: 0xffedd5,
            dirLight: 0xffeedd,

            // Real Image Backgrounds (3 Distinct Authentic Historical Landmarks)
            realBackgroundImages: [
                {
                    titleEn: 'Raigad Fort Sahyadri Mountain Bastions & Capital',
                    titleHi: 'रायगढ़ दुर्ग - हिंदवी स्वराज्य की राजधानी एवं सह्याद्रि प्राचीर',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Raigad_Fort_entrance.jpg/1200px-Raigad_Fort_entrance.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raigad_Fort_entrance.jpg?width=1200',
                    landmark: 'Raigad Maha Darwaza & Rajsabha Court'
                },
                {
                    titleEn: 'Sinhagad Cliff Fortress & Tanaji Malusare Pass',
                    titleHi: 'सिंहगढ़ दुर्ग - कल्याण दरवाजा एवं तानाजी मालुसरे स्मारक',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Sinhagad_Fort_Kalyan_Darwaza.jpg/1200px-Sinhagad_Fort_Kalyan_Darwaza.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sinhagad_Fort.jpg?width=1200',
                    landmark: 'Sinhagad Kalyan Darwaza & Sahyadri Ridge'
                },
                {
                    titleEn: 'Shaniwar Wada Delhi Darwaza Bastion, Pune',
                    titleHi: 'शनिवार वाड़ा - पेशवा सत्ता का केंद्र एवं दिल्ली दरवाजा',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Shaniwar_Wada_Pune_Delhi_Gate.jpg/1200px-Shaniwar_Wada_Pune_Delhi_Gate.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shaniwar_Wada_Gate.jpg?width=1200',
                    landmark: 'Spiked Delhi Darwaza & Maratha Fountain'
                }
            ],
            realBackgroundImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Raigad_Fort_entrance.jpg/1200px-Raigad_Fort_entrance.jpg',
            realBackgroundFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raigad_Fort_entrance.jpg?width=1200',

            signboard: {
                titleEn: 'ENTERING MARATHA POWER',
                titleHi: 'मराठा हिंदवी स्वराज्य में प्रवेश',
                period: 'c. 1674 – 1818 CE',
                landmark: 'Raigad Capital • 300 Sahyadri Forts • Bhagwa Jhanda',
                icon: '🚩',
                boardColor: '#c2410c',
                textColor: '#fef08a'
            },

            road: {
                type: 'deccan_basalt_cobblestone',
                titleEn: 'Raigad Fort Basalt Cobblestone Ascent',
                titleHi: 'रायगढ़ दुर्ग का बेसाल्ट पाषाण मार्ग',
                descEn: 'Rugged Deccan basalt flagstones and cobblestones fortified with stone parapets and fluttering saffron Bhagwa Jhanda flags.',
                baseColor: '#334155',
                brickColor: '#1e293b',
                mortarColor: '#0f172a',
                curbColor: '#ea580c',
                hasSideDrains: false,
                sidewalkItem: 'maratha_bhagwa_flag'
            },

            costume: {
                titleEn: 'Maratha Mhaval Warrior Attire & Feta',
                titleHi: 'मराठा योद्धा वस्त्र एवं भगवा फेटा',
                dhotiColor: '#ea580c',
                sashColor: '#9a3412',
                skinColor: '#854d0e',
                hairColor: '#0f172a',
                headwear: 'maratha_feta',
                headwearColor: '#f97316',
                ornamentColor: '#fbbf24',
                hasChestSash: true,
                shoesColor: '#451a03'
            },

            obstacles: [
                {
                    type: 'jump',
                    name: 'Stack of Fort Stone Cannonballs',
                    nameHi: 'किले के भारी तोप गोलों का ढेर',
                    model: 'cannonball_stack',
                    height: 1.15,
                    width: 2.1,
                    color: '#0f172a'
                },
                {
                    type: 'slide',
                    name: 'Fortress Timber Barricade Beam',
                    nameHi: 'दुर्ग का लकड़ी का रक्षा बीम',
                    model: 'wooden_barricade',
                    clearanceHeight: 1.55,
                    color: '#713f12'
                },
                {
                    type: 'dodge',
                    name: 'Spiked Wooden Chevaux-de-Frise',
                    nameHi: 'कांटों वाली युद्ध-अवरोधक बाड़',
                    model: 'spiked_fence',
                    height: 2.0,
                    color: '#854d0e'
                }
            ],

            coin: {
                name: 'Shivaji Maharaj Shivrai Copper / Gold Coin',
                color: '#d97706',
                emblem: '🚩'
            },

            factoidEn: 'Chhatrapati Shivaji Maharaj fortified over 300 mountain bastions across the Western Ghats and pioneered Ganimi Kava (guerrilla cavalry mobility)!',
            factoidHi: 'छत्रपति शिवाजी महाराज ने पश्चिमी घाट पर 300 से अधिक पहाड़ी किलों का निर्माण किया और गनिमी कावा युद्धनीति विकसित की!'
        },

        // 9. MODERN INDIA (2400m+)
        {
            id: 'modern_india',
            level: 9,
            milestoneMeters: 2400,
            nameEn: 'Modern India',
            nameHi: 'आधुनिक भारत - गणतंत्र एवं अंतरिक्ष युग',
            period: '1857 – Present & Future (Democracy & Space Age)',
            themeColor: '#3b82f6',
            skyTop: '#0f172a',
            skyBottom: '#3b82f6',
            fogColor: '#1d4ed8',
            ambientLight: 0xf0f9ff,
            dirLight: 0xffffff,

            // Real Image Backgrounds (3 Distinct Authentic Historical Landmarks)
            realBackgroundImages: [
                {
                    titleEn: 'India Gate Triumphal Arch, New Delhi',
                    titleHi: 'इंडिया गेट - नई दिल्ली का भव्य राष्ट्रीय स्मारक',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/India_Gate_in_New_Delhi_03-2016.jpg/1200px-India_Gate_in_New_Delhi_03-2016.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/India_Gate,_New_Delhi.jpg?width=1200',
                    landmark: 'Amar Jawan Jyoti & Kartavya Path Canopy'
                },
                {
                    titleEn: 'Rashtrapati Bhavan & Kartavya Path Vista',
                    titleHi: 'राष्ट्रपति भवन एवं कर्तव्य पथ का विशाल परिदृश्य',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Rashtrapati_Bhavan_panoramic.jpg/1200px-Rashtrapati_Bhavan_panoramic.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rashtrapati_Bhavan.jpg?width=1200',
                    landmark: 'Central Dome & Jaipur Column Forecourt'
                },
                {
                    titleEn: 'Mumbai Atal Setu Sea Link & Chandrayaan Space Age',
                    titleHi: 'अटल सेतु समुद्री लिंक एवं चंद्रयान अंतरिक्ष युग',
                    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Atal_Setu_Mumbai_Trans_Harbour_Link.jpg/1200px-Atal_Setu_Mumbai_Trans_Harbour_Link.jpg',
                    fallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Atal_Setu_Bridge.jpg?width=1200',
                    landmark: 'Modern Trans-Harbour Link & Chandrayaan-3'
                }
            ],
            realBackgroundImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/India_Gate_in_New_Delhi_03-2016.jpg/1200px-India_Gate_in_New_Delhi_03-2016.jpg',
            realBackgroundFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/India_Gate,_New_Delhi.jpg?width=1200',

            signboard: {
                titleEn: 'ENTERING MODERN INDIA',
                titleHi: 'आधुनिक भारत में प्रवेश',
                period: '1857 – Present',
                landmark: 'India Gate • Constitution • Digital & Space Superpower',
                icon: '🇮🇳',
                boardColor: '#1e3a8a',
                textColor: '#fef08a'
            },

            road: {
                type: 'modern_expressway_asphalt',
                titleEn: 'High-Tech National Expressway (Golden Quadrilateral)',
                titleHi: 'स्वर्णिम चतुर्भुज - आधुनिक राष्ट्रीय एक्सप्रेसवे',
                descEn: 'Smooth engineered asphalt highway with thermoplastic safety lane markings, solar cat’s eyes, and LED streetlights.',
                baseColor: '#1e293b',
                brickColor: '#0f172a',
                mortarColor: '#334155',
                curbColor: '#facc15',
                hasSideDrains: true,
                drainColor: '#0284c7',
                sidewalkItem: 'modern_led_lamp'
            },

            costume: {
                titleEn: 'Tricolor Indian Athletic Tracksuit',
                titleHi: 'तिरंगा स्पोर्ट्स ट्रैकसूट एवं स्नीकर्स',
                dhotiColor: '#f97316',
                sashColor: '#16a34a',
                skinColor: '#854d0e',
                hairColor: '#0f172a',
                headwear: 'modern_visor',
                headwearColor: '#1e3a8a',
                ornamentColor: '#38bdf8',
                hasChestSash: false,
                shoesColor: '#0284c7'
            },

            obstacles: [
                {
                    type: 'jump',
                    name: 'Highway Roadwork Safety Barrier',
                    nameHi: 'एक्सप्रेसवे सुरक्षा बैरिकेड',
                    model: 'highway_barrier',
                    height: 1.25,
                    width: 2.3,
                    color: '#ea580c'
                },
                {
                    type: 'slide',
                    name: 'Digital Toll Gantry Beam',
                    nameHi: 'डिजिटल फास्टैग टोल का ओवरहेड बीम',
                    model: 'toll_gantry',
                    clearanceHeight: 1.65,
                    color: '#2563eb'
                },
                {
                    type: 'dodge',
                    name: 'Orange Highway Traffic Safety Cone',
                    nameHi: 'सुरक्षा ट्रैफिक कोन',
                    model: 'traffic_cone',
                    height: 1.85,
                    color: '#f97316'
                }
            ],

            coin: {
                name: 'Bi-Metallic 10-Rupee Coin (Lion Capital & Rupee Symbol)',
                color: '#fbbf24',
                emblem: '₹'
            },

            factoidEn: 'India boasts the world\'s second largest road network (over 6.3 million km) and achieved historic space triumph landing Chandrayaan-3 on the Moon\'s south pole!',
            factoidHi: 'भारत के पास 63 लाख किमी लंबा विश्व का दूसरा सबसे बड़ा सड़क नेटवर्क है और चंद्रयान-3 ने चंद्रमा के दक्षिणी ध्रुव पर ऐतिहासिक लैंडिंग की!'
        }
    ],

    // Power-up Types spawned on track
    POWERUPS: [
        {
            id: 'magnet',
            nameEn: 'Coin Magnet',
            nameHi: 'सिक्का चुंबक',
            icon: '🧲',
            color: '#ef4444',
            duration: 9.0,
            descEn: 'Attracts all coins across all 3 lanes automatically!'
        },
        {
            id: 'shield',
            nameEn: 'Amrit Shield',
            nameHi: 'अमृत सुरक्षा कवच',
            icon: '🛡️',
            color: '#3b82f6',
            duration: 12.0,
            descEn: 'Protects against one obstacle collision and smashes through barriers!'
        },
        {
            id: 'boost',
            nameEn: 'Garuda Wings Boost',
            nameHi: 'गरुड़ गति उड़ान',
            icon: '🦅',
            color: '#eab308',
            duration: 6.0,
            descEn: 'Soar at supersonic speed, invincible to all obstacles!'
        },
        {
            id: 'multiplier',
            nameEn: '2X Score Multiplier',
            nameHi: '2X दोहरा अंक गुणक',
            icon: '⚡',
            color: '#a855f7',
            duration: 10.0,
            descEn: 'Doubles all distance points and coin gains!'
        }
    ]
};
