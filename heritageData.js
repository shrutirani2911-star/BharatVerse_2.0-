/**
 * HeritageQuest Structured Educational & Historical Data Store
 * Supports both CommonJS (Node backend) and Browser globals (window.HeritageData)
 */

(function(root, factory) {
    if (typeof exports === 'object' && typeof module !== 'undefined') {
        module.exports = factory();
    } else {
        root.HeritageData = factory();
    }
})(typeof self !== 'undefined' ? self : this, function() {

    const data = {
        // =========================================================================
        // 1. 3D LEARNING TOYS & ARCHITECTURAL OBJECTS
        // =========================================================================
        learningToys3D: {
            harappanCity: {
                id: "harappanCity",
                name: "Harappan Planned City Reconstruction",
                badge: "Educational Reconstruction",
                period: "Mature Harappan Period (c. 2600–1900 BCE)",
                region: "Indus Valley (Mohenjo-daro & Harappa)",
                description: "Experience the world's earliest planned urban settlements featuring grid-iron street layouts, covered burnt-brick drains, private courtyards, and communal water management systems.",
                historicalSignificance: "Demonstrates advanced civil engineering, municipal hygiene, standardization of brick ratios (1:2:4), and peaceful civic organization thousands of years ahead of its contemporary civilizations.",
                howItWasUsed: "Urban residential quarters, central citadel administration, and communal bathing/sanitation hubs.",
                didYouKnow: "Harappan burnt bricks were so durable that in the 1850s, colonial railway contractors used them as track ballast before archaeologists realized they were 4,500 years old!",
                hotspots: [
                    {
                        id: "great_bath",
                        name: "The Great Bath",
                        type: "Communal Bathing / Ritual Tank",
                        details: "A waterproof brick basin sealed with bitumen (natural tar). Flanked by colonnaded walkways and changing rooms, interpreted by archaeologists as a ceremonial cleansing pool.",
                        coords: [3, 0.5, -3]
                    },
                    {
                        id: "drainage_system",
                        name: "Covered Brick Drainage",
                        type: "Sanitation & Municipal Engineering",
                        details: "Every house had terracotta pipes connecting to street drains covered with inspection stones for periodic maintenance.",
                        coords: [0, 0.2, 1]
                    },
                    {
                        id: "city_well",
                        name: "Public and Private Wells",
                        type: "Hydraulic Engineering",
                        details: "Constructed with wedge-shaped bricks that arched tightly together to resist soil collapse, providing clean water access.",
                        coords: [-3, 0.6, 3]
                    },
                    {
                        id: "granary",
                        name: "Great Granary & Storage",
                        type: "Food Reserve & Administration",
                        details: "Built on raised brick platforms with air-duct ventilation to keep grain dry and safe from river flooding.",
                        coords: [-4, 0.8, -2]
                    },
                    {
                        id: "courtyard_house",
                        name: "Burnt-Brick Courtyard House",
                        type: "Residential Architecture",
                        details: "Houses opened inwards toward a central private courtyard with windows positioned high to maintain privacy and block street dust.",
                        coords: [0, 0.6, -2]
                    }
                ]
            },

            templeArchitecture: {
                id: "templeArchitecture",
                name: "Traditional Indian Temple Anatomy (Nagara & Dravida)",
                badge: "Educational Reconstruction",
                period: "Classical & Medieval Era (5th–13th century CE)",
                region: "Pan-Indian (Khajuraho, Thanjavur, Konark, Hampi)",
                description: "An architectural cosmic diagram (Vastu Purusha Mandala) embodying sacred geometry, where physical stone structures symbolize spiritual transcendence from material world to divine core.",
                historicalSignificance: "Indian temples served not only as spiritual sanctums, but as epicenters of classical dance (Natya), music, astronomical calculation, scriptural libraries, and community grain banking.",
                howItWasUsed: "Daily community worship, cultural performances, educational discourses, and royal celebrations.",
                didYouKnow: "The 80-tonne granite capstone (Kumbam) atop the Brihadisvara Temple at Thanjavur was rolled to the top using a 6-kilometer earthen ramp built for elephants!",
                hotspots: [
                    {
                        id: "shikhara",
                        name: "Shikhara / Vimana (Spire/Tower)",
                        type: "Architectural Pinnacle",
                        details: "Represents Mount Meru, the sacred axis of the universe. In Nagara temples it curves gently upward; in Dravidian temples it rises in tiered stepped pyramids.",
                        coords: [0, 3.2, 0]
                    },
                    {
                        id: "garbhagriha",
                        name: "Garbhagriha (Womb Chamber / Inner Sanctum)",
                        type: "Central Sanctuary",
                        details: "The innermost cubic sanctum, kept deliberately dark and unadorned so devotee focus remains entirely inward toward the presiding deity.",
                        coords: [0, 0.8, -0.5]
                    },
                    {
                        id: "mandapa",
                        name: "Mandapa (Pillared Assembly Hall)",
                        type: "Communal Gathering Space",
                        details: "Large hypostyle pillared hall carved with mythological narratives, used for devotional music, sacred dances, and royal assemblies.",
                        coords: [0, 1.2, 1.8]
                    },
                    {
                        id: "pillars",
                        name: "Carved Stone Pillars",
                        type: "Structural & Sculptural Art",
                        details: "Monolithic stone columns depicting dancers, mythical Yali beasts, and celestial musicians that also demonstrate advanced load-bearing physics.",
                        coords: [-1.8, 1.0, 1.5]
                    },
                    {
                        id: "kalasha",
                        name: "Kalasha & Amalaka (Finial)",
                        type: "Sacred Crowning Finial",
                        details: "The ribbed stone disc (Amalaka) and vessel finial (Kalasha) sitting atop the spire, acting as the spiritual antenna connecting Earth and Cosmos.",
                        coords: [0, 4.4, 0]
                    },
                    {
                        id: "adhisthana",
                        name: "Adhisthana (Moulded Plinth / Base)",
                        type: "Elevated Stone Foundation",
                        details: "The high stone platform that elevates the sacred precinct above the ordinary earthly ground, carved with friezes of elephants and lions.",
                        coords: [0, 0.2, 0]
                    }
                ]
            },

            monumentExplorer: {
                tajMahal: {
                    id: "tajMahal",
                    name: "Taj Mahal (Agra)",
                    badge: "UNESCO World Heritage Monument",
                    period: "Mughal Empire (1631–1648 CE)",
                    region: "Agra, Uttar Pradesh",
                    architect: "Ustad Ahmad Lahori",
                    material: "Makrana Pure White Marble with Pietra Dura Inlay",
                    historicalSignificance: "The jewel of Indo-Islamic architecture, celebrated for bilateral symmetry, bulbous white marble dome, reflective pools, and intricate semi-precious stone inlay (Pietra Dura).",
                    howItWasUsed: "Mausoleum erected by Emperor Shah Jahan in memory of his beloved empress Mumtaz Mahal.",
                    didYouKnow: "The four minarets tilt slightly outward by a few degrees so that in the rare event of an earthquake, they fall safely away from the main dome!",
                    hotspots: [
                        { name: "Central Onion Dome", desc: "Soaring 73-meter double dome with acoustic resonance.", coords: [0, 4, 0] },
                        { name: "Four Guard Minarets", desc: "Slender 40m towers flanking the terrace designed with outward tilt.", coords: [-3, 2, -3] },
                        { name: "Charbagh Persian Gardens", desc: "Four-quartered paradise garden symbolizing the rivers of milk, honey, water, and wine.", coords: [0, 0.2, 3] },
                        { name: "Pietra Dura Jali Screen", desc: "Perforated marble screen inlaid with lapis lazuli, jade, turquoise, and jasper.", coords: [0, 1, 0.5] }
                    ]
                },
                qutubMinar: {
                    id: "qutubMinar",
                    name: "Qutub Minar (Delhi)",
                    badge: "UNESCO World Heritage Monument",
                    period: "Delhi Sultanate (1199–1220 CE)",
                    region: "Mehrauli, New Delhi",
                    architect: "Qutb-ud-din Aibak & Shams-ud-din Iltutmish",
                    material: "Fluted Red and Buff Sandstone, White Marble",
                    historicalSignificance: "World's tallest brick minaret (72.5 meters), illustrating the transition from Rajput stone craftsmanship to Islamic geometric calligraphy and projecting stalactite balconies.",
                    howItWasUsed: "Victory tower and call to prayer minaret for the adjacent Quwwat-ul-Islam mosque.",
                    didYouKnow: "Nearby stands the 1,600-year-old Gupta Iron Pillar that has resisted rust for over sixteen centuries due to a protective iron-hydrogen-phosphate layer!",
                    hotspots: [
                        { name: "Fluted Red Sandstone Base", desc: "Alternating angular and rounded flutings with Koranic calligraphy.", coords: [0, 1, 0] },
                        { name: "Stalactite Balconies", desc: "Cantilevered balconies supported by intricate stone corbels.", coords: [0, 3, 0] },
                        { name: "Gupta Rust-Resistant Iron Pillar", desc: "7-meter forge-welded iron marvel dating to 4th century CE.", coords: [2.5, 0.8, 1.5] }
                    ]
                },
                sanchiStupa: {
                    id: "sanchiStupa",
                    name: "Great Stupa at Sanchi",
                    badge: "UNESCO World Heritage Monument",
                    period: "Mauryan to Sunga Period (3rd century BCE – 1st century CE)",
                    region: "Madhya Pradesh",
                    architect: "Commissioned by Emperor Ashoka",
                    material: "Stone-encased brick hemispherical mound",
                    historicalSignificance: "One of the oldest stone structures in India, preserving the sacred relics of the Buddha. Renowned for its four intricately carved ornamental gateways (Toranas).",
                    howItWasUsed: "Circumambulatory pilgrimage (Pradakshina) and contemplative meditation on Buddhist Dharma.",
                    didYouKnow: "Early Buddhist art did not depict the Buddha in human form; instead he was symbolized by his footprints (Buddhapaduka), empty throne, or the Wheel of Law!",
                    hotspots: [
                        { name: "Anda (Hemispherical Dome)", desc: "The cosmic dome symbolizing the vaulted vault of heaven and Buddha's relics.", coords: [0, 2, 0] },
                        { name: "Harmika & Chhatra", desc: "Square railed balcony holding the three-tiered umbrella representing the Three Jewels of Buddhism.", coords: [0, 3.8, 0] },
                        { name: "Carved Torana Gateway", desc: "Narrative stone gateways illustrating Jataka tales and Ashoka's royal pilgrimages.", coords: [0, 1.5, 3] },
                        { name: "Medhi (Pradakshina Path)", desc: "Elevated circular terrace for ritual clockwise circumambulation.", coords: [0, 0.5, 0] }
                    ]
                },
                konarkSunTemple: {
                    id: "konarkSunTemple",
                    name: "Konark Sun Temple (Black Pagoda)",
                    badge: "UNESCO World Heritage Monument",
                    period: "Eastern Ganga Dynasty (1250 CE)",
                    region: "Odisha, Bay of Bengal Coast",
                    architect: "King Narasimhadeva I",
                    material: "Khondalite Stone and Chlorite Inlays",
                    historicalSignificance: "Designed as a colossal stone chariot of Surya (the Sun God) with 24 carved wheels pulled by seven galloping horses.",
                    howItWasUsed: "Astronomical solar observatory and royal temple dedicated to Surya.",
                    didYouKnow: "The 24 wheels are not mere decorations: each wheel serves as an accurate sundial capable of calculating time down to the minute!",
                    hotspots: [
                        { name: "Sundial Chariot Wheel", desc: "Intricate 3-meter wheel whose spokes cast shadows to tell the exact solar time.", coords: [2.5, 1.5, 0] },
                        { name: "Galloping Stone Horses", desc: "Seven stone horses representing the seven colors of sunlight and days of the week.", coords: [0, 1, 4] },
                        { name: "Jagamohana Assembly Hall", desc: "Surviving tiered stone assembly hall celebrated for dynamic dancing musician sculptures.", coords: [0, 2.5, 0] }
                    ]
                }
            }
        },

        // =========================================================================
        // 2. 3D ARTIFACTS & CULTURAL OBJECTS
        // =========================================================================
        artifacts3D: [
            {
                id: "pashupati_seal",
                name: "Pashupati Steatite Seal",
                period: "Mature Harappan (c. 2500 BCE)",
                region: "Mohenjo-daro (Indus Valley)",
                material: "Carved Soft Steatite (Soapstone)",
                type: "Administrative / Religious Seal",
                significance: "Depicts a horned yogic figure surrounded by an elephant, tiger, rhinoceros, and buffalo. Scholars often consider it an early proto-Shiva motif.",
                howItWasUsed: "Impressed onto clay tags securing merchandise traded across maritime routes to ancient Mesopotamia.",
                didYouKnow: "The Indus script carved across the top contains over 400 distinct symbols and remains one of history's greatest undeciphered scripts!",
                modelType: "seal"
            },
            {
                id: "chola_nataraja",
                name: "Chola Bronze Nataraja",
                period: "Chola Dynasty (11th century CE)",
                region: "Thanjavur, Tamil Nadu",
                material: "Pancha-loha (Five-Metal Lost-Wax Bronze Casting)",
                type: "Sacred Temple Bronze",
                significance: "Depicts Shiva in the cosmic dance (Ananda Tandava), holding creation fire and damaru drum within a ring of flames (Prabhamandala), standing upon the dwarf of ignorance (Apasmara).",
                howItWasUsed: "Processional deity carried out of inner sanctums during grand temple chariot festivals.",
                didYouKnow: "Modern physicists, including Fritjof Capra and Carl Sagan, celebrated the Nataraja bronze as the world's most poetic metaphor for subatomic cosmic rhythm!",
                modelType: "figurine"
            },
            {
                id: "punch_marked_coin",
                name: "Mauryan Silver Punch-Marked Coin (Karshapana)",
                period: "Maurya Empire (3rd century BCE)",
                region: "Pataliputra (Patna, Bihar)",
                material: "Beaten Silver with Multiple Symbol Punches",
                type: "Ancient Currency & Trade Instrument",
                significance: "India's earliest standardized imperial coinage, stamped with royal emblems such as the sun, six-armed symbol, crescent-on-hill, and royal peacock.",
                howItWasUsed: "Standardized currency for pan-subcontinental commerce, military payroll, and state tax collection described in Chanakya's Arthashastra.",
                didYouKnow: "Punch-marked coins lacked human portraits; instead, state officials verified weight and silver purity by stamping tiny banker test punches!",
                modelType: "coin"
            },
            {
                id: "terracotta_toy_cart",
                name: "Harappan Terracotta Toy Cart",
                period: "Mature Harappan (c. 2300 BCE)",
                region: "Lothal / Harappa",
                material: "Kiln-Baked Clay (Terracotta)",
                type: "Educational Toy / Daily Life Object",
                significance: "Demonstrates that wheeled animal-drawn transport was an everyday reality in Bronze Age Indian towns.",
                howItWasUsed: "Children's toy, demonstrating early education through playful miniature replicas of real ox-drawn carts.",
                didYouKnow: "Terracotta toys with movable animal heads and whistle-holes reveal that Harappan children enjoyed interactive mechanical toys!",
                modelType: "toy"
            },
            {
                id: "sanskrit_manuscript",
                name: "Birch-Bark Ancient Manuscript (Bhurjapatra)",
                period: "Gupta to Early Medieval Era",
                region: "Kashmir & Nalanda University",
                material: "Treated Himalayan Birch Tree Bark & Natural Lampblack Ink",
                type: "Scholarly & Scientific Manuscript",
                significance: "Preserved groundbreaking treatises on zero, trigonometry, astronomy (Aryabhatiya), Ayurvedic surgery (Sushruta Samhita), and classical drama.",
                howItWasUsed: "Study text recited, copied, and debated in ancient international universities like Nalanda and Takshashila.",
                didYouKnow: "The famous Bower Manuscript found along the Silk Road proved that ancient Indian medical knowledge was translated and practiced across Central Asia!",
                modelType: "manuscript"
            },
            {
                id: "saraswati_veena",
                name: "Saraswati Veena (Ancient String Instrument)",
                period: "Ancient to Classical Carnatic Tradition",
                region: "South India (Tanjore Style)",
                material: "Jackwood Carving with Brass Frets and Gourd Resonators",
                type: "Classical Musical Instrument",
                significance: "Mentioned in the ancient Natyashastra; considered the queen of string instruments representing sacred acoustic microtones (Srutis).",
                howItWasUsed: "Court recitals, meditative temple concerts, and classical raga pedagogy.",
                didYouKnow: "Unlike modern guitars with fixed tempered tuning, the Veena's curved frets allow the musician to bend strings to produce subtle vocal-like glides called Gamakas!",
                modelType: "instrument"
            }
        ],

        // =========================================================================
        // 3. COMPLETE INDIAN HISTORY TIMELINE (11 ERAS)
        // =========================================================================
        timeline: [
            {
                eraId: "prehistoric",
                title: "Prehistoric India",
                dates: "c. 500,000 – 2500 BCE",
                badge: "Stone Age & Early Metallurgy",
                description: "From Acheulean handaxes to the vibrant rock shelters of Bhimbetka, early humans adapted across river valleys, developing hunter-gatherer cultures and early farming.",
                keyFigures: ["Early hunter-gatherer clans", "Bhimbetka cave artists"],
                keyMonuments: ["Bhimbetka Rock Shelters (Madhya Pradesh)", "Mehrgarh Neolithic Settlement"],
                keyArtifacts: ["Bhimbetka ochre hunting murals", "Microlith stone blades", "Early pottery"],
                milestones: [
                    "Development of Paleolithic stone tools along the Narmada and Soan valleys.",
                    "c. 10,000 BCE: Creation of UNESCO-listed rock paintings at Bhimbetka.",
                    "c. 7000 BCE: First evidence of settled agriculture, barley farming, and cattle domestication at Mehrgarh."
                ]
            },
            {
                eraId: "indus",
                title: "Indus Valley Civilization",
                dates: "c. 2600 – 1900 BCE",
                badge: "Bronze Age Urban Planning",
                description: "South Asia's first urban civilization, featuring planned grid cities, covered drainage, standardized weights, steatite seals, and vast maritime trade.",
                keyFigures: ["Urban merchants", "Priest-King (iconic bust)", "Artisan bronze-casters"],
                keyMonuments: ["The Great Bath (Mohenjo-daro)", "Lothal Tidal Dockyard", "Dholavira Water Reservoirs"],
                keyArtifacts: ["Pashupati Seal", "Dancing Girl Bronze Figurine", "Terracotta toy carts"],
                milestones: [
                    "Grid-based city planning with uniform burnt-brick ratios (1:2:4).",
                    "Engineering world's earliest known tidal dockyard at Lothal connected to the Arabian Sea.",
                    "Advanced rainwater harvesting and check dams engineered at Dholavira in the Rann of Kutch."
                ]
            },
            {
                eraId: "vedic",
                title: "Vedic Period",
                dates: "c. 1500 – 600 BCE",
                badge: "Philosophical & Literary Foundations",
                description: "Composition of the Rigveda, Samaveda, Yajurveda, and Atharvaveda alongside the Upanishads. Transition from pastoral clans to settled Janapadas in the Gangetic plain.",
                keyFigures: ["Sage Vyasa", "Philosopher Gargi Vachaknavi", "Yajnavalkya"],
                keyMonuments: ["Painted Grey Ware (PGW) settlements", "Early Gangetic sacrificial hearths"],
                keyArtifacts: ["Painted Grey Ware pottery", "Early copper implements", "Vedic chant oral codices"],
                milestones: [
                    "Oral codification of the four Vedas and classical Sanskrit grammar.",
                    "Deep philosophical dialogues on cosmology, consciousness, and ethics in the Upanishads.",
                    "Adoption of iron technology (Ayas) accelerating agricultural expansion along the fertile Gangetic basin."
                ]
            },
            {
                eraId: "mahajanapadas",
                title: "Mahajanapadas & Rise of Republics",
                dates: "c. 600 – 321 BCE",
                badge: "Second Urbanization & New Philosophies",
                description: "Emergence of 16 great territorial states (Mahajanapadas) including early republics (Gana-Sanghas) like the Licchavis. Era of Gautama Buddha and Vardhamana Mahavira.",
                keyFigures: ["Gautama Buddha", "Mahavira", "Bimbisara of Magadha"],
                keyMonuments: ["Taxila University remains", "Cyclopean Wall of Rajgir"],
                keyArtifacts: ["Northern Black Polished Ware (NBPW)", "Early silver punch-marked coins"],
                milestones: [
                    "Founding of Buddhism and Jainism emphasizing Ahimsa (non-violence) and ethical self-discipline.",
                    "Growth of Magadha into the political nucleus of north India.",
                    "flourishing of Takshashila (Taxila) as an ancient pan-Asian center of medicine, statecraft, and debate."
                ]
            },
            {
                eraId: "maurya",
                title: "Maurya Empire",
                dates: "c. 322 – 185 BCE",
                badge: "First Pan-Indian Empire",
                description: "Founded by Chandragupta Maurya with statesman Chanakya. Reached zenith under Emperor Ashoka, who renounced war after Kalinga and championed Dhamma.",
                keyFigures: ["Chandragupta Maurya", "Chanakya (Kautilya)", "Emperor Ashoka"],
                keyMonuments: ["Great Stupa at Sanchi", "Lion Capital at Sarnath", "Barabar Rock-Cut Caves"],
                keyArtifacts: ["Ashokan Rock and Pillar Edicts", "Mauryan polished sandstone sculptures"],
                milestones: [
                    "Unification of nearly the entire Indian subcontinent under a centralized administrative system.",
                    "Authoring of the 'Arthashastra', the foundational Sanskrit treatise on governance and economics.",
                    "Ashoka's bilingual rock edicts promoting religious tolerance, environmental care, and peace missions abroad."
                ]
            },
            {
                eraId: "gupta",
                title: "Gupta Period & Classical Age",
                dates: "c. 320 – 550 CE",
                badge: "Golden Age of Science & Culture",
                description: "Golden age celebrated for monumental breakthroughs in mathematics (zero, decimal system), astronomy, Sanskrit literature (Kalidasa), and Ajanta cave frescoes.",
                keyFigures: ["Chandragupta II (Vikramaditya)", "Aryabhata", "Kalidasa", "Sushruta"],
                keyMonuments: ["Ajanta & Ellora Caves", "Udayagiri Rock-Cut Temples", "Nalanda University"],
                keyArtifacts: ["Rustless Delhi Iron Pillar", "Gupta gold Dinara coins", "Bower Medical Manuscript"],
                milestones: [
                    "Aryabhata calculates the value of Pi to 4 decimals and proposes Earth's rotation on its axis.",
                    "Invention and formalization of the decimal place-value system with zero (Shunya).",
                    "Kalidasa crafts legendary Sanskrit masterworks including 'Abhijnanasakuntalam' and 'Meghaduta'."
                ]
            },
            {
                eraId: "medieval",
                title: "Medieval Southern & Regional Empires",
                dates: "c. 600 – 1565 CE",
                badge: "Monumental Architecture & Maritime Trade",
                description: "Splendid eras of the Cholas, Pallavas, Chalukyas, Rashtrakutas, and Vijayanagara. Monumental granite temples, bronze masterpieces, and maritime expeditions across Southeast Asia.",
                keyFigures: ["Rajaraja Chola I", "Rajendra Chola I", "Krishnadevaraya of Vijayanagara"],
                keyMonuments: ["Brihadisvara Temple (Thanjavur)", "Kailasa Monolithic Temple (Ellora)", "Hampi Vijayanagara ruins"],
                keyArtifacts: ["Chola Bronze Nataraja", "Kalyana Mandapa stone musical pillars", "Tamil copper-plate charters"],
                milestones: [
                    "Rajaraja Chola constructs the colossal Brihadisvara granite temple in 1010 CE without mortar.",
                    "Rashtrakutas carve the world's largest monolithic rock-cut monument: Kailasa Temple (Cave 16, Ellora).",
                    "Vijayanagara Empire at Hampi becomes one of the world's largest and wealthiest 16th-century metropolises."
                ]
            },
            {
                eraId: "sultanate",
                title: "Delhi Sultanate",
                dates: "1206 – 1526 CE",
                badge: "Indo-Islamic Architectural Fusion",
                description: "Succession of Mamluk, Khalji, Tughlaq, Sayyid, and Lodi dynasties. Synthesis of Persian, Turkish, and indigenous Indian traditions in architecture, music, and cuisine.",
                keyFigures: ["Qutb-ud-din Aibak", "Alauddin Khalji", "Amir Khusrau"],
                keyMonuments: ["Qutub Minar (Delhi)", "Alai Darwaza", "Tughlaqabad Fort"],
                keyArtifacts: ["Silver Tanka coins", "Indo-Persian calligraphy manuscripts", "Early sitar and tabla prototypes"],
                milestones: [
                    "Construction of the 72.5-meter Qutub Minar, introducing arched true vaults and domed masonry.",
                    "Amir Khusrau pioneers the fusion of Indian and Persian musical modes, contributing to Khayal and Qawwali.",
                    "Establishment of extensive postal and caravan networks (Sarai) across the northern plains."
                ]
            },
            {
                eraId: "mughal",
                title: "Mughal Period",
                dates: "1526 – 1857 CE",
                badge: "Imperial Grandeur & Cultural Synthesis",
                description: "Era of Babur, Akbar, Jahangir, Shah Jahan, and Aurangzeb. Renowned for architectural masterpieces (Taj Mahal, Red Fort), miniature painting, gardens, and Din-i-Ilahi.",
                keyFigures: ["Akbar the Great", "Birbal", "Mumtaz Mahal", "Shah Jahan"],
                keyMonuments: ["Taj Mahal (Agra)", "Red Fort (Delhi)", "Fatehpur Sikri"],
                keyArtifacts: ["Mughal miniature paintings", "Damascened Wootz steel blades", "Pietra Dura marble panels"],
                milestones: [
                    "Akbar fosters religious dialogue at the Ibadat Khana and champions policy of Sulh-i-Kul (universal peace).",
                    "Shah Jahan erects the Taj Mahal and the Red Fort, bringing Mughal marble craftsmanship to its apex.",
                    "Flourishing of courtly miniature painting schools blending Persian detail with Indian naturalism."
                ]
            },
            {
                eraId: "colonial_freedom",
                title: "Colonial Era & Freedom Movement",
                dates: "1757 – 1947 CE",
                badge: "Awakening & Non-Violent Revolution",
                description: "From the Battle of Plassey and the 1857 First War of Independence to Mahatma Gandhi's Satyagraha, Subhas Chandra Bose's INA, and revolutionary heroism leading to independence in 1947.",
                keyFigures: ["Mahatma Gandhi", "Netaji Subhas Chandra Bose", "Rani Lakshmibai", "Bhagat Singh", "Sardar Patel"],
                keyMonuments: ["Sabarmati Ashram", "Cellular Jail (Andaman)", "India Gate (New Delhi)"],
                keyArtifacts: ["Traditional Khadi Charkha", "Original Tricolour flags", "Salt March historic walking stick"],
                milestones: [
                    "1857: The Indian Rebellion sparks widespread resistance against the East India Company.",
                    "1930: Dandi Salt March ignites mass civil disobedience across the entire subcontinent.",
                    "15 August 1947: India gains independence, ending two centuries of colonial rule."
                ]
            },
            {
                eraId: "modern_republic",
                title: "Modern Democratic Republic",
                dates: "1947 – Present",
                badge: "Constitution, Science & Living Heritage",
                description: "Adoption of the world's longest written democratic constitution drafted under Dr. B.R. Ambedkar. Transition into a spacefaring nation (ISRO) while celebrating living folk traditions.",
                keyFigures: ["Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Dr. A.P.J. Abdul Kalam"],
                keyMonuments: ["Parliament House of India (Sansad Bhavan)", "Statue of Unity", "ISRO Launch Complex (Sriharikota)"],
                keyArtifacts: ["Calligraphed Original Constitution of India", "Chandrayaan / Mangalyaan models", "National Emblem"],
                milestones: [
                    "26 January 1950: The Constitution of India comes into effect, inaugurating the world's largest democracy.",
                    "Green & White Revolutions secure self-sufficiency in agriculture and dairy.",
                    "2023: ISRO's Chandrayaan-3 achieves historic first soft landing near the lunar south pole."
                ]
            }
        ],

        // =========================================================================
        // 4. THE 6 MINI-GAMES CONFIGURATION
        // =========================================================================
        games: {
            // Game 1: Build the Harappan City
            cityBuilder: {
                id: "cityBuilder",
                name: "Build the Harappan City",
                tag: "3D URBAN PLANNING GAME",
                badge: "Civic Engineering",
                goal: "Design a thriving Bronze Age settlement following authentic Harappan urban planning principles.",
                educationalTakeaway: "Teaches why grid layouts, standardized burnt bricks, public sanitation, and water management made Harappan cities the cleanest in the ancient world.",
                steps: [
                    {
                        stepNumber: 1,
                        instruction: "Lay down the Main North-South Street to establish the city's grid-iron axis.",
                        requiredObject: "road",
                        options: ["Mud Path", "Wide Burnt-Brick Road", "Winding Mountain Pass"],
                        correctOptionIndex: 1,
                        explanation: "Harappan engineers aligned primary streets precisely north-south and east-west so natural winds swept through and naturally cleaned the city."
                    },
                    {
                        stepNumber: 2,
                        instruction: "Construct the Covered Drainage Channel alongside the thoroughfare.",
                        requiredObject: "drain",
                        options: ["Open Waste Pit", "Covered Brick Drain with Silt Traps", "Direct River Dumping"],
                        correctOptionIndex: 1,
                        explanation: "Harappan drains were meticulously lined with burnt bricks and covered with limestone slabs that could be lifted for inspection."
                    },
                    {
                        stepNumber: 3,
                        instruction: "Build the Central Public Well for neighborhood drinking water.",
                        requiredObject: "well",
                        options: ["Trapezoidal Brick Well", "Unlined Dirt Hole", "Wooden Bucket Hoist"],
                        correctOptionIndex: 0,
                        explanation: "Harappan wells used wedge-shaped (trapezoidal) bricks that wedged firmly into place, preventing the well walls from caving inward."
                    },
                    {
                        stepNumber: 4,
                        instruction: "Erect the Raised Great Granary on the Citadel to safeguard emergency food reserves.",
                        requiredObject: "granary",
                        options: ["Underground Dugout", "Elevated Granary with Air Vents", "Open Straw Barn"],
                        correctOptionIndex: 1,
                        explanation: "Granaries stood on raised brick foundations with floor air-ducts that circulated breezes under stored grain to prevent moisture and rot."
                    },
                    {
                        stepNumber: 5,
                        instruction: "Construct Courtyard Houses with entrances facing side-alleys rather than the noisy main avenue.",
                        requiredObject: "house",
                        options: ["Courtyard House facing side-lane", "Glass Storefront on main road", "Tall Thatched Hut"],
                        correctOptionIndex: 0,
                        explanation: "Residential doors intentionally opened onto quiet back alleys rather than main avenues, ensuring household privacy and insulation from noise."
                    }
                ]
            },

            // Game 2: Build an Indian Temple
            templeBuilder: {
                id: "templeBuilder",
                name: "Build an Indian Temple",
                tag: "3D SACRED ARCHITECTURE GAME",
                badge: "Vastu & Structural Engineering",
                goal: "Assemble the sacred architectural components of a classical stone temple in their true cosmological order.",
                educationalTakeaway: "Reveals how Indian temple architecture maps sacred geometry: from the physical foundation (Earth) to the sanctum (Microcosm) and soaring Shikhara spire (Cosmos).",
                steps: [
                    {
                        order: 1,
                        partId: "adhisthana",
                        partName: "Adhisthana (Moulded Stone Plinth)",
                        question: "What must be laid first to elevate the temple above ordinary ground?",
                        options: ["High Carved Stone Plinth (Adhisthana)", "The Spire Capstone", "The Wooden Roof"],
                        correctIndex: 0,
                        explanation: "The Adhisthana elevates the sacred temple compound, symbolizing the sacred mountain base and keeping dampness away from the sanctum."
                    },
                    {
                        order: 2,
                        partId: "garbhagriha",
                        partName: "Garbhagriha (Inner Sanctum / Womb Chamber)",
                        question: "Where is the presiding deity placed at the spiritual heart of the temple?",
                        options: ["The Open Courtyard", "The Dark Cubic Inner Sanctum (Garbhagriha)", "The Entrance Gate"],
                        correctIndex: 1,
                        explanation: "The Garbhagriha ('womb chamber') is deliberately unadorned and windowless, representing the cosmic unmanifest state where meditation is focused."
                    },
                    {
                        order: 3,
                        partId: "mandapa",
                        partName: "Mandapa & Carved Pillars (Assembly Hall)",
                        question: "What hall is built in front of the sanctum for devotees, musicians, and sacred dance?",
                        options: ["Pillared Assembly Hall (Mandapa)", "The Defensive Watchtower", "The Royal Stable"],
                        correctIndex: 0,
                        explanation: "The Mandapa is a hypostyle hall supported by ornate columns carved with mythological narratives where classical arts were performed."
                    },
                    {
                        order: 4,
                        partId: "shikhara",
                        partName: "Shikhara / Vimana (Spire of Mount Meru)",
                        question: "What monumental superstructure rises directly over the inner sanctum toward the sky?",
                        options: ["Curved Mountainous Spire (Shikhara/Vimana)", "A Flat Wooden Terrace", "A Metal Radar Dome"],
                        correctIndex: 0,
                        explanation: "The Shikhara embodies Mount Meru, the cosmic axis, drawing the devotee's spiritual gaze from the physical world upwards."
                    },
                    {
                        order: 5,
                        partId: "kalasha",
                        partName: "Amalaka & Kalasha (Crowning Finials)",
                        question: "What sacred crowning elements seal the very pinnacle of the temple spire?",
                        options: ["Ribbed Disc (Amalaka) and Golden Pot (Kalasha)", "A Stone Cannon", "A Simple Clay Tile"],
                        correctIndex: 0,
                        explanation: "The sun-disc Amalaka and pot-shaped Kalasha crown the tower, symbolizing spiritual abundance and the cosmic vessel of life."
                    }
                ]
            },

            // Game 3: Match the Artifact
            matchArtifact: {
                id: "matchArtifact",
                name: "Match the Artifact",
                tag: "3D ARTIFACT INVESTIGATION",
                badge: "Archaeology Detective",
                goal: "Examine rotating 3D historical artifacts and identify their true epoch, material, and civilizational purpose.",
                questions: [
                    {
                        artifactId: "pashupati_seal",
                        prompt: "Examine this small square steatite stamp with horned figure and animals.",
                        question: "Which civilization created this seal and what was its practical use?",
                        options: [
                            "Indus Valley Civilization — used for stamping clay tags on merchant trade goods",
                            "Mughal Empire — used as a personal royal signature ring",
                            "British Raj — used as a postal stamp for letters"
                        ],
                        correctIndex: 0,
                        explanation: "Harappan seals were carved from soapstone, glazed, and pressed into wet clay affixed around ropes securing bales of traded cotton and grain."
                    },
                    {
                        artifactId: "chola_nataraja",
                        prompt: "Examine this dynamic bronze casting of a dancing figure encircled by flames.",
                        question: "Which dynasty crafted this masterpiece using the lost-wax bronze process?",
                        options: [
                            "Chola Dynasty of Tamil Nadu — depicting Shiva's cosmic dance of creation and destruction",
                            "Mauryan Empire — depicting Emperor Ashoka's victory over Kalinga",
                            "Delhi Sultanate — depicting courtly Persian musicians"
                        ],
                        correctIndex: 0,
                        explanation: "Chola bronze artisans perfected the Cire Perdue (lost-wax) technique, producing hollow and solid bronzes of unmatched dynamic balance."
                    },
                    {
                        artifactId: "punch_marked_coin",
                        prompt: "Examine this irregular silver metal sheet stamped with sun and wheel symbols.",
                        question: "What is this object and during which imperial period was it circulated?",
                        options: [
                            "Silver Punch-Marked Karshapana of the Maurya Empire — used for standardized trade",
                            "Colonial Silver Rupee of Queen Victoria — minted in Calcutta",
                            "Ancient Roman Denarius imported by maritime merchants"
                        ],
                        correctIndex: 0,
                        explanation: "Mauryan Karshapanas were cut from silver sheets, adjusted to precise legal weight (approx 3.4 grams), and punched with official state verification marks."
                    }
                ]
            },

            // Game 4: Timeline Puzzle
            timelinePuzzle: {
                id: "timelinePuzzle",
                name: "Timeline Master Puzzle",
                tag: "CHRONOLOGY CHALLENGE",
                badge: "Chronos Scholar",
                goal: "Place momentous Indian historical milestones into their precise chronological order.",
                events: [
                    { id: "e1", year: "c. 2600 BCE", title: "Mohenjo-daro Great Bath Constructed", era: "Indus Valley" },
                    { id: "e2", year: "c. 261 BCE", title: "Ashoka's Kalinga Edict & Renunciation of War", era: "Maurya Empire" },
                    { id: "e3", year: "c. 499 CE", title: "Aryabhata Compiles Mathematical Treatises", era: "Gupta Period" },
                    { id: "e4", year: "1010 CE", title: "Rajaraja Chola Completes Brihadisvara Temple", era: "Chola Dynasty" },
                    { id: "e5", year: "1648 CE", title: "Shah Jahan Finishes the Taj Mahal", era: "Mughal Empire" },
                    { id: "e6", year: "1950 CE", title: "Constitution of Democratic India Takes Effect", era: "Modern Republic" }
                ]
            },

            // Game 5: Monument Explorer
            monumentExplorerGame: {
                id: "monumentExplorerGame",
                name: "3D Monument Detective",
                tag: "ARCHITECTURAL INVESTIGATION",
                badge: "Monument Detective",
                goal: "Explore world-famous Indian monuments in 3D and locate hidden structural secrets.",
                challenges: [
                    {
                        monumentId: "tajMahal",
                        clue: "Find the structural element specifically engineered to prevent earthquake damage to the main white marble dome.",
                        correctHotspot: "Four Guard Minarets",
                        rewardText: "Discovered! The four minarets are angled slightly outward by approximately 2 degrees."
                    },
                    {
                        monumentId: "qutubMinar",
                        clue: "Locate the 1,600-year-old metallurgical wonder standing rust-free in the courtyard.",
                        correctHotspot: "Gupta Rust-Resistant Iron Pillar",
                        rewardText: "Discovered! The Gupta Iron Pillar contains a high phosphorus content forming a protective misawite iron film."
                    },
                    {
                        monumentId: "sanchiStupa",
                        clue: "Inspect the ceremonial stone gateway featuring non-anthropomorphic Buddhist symbols.",
                        correctHotspot: "Carved Torana Gateway",
                        rewardText: "Discovered! The Toranas narrate Jataka stories using symbols like the Wheel (Dharmachakra) and footprints."
                    }
                ]
            },

            // Game 6: Cultural Object Identifier
            culturalIdentifier: {
                id: "culturalIdentifier",
                name: "Cultural Object Identifier",
                tag: "ETHNOGRAPHY & FOLK ARTS",
                badge: "Culture Virtuoso",
                goal: "Examine cultural artifacts and identify their origin, technique, and living regional community.",
                questions: [
                    {
                        craftName: "Madhubani (Mithila) Folk Painting",
                        imageIcon: "🎨",
                        question: "Which region and natural materials define this geometric folk painting tradition?",
                        options: [
                            "Mithila region of Bihar — painted using twigs, fingers, and natural dyes like turmeric and indigo",
                            "Rajasthan desert — painted exclusively with gold leaf on marble slabs",
                            "Kerala backwaters — carved into coconut shells"
                        ],
                        correctIndex: 0,
                        explanation: "Madhubani painting originated as ritual wall art (Kohbar) created by women in Mithila, utilizing rice paste and plant-derived pigments."
                    },
                    {
                        craftName: "Warli Tribal Art",
                        imageIcon: "🖌️",
                        question: "What distinctive visual style characterizes traditional Warli art from Maharashtra?",
                        options: [
                            "Simple geometric shapes (circles, triangles, lines) painted on mud walls using white rice paste",
                            "Ultra-realistic oil portraits of royal emperors",
                            "Stained glass mosaic work imported from Europe"
                        ],
                        correctIndex: 0,
                        explanation: "Warli art uses circles (representing the Sun and Moon) and triangles (derived from mountains and pointed trees) to celebrate community and nature."
                    },
                    {
                        craftName: "Kashmiri Pashmina & Papier-Mâché",
                        imageIcon: "🧵",
                        question: "What makes traditional Kashmiri craftsmanship historically celebrated worldwide?",
                        options: [
                            "Ultra-fine Changthangi goat down wool and delicate hand-painted lacquer papier-mâché",
                            "Heavy cast-iron industrial steam valves",
                            "Synthetic machine-printed polyester fabrics"
                        ],
                        correctIndex: 0,
                        explanation: "Kashmiri Pashmina is hand-spun from the ultra-fine undercoat of mountain goats living above 14,000 feet, celebrated for unparalleled lightness and warmth."
                    }
                ]
            }
        },

        // =========================================================================
        // 5. COMPREHENSIVE QUIZZES (EXPANDED TO ALL HISTORICAL PERIODS)
        // =========================================================================
        quizzes: {
            ancient_india: {
                title: "Ancient Civilizations Challenge",
                intro: "Test your knowledge of the Indus Valley, Mauryas, and Guptas.",
                questions: [
                    {
                        question: "What was a defining characteristic of Harappan municipal planning?",
                        options: ["Standardized burnt-brick dimensions and covered drainage", "Cast-iron suspension bridges", "High-rise wooden towers", "Canal locks for steamships"],
                        answer: 0,
                        explanation: "Harappan settlements maintained a strict 1:2:4 brick dimension ratio and engineered underground wastewater drains with inspection sumps."
                    },
                    {
                        question: "Which Mauryan emperor inscribed rock edicts across the subcontinent advocating peace and Dhamma?",
                        options: ["Emperor Ashoka", "Chandragupta Maurya", "Samudragupta", "Harsha"],
                        answer: 0,
                        explanation: "Following the devastating Kalinga war (c. 261 BCE), Ashoka renounced warfare and carved edicts promoting compassion, animal welfare, and moral duty."
                    },
                    {
                        question: "Which mathematician of the Gupta era calculated Pi and proposed that Earth rotates on its axis?",
                        options: ["Aryabhata", "Varahamihira", "Brahmagupta", "Bhaskara I"],
                        answer: 0,
                        explanation: "In his seminal work 'Aryabhatiya' (499 CE), Aryabhata stated that the apparent motion of stars is caused by the rotation of Earth around its own axis."
                    }
                ]
            },

            medieval_india: {
                title: "Medieval Empires & Monuments Challenge",
                intro: "Explore the architectural wonders of the Cholas, Sultans, and Mughals.",
                questions: [
                    {
                        question: "The grand Brihadisvara Temple at Thanjavur was commissioned by which Chola monarch?",
                        options: ["Rajaraja Chola I", "Rajendra Chola I", "Kulothunga I", "Karikala Chola"],
                        answer: 0,
                        explanation: "Rajaraja Chola I completed this monumental all-granite temple in 1010 CE to celebrate Chola imperial power and devotion to Shiva."
                    },
                    {
                        question: "Which monument in Delhi is recognized as the world's tallest brick minaret?",
                        options: ["Qutub Minar", "Charminar", "Chand Minar", "Gol Gumbaz"],
                        answer: 0,
                        explanation: "Rising 72.5 meters, Qutub Minar was initiated by Qutb-ud-din Aibak in 1199 CE and completed by Sultan Iltutmish."
                    },
                    {
                        question: "What architectural feature gives the Taj Mahal its peerless visual harmony?",
                        options: ["Bilateral symmetry and white Makrana marble with Pietra Dura inlays", "Heavy uncarved granite boulders", "Asymmetrical multi-level pagodas", "Stained glass gothic arches"],
                        answer: 0,
                        explanation: "Every element of the Taj Mahal complex—from gardens to minarets—adheres strictly to bilateral axial symmetry around the central tomb."
                    }
                ]
            },

            freedom_modern: {
                title: "Freedom Journey & Republic Challenge",
                intro: "Recall key milestones of India's freedom struggle and democratic journey.",
                questions: [
                    {
                        question: "What historic non-violent march did Mahatma Gandhi lead in 1930 to protest the salt tax?",
                        options: ["Dandi Salt March", "Bardoli Satyagraha", "Champaran March", "Non-Cooperation Rally"],
                        answer: 0,
                        explanation: "Gandhi walked 240 miles from Sabarmati Ashram to Dandi on the Gujarat coast, producing salt from seawater in defiance of the British salt monopoly."
                    },
                    {
                        question: "Who served as the Chairman of the Drafting Committee for the Constitution of India?",
                        options: ["Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Sardar Vallabhbhai Patel", "Dr. Rajendra Prasad"],
                        answer: 0,
                        explanation: "Dr. Bhimrao Ramji Ambedkar chaired the Drafting Committee that synthesized democratic constitutional principles ensuring fundamental rights and social equality."
                    },
                    {
                        question: "On which date did the Constitution of India come into full legal effect?",
                        options: ["26 January 1950", "15 August 1947", "2 October 1948", "26 November 1949"],
                        answer: 0,
                        explanation: "While adopted on 26 November 1949, the Constitution officially took effect on 26 January 1950, celebrated annually as Republic Day."
                    }
                ]
            }
        },

        // =========================================================================
        // 6. GAMIFICATION: ACHIEVEMENTS & BADGES
        // =========================================================================
        achievements: [
            { id: "harappan_explorer", title: "Harappan Explorer", icon: "🏺", desc: "Construct an authentic Harappan settlement in the 3D City Builder game." },
            { id: "temple_architect", title: "Temple Architect", icon: "🛕", desc: "Assemble an Indian stone temple in its proper architectural order." },
            { id: "artifact_detective", title: "Artifact Detective", icon: "🔍", desc: "Successfully identify 3 historical artifacts in the 3D inspection viewer." },
            { id: "timeline_master", title: "Timeline Master", icon: "⏳", desc: "Arrange Indian history milestones into chronological sequence." },
            { id: "monument_detective", title: "Monument Detective", icon: "🏰", desc: "Discover hidden architectural hotspots across 3D monuments." },
            { id: "culture_virtuoso", title: "Culture Virtuoso", icon: "🎨", desc: "Complete the Cultural Object and traditional art discovery challenge." }
        ]
    };

    return data;
});
