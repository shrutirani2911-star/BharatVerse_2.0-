/* =========================================================
   HERITAGEQUEST — MASTER INTERACTIVE JAVASCRIPT
   100% Self-Contained: Works directly in VS Code Live Server,
   Direct Browser file opening, and Node.js / SQLite Server.
========================================================= */

/* =========================================================
   1. DOM HELPERS & TOAST
========================================================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function showToast(message) {
    const toast = $("#heritageToast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2400);
}
window.showToast = showToast;


/* =========================================================
   2. HERITAGEDATA (CENTRALIZED EDUCATIONAL DATASET)
========================================================= */

window.HeritageData = {
    // --- 11 HISTORICAL ERAS TIMELINE ---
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
                "Flourishing of Takshashila (Taxila) as an ancient pan-Asian center of medicine, statecraft, and debate."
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

    // --- 3D MONUMENTS ---
    learningToys3D: {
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
                didYouKnow: "The four minarets tilt slightly outward by a few degrees so that in the rare event of an earthquake, they fall safely away from the main dome!"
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
                didYouKnow: "Nearby stands the 1,600-year-old Gupta Iron Pillar that has resisted rust for over sixteen centuries due to a protective iron-hydrogen-phosphate layer!"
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
                didYouKnow: "Early Buddhist art did not depict the Buddha in human form; instead he was symbolized by his footprints (Buddhapaduka), empty throne, or the Wheel of Law!"
            }
        }
    },

    // --- 3D ARTIFACTS ---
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
            significance: "Depicts Shiva in the cosmic dance (Ananda Tandava), holding creation fire and damaru drum within a ring of flames.",
            howItWasUsed: "Processional deity carried out of inner sanctums during grand temple chariot festivals.",
            didYouKnow: "Modern physicists celebrated the Nataraja bronze as the world's most poetic metaphor for subatomic cosmic rhythm!",
            modelType: "nataraja"
        },
        {
            id: "punch_marked_coin",
            name: "Mauryan Silver Punch-Marked Coin (Karshapana)",
            period: "Maurya Empire (3rd century BCE)",
            region: "Pataliputra (Patna, Bihar)",
            material: "Beaten Silver with Multiple Symbol Punches",
            type: "Ancient Currency & Trade Instrument",
            significance: "India's earliest standardized imperial coinage, stamped with royal emblems such as the sun, six-armed symbol, and royal peacock.",
            howItWasUsed: "Standardized currency for pan-subcontinental commerce and state tax collection.",
            didYouKnow: "Punch-marked coins lacked human portraits; instead, state officials verified weight and silver purity by stamping tiny banker test punches!",
            modelType: "coin"
        }
    ],

    // --- 6 MINI-GAMES SPECIFICATIONS ---
    games: {
        cityBuilder: {
            id: "cityBuilder",
            name: "Build the Harappan City",
            goal: "Design a thriving Bronze Age settlement following authentic Harappan urban planning principles.",
            educationalTakeaway: "Teaches why grid layouts, standardized burnt bricks, public sanitation, and water management made Harappan cities the cleanest in the ancient world.",
            steps: [
                {
                    instruction: "Lay down the Main North-South Street to establish the city's grid-iron axis.",
                    options: ["Mud Path", "Wide Burnt-Brick Road", "Winding Mountain Pass"],
                    correctOptionIndex: 1,
                    explanation: "Harappan engineers aligned primary streets precisely north-south and east-west so natural winds swept through and naturally cleaned the city."
                },
                {
                    instruction: "Construct the Covered Drainage Channel alongside the thoroughfare.",
                    options: ["Open Waste Pit", "Covered Brick Drain with Silt Traps", "Direct River Dumping"],
                    correctOptionIndex: 1,
                    explanation: "Harappan drains were meticulously lined with burnt bricks and covered with limestone slabs that could be lifted for inspection."
                },
                {
                    instruction: "Build the Central Public Well for neighborhood drinking water.",
                    options: ["Trapezoidal Brick Well", "Unlined Dirt Hole", "Wooden Bucket Hoist"],
                    correctOptionIndex: 0,
                    explanation: "Harappan wells used wedge-shaped (trapezoidal) bricks that wedged firmly into place, preventing the well walls from caving inward."
                },
                {
                    instruction: "Erect the Raised Great Granary on the Citadel to safeguard emergency food reserves.",
                    options: ["Underground Dugout", "Elevated Granary with Air Vents", "Open Straw Barn"],
                    correctOptionIndex: 1,
                    explanation: "Granaries stood on raised brick foundations with floor air-ducts that circulated breezes under stored grain to prevent moisture and rot."
                },
                {
                    instruction: "Construct Courtyard Houses with entrances facing side-alleys rather than the noisy main avenue.",
                    options: ["Courtyard House facing side-lane", "Glass Storefront on main road", "Tall Thatched Hut"],
                    correctOptionIndex: 0,
                    explanation: "Residential doors intentionally opened onto quiet back alleys rather than main avenues, ensuring household privacy and insulation from street noise."
                }
            ]
        },
        templeBuilder: {
            id: "templeBuilder",
            name: "Build an Indian Temple",
            goal: "Assemble the sacred architectural components of a classical stone temple in their true cosmological order.",
            educationalTakeaway: "Reveals how Indian temple architecture maps sacred geometry: from the physical foundation (Earth) to the sanctum (Microcosm) and soaring Shikhara spire (Cosmos).",
            steps: [
                {
                    question: "What must be laid first to elevate the temple above ordinary ground?",
                    options: ["High Carved Stone Plinth (Adhisthana)", "The Spire Capstone", "The Wooden Roof"],
                    correctIndex: 0,
                    explanation: "The Adhisthana elevates the sacred temple compound, symbolizing the sacred mountain base and keeping dampness away from the sanctum."
                },
                {
                    question: "Where is the presiding deity placed at the spiritual heart of the temple?",
                    options: ["The Open Courtyard", "The Dark Cubic Inner Sanctum (Garbhagriha)", "The Entrance Gate"],
                    correctIndex: 1,
                    explanation: "The Garbhagriha ('womb chamber') is deliberately unadorned and windowless, representing the cosmic unmanifest state where meditation is focused."
                },
                {
                    question: "What hall is built in front of the sanctum for devotees, musicians, and sacred dance?",
                    options: ["Pillared Assembly Hall (Mandapa)", "The Defensive Watchtower", "The Royal Stable"],
                    correctIndex: 0,
                    explanation: "The Mandapa is a hypostyle hall supported by ornate columns carved with mythological narratives where classical arts were performed."
                },
                {
                    question: "What monumental superstructure rises directly over the inner sanctum toward the sky?",
                    options: ["Curved Mountainous Spire (Shikhara/Vimana)", "A Flat Wooden Terrace", "A Metal Radar Dome"],
                    correctIndex: 0,
                    explanation: "The Shikhara embodies Mount Meru, the cosmic axis, drawing the devotee's spiritual gaze from the physical world upwards."
                },
                {
                    question: "What sacred crowning elements seal the very pinnacle of the temple spire?",
                    options: ["Ribbed Disc (Amalaka) and Golden Pot (Kalasha)", "A Stone Cannon", "A Simple Clay Tile"],
                    correctIndex: 0,
                    explanation: "The sun-disc Amalaka and pot-shaped Kalasha crown the tower, symbolizing spiritual abundance and the cosmic vessel of life."
                }
            ]
        },
        matchArtifact: {
            id: "matchArtifact",
            name: "Match the Artifact",
            goal: "Examine rotating 3D historical artifacts and identify their true epoch, material, and civilizational purpose.",
            questions: [
                {
                    question: "Which civilization created this soapstone seal and what was its practical use?",
                    options: [
                        "Indus Valley Civilization — used for stamping clay tags on merchant trade goods",
                        "Mughal Empire — used as a personal royal signature ring",
                        "British Raj — used as a postal stamp for letters"
                    ],
                    correctIndex: 0,
                    explanation: "Harappan seals were carved from steatite soapstone, glazed, and pressed into wet clay affixed around ropes securing bales of traded goods."
                },
                {
                    question: "Which dynasty crafted this masterpiece using the lost-wax bronze process?",
                    options: [
                        "Chola Dynasty of Tamil Nadu — depicting Shiva's cosmic dance of creation and rhythm",
                        "Mauryan Empire — depicting Emperor Ashoka's victory over Kalinga",
                        "Delhi Sultanate — depicting courtly Persian musicians"
                    ],
                    correctIndex: 0,
                    explanation: "Chola bronze artisans perfected the Cire Perdue (lost-wax) technique, producing hollow and solid bronzes of unmatched dynamic balance."
                },
                {
                    question: "What is this silver object and during which imperial period was it circulated?",
                    options: [
                        "Silver Punch-Marked Karshapana of the Maurya Empire — used for standardized trade",
                        "Colonial Silver Rupee of Queen Victoria — minted in Calcutta",
                        "Ancient Roman Denarius imported by maritime merchants"
                    ],
                    correctIndex: 0,
                    explanation: "Mauryan Karshapanas were cut from silver sheets, adjusted to precise legal weight (approx 3.4g), and punched with official state verification marks."
                }
            ]
        },
        timelinePuzzle: {
            id: "timelinePuzzle",
            name: "Timeline Master Puzzle",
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
        monumentExplorerGame: {
            id: "monumentExplorerGame",
            name: "3D Monument Detective",
            goal: "Explore world-famous Indian monuments in 3D and locate hidden structural secrets.",
            challenges: [
                {
                    clue: "Find the structural element specifically engineered to prevent earthquake damage to the main white marble dome.",
                    correctHotspot: "Four Guard Minarets",
                    rewardText: "Discovered! The four minarets are angled slightly outward by approximately 2 degrees."
                },
                {
                    clue: "Locate the 1,600-year-old metallurgical wonder standing rust-free in the courtyard.",
                    correctHotspot: "Gupta Rust-Resistant Iron Pillar",
                    rewardText: "Discovered! The Gupta Iron Pillar contains a high phosphorus content forming a protective misawite iron film."
                },
                {
                    clue: "Inspect the ceremonial stone gateway featuring non-anthropomorphic Buddhist symbols.",
                    correctHotspot: "Carved Torana Gateway",
                    rewardText: "Discovered! The Toranas narrate Jataka stories using symbols like the Wheel (Dharmachakra) and footprints."
                }
            ]
        },
        culturalIdentifier: {
            id: "culturalIdentifier",
            name: "Cultural Object Identifier",
            goal: "Examine cultural artifacts and identify their origin, technique, and living regional community.",
            questions: [
                {
                    question: "Which region and natural materials define Madhubani geometric folk painting?",
                    options: [
                        "Mithila region of Bihar — painted using twigs, fingers, and natural dyes like turmeric and indigo",
                        "Rajasthan desert — painted exclusively with gold leaf on marble slabs",
                        "Kerala backwaters — carved into coconut shells"
                    ],
                    correctIndex: 0,
                    explanation: "Madhubani painting originated as ritual wall art (Kohbar) created by women in Mithila, utilizing rice paste and plant-derived pigments."
                },
                {
                    question: "What distinctive visual style characterizes traditional Warli art from Maharashtra?",
                    options: [
                        "Simple geometric shapes (circles, triangles, lines) painted on mud walls using white rice paste",
                        "Ultra-realistic oil portraits of royal emperors",
                        "Stained glass mosaic work imported from Europe"
                    ],
                    correctIndex: 0,
                    explanation: "Warli art uses circles (representing the Sun and Moon) and triangles (derived from mountains and pointed trees) to celebrate community and nature."
                }
            ]
        }
    },

    // --- ACHIEVEMENTS ---
    achievements: [
        { id: "harappan_explorer", title: "Harappan Explorer", icon: "🏺", desc: "Constructed an authentic Bronze Age city!" },
        { id: "temple_architect", title: "Temple Architect", icon: "🛕", desc: "Mastered sacred stone temple anatomy!" },
        { id: "artifact_detective", title: "Artifact Detective", icon: "🔍", desc: "Identified ancient historical artifacts!" },
        { id: "timeline_master", title: "Timeline Master", icon: "⏳", desc: "Mastered Indian historical chronology!" },
        { id: "monument_detective", title: "Monument Detective", icon: "🏰", desc: "Uncovered structural secrets of Indian monuments!" },
        { id: "culture_virtuoso", title: "Culture Virtuoso", icon: "🎨", desc: "Discovered living folk arts & traditions!" }
    ]
};


/* =========================================================
   3. PROGRESS & GAMIFICATION MANAGER
========================================================= */

class ProgressManager {
    constructor() {
        this.userId = localStorage.getItem('hq_user_id') || 'explorer_' + Math.random().toString(36).substr(2, 6);
        localStorage.setItem('hq_user_id', this.userId);

        this.xp = parseInt(localStorage.getItem('hq_xp') || '120', 10);
        this.level = Math.floor(this.xp / 100) + 1;
        this.completedChallenges = JSON.parse(localStorage.getItem('hq_challenges') || '["intro_tour"]');
        this.unlockedBadges = JSON.parse(localStorage.getItem('hq_badges') || '["curious_explorer"]');

        // --- NEW GAMIFICATION DATA ---
        // Coins start at 50 for welcome reward
        this.coins = parseInt(localStorage.getItem('hq_coins') !== null ? localStorage.getItem('hq_coins') : '50', 10);
        
        // Progression Stats: games played, won, streaks
        this.stats = JSON.parse(localStorage.getItem('hq_stats') || JSON.stringify({
            gamesPlayed: 0,
            gamesWon: 0,
            streak: 0,
            bestStreak: 0
        }));

        // High scores per game & difficulty: { [gameId]: { easy: { best: 0, prev: 0 }, medium: { best: 0, prev: 0 }, hard: { best: 0, prev: 0 } } }
        this.highScores = JSON.parse(localStorage.getItem('hq_highscores') || '{}');

        // Perks Inventory (usable in any game)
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

        this.isBackendAvailable = window.location.protocol.startsWith('http') && (window.location.port === '3000' || window.location.hostname === 'localhost');

        this.init();
    }

    async init() {
        this.renderUI();
        this.updateGameCardBadges();
        if (this.isBackendAvailable) {
            await this.syncWithBackend();
        }
    }

    async syncWithBackend() {
        try {
            const res = await fetch(`/api/progress?userId=${this.userId}`, { signal: AbortSignal.timeout(2000) });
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
            // Silently continue offline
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

    loadUserData(userData) {
        if (!userData) return;
        this.userId = userData.id || userData.username || this.userId;
        localStorage.setItem('hq_user_id', this.userId);
        if (userData.xp !== undefined) {
            this.xp = Number(userData.xp);
            this.level = Math.floor(this.xp / 100) + 1;
        }
        if (userData.coins !== undefined) {
            this.coins = Number(userData.coins);
        }
        if (userData.completedChallenges) {
            this.completedChallenges = Array.from(new Set([...this.completedChallenges, ...userData.completedChallenges]));
        }
        if (userData.unlockedBadges) {
            this.unlockedBadges = Array.from(new Set([...this.unlockedBadges, ...userData.unlockedBadges]));
        }
        if (userData.stats) {
            this.stats = { ...this.stats, ...userData.stats };
        }
        this.saveLocal();
        this.renderUI();
        this.updateGameCardBadges();
    }

    // --- COIN ECONOMY ---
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

    // --- PERKS & POWER-UPS ---
    usePerk(perkType) {
        // perkType: 'hints' | 'lives' | 'timeBoosts' | 'skips'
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

        // Auto purchase with coins if available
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

    // --- HIGH SCORES & STATS TRACKING ---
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

        // Send to backend if available
        if (this.isBackendAvailable) {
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
        }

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
        // Calculate based on distinct games played (15 total), badges earned (6), and current level
        const uniqueGames = Object.keys(this.highScores).length;
        const totalGames = 15;
        const gameProgress = Math.min(uniqueGames / totalGames, 1) * 60; // 60%
        const badgeProgress = Math.min((this.unlockedBadges?.length || 1) / 6, 1) * 25; // 25%
        const levelProgress = Math.min(this.level / 10, 1) * 15; // 15%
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
            showToast(`🎉 Level Up! You are now Level ${this.level}: ${this.getPlayerTitle()}! (+25 Coins Bonus)`);
        }

        if (this.isBackendAvailable) {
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
    }

    // --- SOUND SYNTHESIZER (No external assets required!) ---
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
                osc.frequency.setValueAtTime(523.25, now); // C5
                osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
                osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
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
                osc.frequency.setValueAtTime(987.77, now); // B5
                osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6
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
                // Fanfare notes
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
        // Navbar elements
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

        // Gamification Dashboard Hub elements (if mounted)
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

        // Perks counts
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

        if (window.authManager && typeof window.authManager.updateProgressDisplay === 'function') {
            window.authManager.updateProgressDisplay(this);
        }
    }

    updateGameCardBadges() {
        // Update best score badges on game cards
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
                if (cardIcon && cardIcon.parentNode === card && cardIcon.nextSibling) {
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
        const badges = window.HeritageData?.achievements || [];
        const badge = badges.find(b => b.id === badgeId) || {
            title: "Heritage Explorer",
            icon: "🏆",
            desc: "Completed an important historical challenge!"
        };
        this.playSound('victory');
        this.addCoins(30, "Badge Trophy Award!");
        showToast(`🏅 Badge Unlocked: ${badge.icon} ${badge.title}! (+50 XP & +30 Coins)`);
    }
}

window.progressManager = new ProgressManager();

/* =========================================================
   3.5 AUTHENTICATION & EXPLORER PASSPORT MANAGER
========================================================= */

class AuthManager {
    constructor() {
        this.avatars = [
            {
                id: 'maharaja',
                title: 'Royal Maharaja',
                era: 'Imperial Dynasties',
                icon: 'fa-solid fa-crown',
                color: '#f59e0b',
                svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#1b120a" stroke="#f59e0b" stroke-width="3"/><circle cx="50" cy="54" r="26" fill="#e0a96d"/><path d="M 28 42 C 28 26, 72 26, 72 42 C 72 32, 28 32, 28 42 Z" fill="#d97706"/><path d="M 32 38 Q 50 18 68 38 Q 50 26 32 38 Z" fill="#b45309"/><path d="M 50 24 Q 46 8 50 4 Q 54 8 50 24 Z" fill="#ef4444"/><circle cx="50" cy="24" r="4" fill="#fbbf24"/><line x1="50" y1="40" x2="50" y2="48" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="50" r="1.5" fill="#fbbf24"/><circle cx="42" cy="52" r="2.5" fill="#1e1b18"/><circle cx="58" cy="52" r="2.5" fill="#1e1b18"/><path d="M 44 64 Q 50 69 56 64" fill="none" stroke="#78350f" stroke-width="2" stroke-linecap="round"/><path d="M 40 60 Q 46 62 50 59 Q 54 62 60 60 Q 56 64 50 61 Q 44 64 40 60 Z" fill="#29180d"/><path d="M 34 76 Q 50 90 66 76" fill="none" stroke="#fbbf24" stroke-width="3"/><circle cx="50" cy="85" r="4" fill="#10b981"/></svg>`
            },
            {
                id: 'scholar',
                title: 'Vedic Scholar',
                era: 'Ancient Nalanda & Taxila',
                icon: 'fa-solid fa-graduation-cap',
                color: '#3b82f6',
                svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#101827" stroke="#3b82f6" stroke-width="3"/><circle cx="50" cy="54" r="26" fill="#e2a878"/><circle cx="50" cy="24" r="9" fill="#1e1b18"/><line x1="42" y1="42" x2="58" y2="42" stroke="#e2e8f0" stroke-width="1.5"/><line x1="40" y1="45" x2="60" y2="45" stroke="#e2e8f0" stroke-width="1.5"/><line x1="42" y1="48" x2="58" y2="48" stroke="#e2e8f0" stroke-width="1.5"/><circle cx="50" cy="45" r="2" fill="#ef4444"/><circle cx="42" cy="54" r="2.5" fill="#1e1b18"/><circle cx="58" cy="54" r="2.5" fill="#1e1b18"/><path d="M 44 66 Q 50 71 56 66" fill="none" stroke="#78350f" stroke-width="2" stroke-linecap="round"/><path d="M 32 78 Q 50 94 68 78" fill="none" stroke="#92400e" stroke-width="4" stroke-dasharray="4,2"/><path d="M 28 82 L 48 98 L 40 100 L 22 88 Z" fill="#ea580c"/></svg>`
            },
            {
                id: 'artisan',
                title: 'Harappan Artisan',
                era: 'Indus Valley Bronze Age',
                icon: 'fa-solid fa-hammer',
                color: '#10b981',
                svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#0f1f17" stroke="#10b981" stroke-width="3"/><circle cx="50" cy="54" r="26" fill="#c68a4c"/><path d="M 24 44 Q 50 36 76 44" fill="none" stroke="#f59e0b" stroke-width="4"/><circle cx="50" cy="40" r="5" fill="#d97706" stroke="#fef08a" stroke-width="1.5"/><path d="M 28 78 Q 50 92 72 78" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="5,2"/><rect x="46" y="84" width="8" height="8" rx="2" fill="#2563eb" transform="rotate(45 50 88)"/><circle cx="42" cy="54" r="2.5" fill="#1e1b18"/><circle cx="58" cy="54" r="2.5" fill="#1e1b18"/><path d="M 44 66 Q 50 70 56 66" fill="none" stroke="#5c2e0b" stroke-width="2" stroke-linecap="round"/></svg>`
            },
            {
                id: 'admiral',
                title: 'Chola Admiral',
                era: 'Imperial Maritime Power',
                icon: 'fa-solid fa-anchor',
                color: '#06b6d4',
                svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#0b1720" stroke="#06b6d4" stroke-width="3"/><circle cx="50" cy="54" r="26" fill="#bf8347"/><path d="M 30 38 Q 50 14 70 38 L 74 44 L 26 44 Z" fill="#b45309"/><path d="M 42 22 Q 50 10 58 22 Z" fill="#fbbf24"/><circle cx="50" cy="34" r="4" fill="#ef4444"/><circle cx="42" cy="53" r="2.5" fill="#1e1b18"/><circle cx="58" cy="53" r="2.5" fill="#1e1b18"/><path d="M 38 60 Q 50 63 62 60" fill="none" stroke="#29180d" stroke-width="3" stroke-linecap="round"/><path d="M 30 76 Q 50 88 70 76 L 66 94 Q 50 100 34 94 Z" fill="#d97706" stroke="#fbbf24" stroke-width="2"/></svg>`
            },
            {
                id: 'warrior',
                title: 'Maratha Warrior',
                era: 'Swarajya Stronghold',
                icon: 'fa-solid fa-shield-halved',
                color: '#ea580c',
                svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#1b0e07" stroke="#ea580c" stroke-width="3"/><circle cx="50" cy="54" r="26" fill="#c68a4c"/><path d="M 24 42 Q 50 20 76 34 Q 78 46 72 46 Q 50 36 24 42 Z" fill="#ea580c"/><path d="M 70 36 Q 86 38 82 54 L 72 46 Z" fill="#c2410c"/><path d="M 46 44 A 4 4 0 0 0 54 44 A 3 3 0 0 1 46 44 Z" fill="#ef4444"/><circle cx="42" cy="53" r="2.5" fill="#1e1b18"/><circle cx="58" cy="53" r="2.5" fill="#1e1b18"/><path d="M 38 61 Q 45 64 50 60 Q 55 64 62 61 Q 57 66 50 63 Q 43 66 38 61 Z" fill="#1e1b18"/><path d="M 30 76 Q 50 90 70 76" fill="none" stroke="#fbbf24" stroke-width="2.5"/></svg>`
            },
            {
                id: 'astronomer',
                title: 'Modern Chronicler',
                era: 'Modern Bharat & Cosmos',
                icon: 'fa-solid fa-compass',
                color: '#8b5cf6',
                svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#120c24" stroke="#8b5cf6" stroke-width="3"/><circle cx="50" cy="54" r="26" fill="#e2a878"/><path d="M 28 44 Q 50 24 72 40 Q 64 30 50 30 Q 36 30 28 44 Z" fill="#1e1b18"/><rect x="36" y="48" width="12" height="9" rx="2" fill="none" stroke="#fbbf24" stroke-width="1.8"/><rect x="52" y="48" width="12" height="9" rx="2" fill="none" stroke="#fbbf24" stroke-width="1.8"/><line x1="48" y1="52" x2="52" y2="52" stroke="#fbbf24" stroke-width="1.5"/><circle cx="42" cy="52" r="2" fill="#1e1b18"/><circle cx="58" cy="52" r="2.5" fill="#1e1b18"/><path d="M 44 66 Q 50 71 56 66" fill="none" stroke="#78350f" stroke-width="2" stroke-linecap="round"/><path d="M 34 78 L 46 96 L 50 84 L 54 96 L 66 78" fill="#4c1d95"/><circle cx="40" cy="85" r="3.5" fill="#f97316"/><circle cx="40" cy="85" r="2.2" fill="#ffffff"/><circle cx="40" cy="85" r="1" fill="#10b981"/></svg>`
            }
        ];

        this.demoPersonas = {
            chronicler: {
                id: 'exp_chronicler',
                name: 'Kanhaiya (Royal Chronicler)',
                username: 'royal_chronicler',
                email: 'chronicler@heritagequest.in',
                avatar: 'maharaja',
                role: 'Royal Chronicler',
                level: 5,
                xp: 540,
                coins: 320,
                dateJoined: 'September 2026',
                bio: 'Imperial durbar chronicler navigating ancient monuments, royal regalia, and living folk traditions.',
                completedChallenges: ['intro_tour', 'monument_detective', 'history_virtuoso'],
                unlockedBadges: ['curious_explorer', 'monument_detective', 'culture_virtuoso', 'royal_chronicler'],
                stats: { gamesPlayed: 14, gamesWon: 12, streak: 5, bestStreak: 8 }
            },
            scholar: {
                id: 'exp_scholar',
                name: 'Aryavarta Acharya',
                username: 'vedic_scholar',
                email: 'scholar@nalanda.edu',
                avatar: 'scholar',
                role: 'Vedic Scholar',
                level: 3,
                xp: 310,
                coins: 180,
                dateJoined: 'September 2026',
                bio: 'Nalanda Mahavihara researcher dedicated to sacred architecture, iron metallurgy, and Sanskrit literature.',
                completedChallenges: ['intro_tour', 'ancient_knowledge'],
                unlockedBadges: ['curious_explorer', 'culture_virtuoso'],
                stats: { gamesPlayed: 8, gamesWon: 6, streak: 3, bestStreak: 4 }
            },
            artisan: {
                id: 'exp_artisan',
                name: 'Lothal Mariner',
                username: 'harappan_builder',
                email: 'artisan@harappa.gov',
                avatar: 'artisan',
                role: 'Harappan Pioneer',
                level: 2,
                xp: 160,
                coins: 90,
                dateJoined: 'September 2026',
                bio: 'Bronze Age civil engineer mastering Lothal tidal docks, kiln-baked drainage, and steatite unicorn seals.',
                completedChallenges: ['intro_tour'],
                unlockedBadges: ['curious_explorer'],
                stats: { gamesPlayed: 4, gamesWon: 3, streak: 2, bestStreak: 2 }
            }
        };

        this.currentUser = null;
        this.init();
    }

    getAvatar(id) {
        return this.avatars.find(a => a.id === id) || this.avatars[0];
    }

    getAvatarDataUri(id) {
        const av = this.getAvatar(id);
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(av.svg);
    }

    init() {
        // Load active user session from localStorage
        const stored = localStorage.getItem('hq_auth_user');
        if (stored) {
            try {
                this.currentUser = JSON.parse(stored);
                if (window.progressManager) {
                    window.progressManager.loadUserData(this.currentUser);
                }
            } catch (e) {
                this.currentUser = null;
            }
        }

        this.renderAvatarSelectors();
        this.bindEvents();
        this.renderAuthUI();
    }

    renderAvatarSelectors() {
        const grids = [
            document.getElementById('avatarSelectorGrid'),
            document.getElementById('editAvatarGrid')
        ];

        grids.forEach(grid => {
            if (!grid) return;
            grid.innerHTML = '';
            this.avatars.forEach((av, idx) => {
                const card = document.createElement('div');
                card.className = `avatar-option-card ${idx === 0 ? 'selected' : ''}`;
                card.dataset.avatar = av.id;
                card.innerHTML = `
                    <div class="avatar-preview-box">
                        <img src="${this.getAvatarDataUri(av.id)}" alt="${av.title}" style="width:100%; height:100%; border-radius:50%;">
                    </div>
                    <span class="avatar-name-label">${av.title}</span>
                    <span class="avatar-era-sub">${av.era}</span>
                `;
                card.onclick = () => {
                    const parent = card.parentElement;
                    parent.querySelectorAll('.avatar-option-card').forEach(c => c.classList.remove('selected'));
                    card.classList.add('selected');
                    const input = parent.id === 'avatarSelectorGrid'
                        ? document.getElementById('selectedAvatarId')
                        : document.getElementById('editSelectedAvatarId');
                    if (input) input.value = av.id;
                };
                grid.appendChild(card);
            });
        });
    }

    bindEvents() {
        // Navbar Login button
        const loginBtn = document.getElementById('navLoginBtn');
        if (loginBtn) {
            loginBtn.onclick = () => this.openAuthModal('signin');
        }

        // Navbar User Profile Pill (dropdown toggle)
        const userPill = document.getElementById('navUserPill');
        const userDropdown = document.getElementById('navUserDropdown');
        if (userPill && userDropdown) {
            userPill.onclick = (e) => {
                e.stopPropagation();
                userDropdown.classList.toggle('show');
                userPill.classList.toggle('active', userDropdown.classList.contains('show'));
            };

            window.addEventListener('click', (e) => {
                if (!userPill.contains(e.target) && !userDropdown.contains(e.target)) {
                    userDropdown.classList.remove('show');
                    userPill.classList.remove('active');
                }
            });
        }

        // Auth Modal Close & Overlay
        const authModal = document.getElementById('authModal');
        const authCloseBtn = document.getElementById('authModalCloseBtn');
        const authOverlay = document.getElementById('authModalOverlay');
        if (authCloseBtn) authCloseBtn.onclick = () => this.closeAuthModal();
        if (authOverlay) authOverlay.onclick = () => this.closeAuthModal();

        // Auth Tabs
        const tabBtns = document.querySelectorAll('.auth-tab-btn');
        tabBtns.forEach(btn => {
            btn.onclick = () => this.switchTab(btn.dataset.tab);
        });

        // Password visibility toggle
        const pwdToggle = document.getElementById('loginPwdToggle');
        const pwdInput = document.getElementById('loginPassword');
        if (pwdToggle && pwdInput) {
            pwdToggle.onclick = () => {
                const isPwd = pwdInput.type === 'password';
                pwdInput.type = isPwd ? 'text' : 'password';
                pwdToggle.innerHTML = isPwd ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
            };
        }

        // Sign In Form submit
        const signInForm = document.getElementById('authSignInPanel');
        if (signInForm) {
            signInForm.onsubmit = (e) => this.handleSignIn(e);
        }

        // Sign Up Form submit
        const signUpForm = document.getElementById('authSignUpPanel');
        if (signUpForm) {
            signUpForm.onsubmit = (e) => this.handleSignUp(e);
        }

        // Demo Logins
        document.querySelectorAll('[data-demo]').forEach(el => {
            el.onclick = (e) => {
                e.preventDefault();
                const key = el.dataset.demo;
                if (key) this.handleDemoLogin(key);
            };
        });

        // User Dropdown Items
        const openPassportBtn = document.getElementById('openPassportBtn');
        if (openPassportBtn) openPassportBtn.onclick = () => this.openPassportModal();

        const openEditProfileBtn = document.getElementById('openEditProfileBtn');
        if (openEditProfileBtn) openEditProfileBtn.onclick = () => this.openEditProfileModal();

        const switchAccountBtn = document.getElementById('switchAccountBtn');
        if (switchAccountBtn) switchAccountBtn.onclick = () => {
            if (userDropdown) userDropdown.classList.remove('show');
            if (userPill) userPill.classList.remove('active');
            this.openAuthModal('signin');
        };

        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) logoutBtn.onclick = () => this.logout();

        // Passport Modal Close & Overlay
        const passportModal = document.getElementById('userPassportModal');
        const passportCloseBtn = document.getElementById('passportModalCloseBtn');
        const passportOverlay = document.getElementById('passportModalOverlay');
        if (passportCloseBtn) passportCloseBtn.onclick = () => this.closePassportModal();
        if (passportOverlay) passportOverlay.onclick = () => this.closePassportModal();

        const passportLogoutBtn = document.getElementById('passportLogoutBtn');
        if (passportLogoutBtn) passportLogoutBtn.onclick = () => {
            this.closePassportModal();
            this.logout();
        };

        const passportPlayRunnerBtn = document.getElementById('passportPlayRunnerBtn');
        if (passportPlayRunnerBtn) passportPlayRunnerBtn.onclick = () => {
            this.closePassportModal();
            const runnerBtn = document.getElementById('navOpenRunnerToyBtn');
            if (runnerBtn) runnerBtn.click();
        };

        const passportEditProfileBtn = document.getElementById('passportEditProfileBtn');
        if (passportEditProfileBtn) passportEditProfileBtn.onclick = () => {
            this.closePassportModal();
            this.openEditProfileModal();
        };

        // Edit Profile Form
        const editForm = document.getElementById('editProfileForm');
        if (editForm) editForm.onsubmit = (e) => this.handleSaveProfile(e);

        const editCloseBtn = document.getElementById('editModalCloseBtn');
        const editOverlay = document.getElementById('editModalOverlay');
        const cancelEditBtn = document.getElementById('cancelEditProfileBtn');
        if (editCloseBtn) editCloseBtn.onclick = () => this.closeEditProfileModal();
        if (editOverlay) editOverlay.onclick = () => this.closeEditProfileModal();
        if (cancelEditBtn) cancelEditBtn.onclick = () => this.closeEditProfileModal();

        // Global search shortcut (Ctrl + K / Cmd + K)
        window.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
                e.preventDefault();
                const searchInp = document.getElementById('globalSearchInput');
                if (searchInp) {
                    searchInp.focus();
                    searchInp.select();
                }
            } else if (e.key === 'Escape') {
                this.closeAuthModal();
                this.closePassportModal();
                this.closeEditProfileModal();
            }
        });
    }

    openAuthModal(defaultTab = 'signin') {
        const modal = document.getElementById('authModal');
        if (!modal) return;
        this.clearFeedback();
        this.switchTab(defaultTab);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeAuthModal() {
        const modal = document.getElementById('authModal');
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    switchTab(tabKey) {
        document.querySelectorAll('.auth-tab-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.tab === tabKey);
            b.setAttribute('aria-selected', b.dataset.tab === tabKey ? 'true' : 'false');
        });

        document.querySelectorAll('.auth-tab-panel').forEach(p => {
            const matches = p.dataset.panel === tabKey;
            p.style.display = matches ? 'flex' : 'none';
            p.classList.toggle('active', matches);
        });

        this.clearFeedback();
    }

    showFeedback(msg, isError = false) {
        const banner = document.getElementById('authFeedbackBanner');
        if (!banner) return;
        banner.className = `auth-feedback-banner ${isError ? 'error' : 'success'}`;
        banner.innerHTML = `<i class="fa-solid ${isError ? 'fa-triangle-exclamation' : 'fa-circle-check'}"></i> <span>${msg}</span>`;
        banner.style.display = 'flex';
    }

    clearFeedback() {
        const banner = document.getElementById('authFeedbackBanner');
        if (banner) banner.style.display = 'none';
    }

    handleSignIn(e) {
        e.preventDefault();
        const idInput = document.getElementById('loginIdentifier');
        const pwdInput = document.getElementById('loginPassword');
        const identifier = idInput ? idInput.value.trim() : '';
        const password = pwdInput ? pwdInput.value : '';

        if (!identifier || !password) {
            this.showFeedback('Please provide your username/email and password.', true);
            return;
        }

        // Check if matching any stored user or demo persona
        const allUsers = JSON.parse(localStorage.getItem('hq_all_users') || '[]');
        let user = allUsers.find(u => 
            u.username.toLowerCase() === identifier.toLowerCase() || 
            (u.email && u.email.toLowerCase() === identifier.toLowerCase())
        );

        if (!user) {
            // Check if matching demo personas by username or keyword
            const demoMatch = Object.values(this.demoPersonas).find(d => 
                d.username.toLowerCase() === identifier.toLowerCase() || 
                d.email.toLowerCase() === identifier.toLowerCase() ||
                d.name.toLowerCase().includes(identifier.toLowerCase())
            );
            if (demoMatch) {
                user = demoMatch;
            }
        }

        if (!user) {
            // Create user on the fly for seamless friendly login
            const baseName = identifier.split('@')[0].replace(/[._-]/g, ' ');
            const capitalized = baseName.charAt(0).toUpperCase() + baseName.slice(1);
            user = {
                id: 'exp_' + identifier.toLowerCase().replace(/[^a-z0-9]/g, ''),
                name: capitalized,
                username: identifier.toLowerCase().replace(/[^a-z0-9_]/g, ''),
                email: identifier.includes('@') ? identifier : `${identifier}@heritagequest.in`,
                avatar: 'maharaja',
                role: 'Heritage Explorer',
                level: window.progressManager ? window.progressManager.level : 1,
                xp: window.progressManager ? window.progressManager.xp : 120,
                coins: window.progressManager ? window.progressManager.coins : 50,
                dateJoined: 'September 2026',
                completedChallenges: window.progressManager ? window.progressManager.completedChallenges : ['intro_tour'],
                unlockedBadges: window.progressManager ? window.progressManager.unlockedBadges : ['curious_explorer'],
                stats: window.progressManager ? window.progressManager.stats : { gamesPlayed: 0, gamesWon: 0, streak: 0, bestStreak: 0 }
            };
        }

        this.setCurrentUser(user);
        this.showFeedback(`Welcome back, ${user.name}! Entry granted.`, false);
        setTimeout(() => {
            this.closeAuthModal();
            if (window.showToast) window.showToast(`✨ Welcome to HeritageQuest, ${user.name}!`);
        }, 600);
    }

    handleSignUp(e) {
        e.preventDefault();
        const nameInp = document.getElementById('registerName');
        const usernameInp = document.getElementById('registerUsername');
        const emailInp = document.getElementById('registerEmail');
        const pwdInp = document.getElementById('registerPassword');
        const confirmInp = document.getElementById('registerConfirmPassword');
        const avatarInp = document.getElementById('selectedAvatarId');

        const name = nameInp ? nameInp.value.trim() : '';
        const username = usernameInp ? usernameInp.value.trim() : '';
        const email = emailInp ? emailInp.value.trim() : '';
        const password = pwdInp ? pwdInp.value : '';
        const confirm = confirmInp ? confirmInp.value : '';
        const avatar = avatarInp ? avatarInp.value : 'maharaja';

        if (!name || !username || !email) {
            this.showFeedback('Please fill in all required fields.', true);
            return;
        }

        if (password.length < 6) {
            this.showFeedback('Password must be at least 6 characters long.', true);
            return;
        }

        if (password !== confirm) {
            this.showFeedback('Passwords do not match. Please re-check.', true);
            return;
        }

        const allUsers = JSON.parse(localStorage.getItem('hq_all_users') || '[]');
        if (allUsers.some(u => u.username.toLowerCase() === username.toLowerCase())) {
            this.showFeedback('This Explorer username is already taken. Please choose another.', true);
            return;
        }

        const newUser = {
            id: 'exp_' + username.toLowerCase().replace(/[^a-z0-9_]/g, ''),
            name,
            username: username.toLowerCase(),
            email,
            avatar,
            role: 'Novice Explorer',
            level: 1,
            xp: 120,
            coins: 50,
            dateJoined: 'September 2026',
            completedChallenges: ['intro_tour'],
            unlockedBadges: ['curious_explorer'],
            stats: { gamesPlayed: 0, gamesWon: 0, streak: 0, bestStreak: 0 }
        };

        allUsers.push(newUser);
        localStorage.setItem('hq_all_users', JSON.stringify(allUsers));

        this.setCurrentUser(newUser);
        this.showFeedback(`Explorer profile created! Welcome, ${newUser.name}.`, false);
        setTimeout(() => {
            this.closeAuthModal();
            if (window.showToast) window.showToast(`👑 Welcome, Explorer ${newUser.name}! Your journey begins.`);
        }, 600);
    }

    handleDemoLogin(key) {
        const persona = this.demoPersonas[key];
        if (!persona) return;

        this.setCurrentUser(persona);
        this.showFeedback(`Logged in as ${persona.name}!`, false);
        setTimeout(() => {
            this.closeAuthModal();
            if (window.showToast) window.showToast(`✨ Logged in as ${persona.role}: ${persona.name}`);
        }, 500);
    }

    setCurrentUser(user) {
        this.currentUser = { ...user };
        localStorage.setItem('hq_auth_user', JSON.stringify(this.currentUser));
        localStorage.setItem('hq_user_id', this.currentUser.id);

        if (window.progressManager) {
            window.progressManager.loadUserData(this.currentUser);
        }

        this.renderAuthUI();
    }

    logout() {
        const userName = this.currentUser ? this.currentUser.name : 'Explorer';
        this.currentUser = null;
        localStorage.removeItem('hq_auth_user');

        const userDropdown = document.getElementById('navUserDropdown');
        if (userDropdown) userDropdown.classList.remove('show');
        const userPill = document.getElementById('navUserPill');
        if (userPill) userPill.classList.remove('active');

        this.renderAuthUI();
        if (window.showToast) window.showToast(`👋 Logged out. Browsing as Guest Explorer.`);
    }

    renderAuthUI() {
        const loginBtn = document.getElementById('navLoginBtn');
        const userPill = document.getElementById('navUserPill');
        const drawerUserCard = document.getElementById('drawerUserCard');

        if (this.currentUser) {
            // Logged in
            if (loginBtn) loginBtn.style.display = 'none';
            if (userPill) userPill.style.display = 'inline-flex';

            const avDataUri = this.getAvatarDataUri(this.currentUser.avatar);

            // Update Navbar User Pill
            const navAvatar = document.getElementById('navUserAvatar');
            const navName = document.getElementById('navUserName');
            const navRank = document.getElementById('navUserRank');
            if (navAvatar) navAvatar.src = avDataUri;
            if (navName) navName.textContent = this.currentUser.name.split(' ')[0];
            if (navRank) navRank.textContent = `Lvl ${window.progressManager ? window.progressManager.level : (this.currentUser.level || 1)}`;

            // Update User Dropdown
            const dropAvatar = document.getElementById('dropdownUserAvatar');
            const dropName = document.getElementById('dropdownUserName');
            const dropRole = document.getElementById('dropdownUserRole');
            const dropId = document.getElementById('dropdownUserId');
            const dropLvl = document.getElementById('dropdownUserLevel');
            const dropCoins = document.getElementById('dropdownUserCoins');
            const dropBadges = document.getElementById('dropdownUserBadges');

            if (dropAvatar) dropAvatar.src = avDataUri;
            if (dropName) dropName.textContent = this.currentUser.name;
            if (dropRole) dropRole.textContent = this.currentUser.role || (window.progressManager ? window.progressManager.getPlayerTitle() : 'Heritage Explorer');
            if (dropId) dropId.textContent = `ID: #${this.currentUser.id.toUpperCase().slice(-7)}`;
            if (dropLvl) dropLvl.textContent = `Lvl ${window.progressManager ? window.progressManager.level : (this.currentUser.level || 1)}`;
            if (dropCoins) dropCoins.textContent = window.progressManager ? window.progressManager.coins : (this.currentUser.coins || 50);
            if (dropBadges) dropBadges.textContent = window.progressManager ? window.progressManager.unlockedBadges.length : (this.currentUser.unlockedBadges?.length || 1);

            // Update Mobile Drawer Card
            if (drawerUserCard) {
                const pm = window.progressManager;
                const level = pm ? pm.level : (this.currentUser.level || 1);
                const xp = pm ? pm.xp : (this.currentUser.xp || 120);
                const coins = pm ? pm.coins : (this.currentUser.coins || 50);

                drawerUserCard.innerHTML = `
                    <div style="display:flex; align-items:center; justify-content:space-between; width:100%;">
                        <div style="display:flex; align-items:center; gap:10px;">
                            <img src="${avDataUri}" alt="Avatar" style="width:42px; height:42px; border-radius:50%; border:2px solid var(--gold); object-fit:cover;">
                            <div>
                                <strong style="color:#fff; font-size:0.95rem; display:block;">${this.currentUser.name}</strong>
                                <small style="color:var(--gold); font-size:0.75rem;">${dropRole ? dropRole.textContent : 'Explorer'} • Lvl ${level}</small>
                            </div>
                        </div>
                        <button type="button" class="primary-btn" id="drawerPassportBtn" style="padding:6px 12px; font-size:0.75rem;">
                            Passport
                        </button>
                    </div>
                    <div style="display:flex; align-items:center; justify-content:space-between; width:100%; margin-top:10px; padding-top:8px; border-top:1px solid rgba(255,255,255,0.08); font-size:0.8rem;">
                        <div style="display:flex; align-items:center; gap:6px; color:#ffd700;">
                            <i class="fa-solid fa-coins"></i> <span id="drawerCoinsVal">${coins}</span> Coins
                        </div>
                        <div style="display:flex; align-items:center; gap:6px; color:#5eead4;">
                            <i class="fa-solid fa-bolt"></i> <span id="drawerXPVal">${xp}</span> XP
                        </div>
                    </div>
                `;
                const drawerPassBtn = document.getElementById('drawerPassportBtn');
                if (drawerPassBtn) {
                    drawerPassBtn.onclick = () => {
                        if (window.closeNavDrawer) window.closeNavDrawer();
                        else {
                            const navLinks = document.getElementById('navLinks');
                            if (navLinks) navLinks.classList.remove('active');
                        }
                        this.openPassportModal();
                    };
                }
            }
        } else {
            // Guest mode
            if (loginBtn) loginBtn.style.display = 'inline-flex';
            if (userPill) userPill.style.display = 'none';

            if (drawerUserCard) {
                const pm = window.progressManager;
                const level = pm ? pm.level : 1;
                const xp = pm ? pm.xp : 0;
                const coins = pm ? pm.coins : 50;

                drawerUserCard.innerHTML = `
                    <div style="display:flex; align-items:center; justify-content:space-between; width:100%;">
                        <div style="display:flex; align-items:center; gap:10px;">
                            <div style="width:38px; height:38px; border-radius:50%; background:rgba(255,255,255,0.08); display:flex; align-items:center; justify-content:center; color:var(--gold);">
                                <i class="fa-solid fa-user"></i>
                            </div>
                            <div>
                                <strong style="color:#fff; font-size:0.92rem; display:block;">Guest Explorer</strong>
                                <small style="color:var(--muted); font-size:0.75rem;">Sign in to sync your progress</small>
                            </div>
                        </div>
                        <button type="button" class="nav-login-btn" id="drawerLoginBtn" style="padding:6px 14px; font-size:0.8rem;">
                            Log In
                        </button>
                    </div>
                    <div style="display:flex; align-items:center; justify-content:space-between; width:100%; margin-top:10px; padding-top:8px; border-top:1px solid rgba(255,255,255,0.08); font-size:0.8rem;">
                        <div style="display:flex; align-items:center; gap:6px; color:#ffd700;">
                            <i class="fa-solid fa-coins"></i> <span id="drawerCoinsVal">${coins}</span> Coins
                        </div>
                        <div style="display:flex; align-items:center; gap:6px; color:#5eead4;">
                            <i class="fa-solid fa-bolt"></i> <span id="drawerXPVal">${xp}</span> XP (Lvl ${level})
                        </div>
                    </div>
                `;
                const drawerLoginBtn = document.getElementById('drawerLoginBtn');
                if (drawerLoginBtn) {
                    drawerLoginBtn.onclick = () => {
                        if (window.closeNavDrawer) window.closeNavDrawer();
                        else {
                            const navLinks = document.getElementById('navLinks');
                            if (navLinks) navLinks.classList.remove('active');
                        }
                        this.openAuthModal('signin');
                    };
                }
            }
        }
    }

    updateProgressDisplay(pm) {
        if (!pm) return;
        const dropLvl = document.getElementById('dropdownUserLevel');
        const dropCoins = document.getElementById('dropdownUserCoins');
        const dropBadges = document.getElementById('dropdownUserBadges');
        const navRank = document.getElementById('navUserRank');
        const drawerCoins = document.getElementById('drawerCoinsVal');
        const drawerXP = document.getElementById('drawerXPVal');

        if (dropLvl) dropLvl.textContent = `Lvl ${pm.level}`;
        if (dropCoins) dropCoins.textContent = pm.coins;
        if (dropBadges) dropBadges.textContent = pm.unlockedBadges ? pm.unlockedBadges.length : 1;
        if (navRank) navRank.textContent = `Lvl ${pm.level}`;
        if (drawerCoins) drawerCoins.textContent = pm.coins;
        if (drawerXP) drawerXP.textContent = pm.xp;
    }

    openPassportModal() {
        const modal = document.getElementById('userPassportModal');
        if (!modal) return;

        const pm = window.progressManager;
        const user = this.currentUser || {
            name: 'Guest Explorer',
            avatar: 'maharaja',
            role: pm ? pm.getPlayerTitle() : 'Novice Explorer',
            id: pm ? pm.userId : 'guest_001',
            dateJoined: 'September 2026',
            bio: 'Honorary explorer traveling across India\'s 9 historical civilizations.'
        };

        const avDataUri = this.getAvatarDataUri(user.avatar);
        const passAvatar = document.getElementById('passportAvatarImg');
        const passLvlTag = document.getElementById('passportLevelTag');
        const passName = document.getElementById('passportName');
        const passRank = document.getElementById('passportRank');
        const passId = document.getElementById('passportUserIdTag');
        const passDate = document.getElementById('passportDateJoined');
        const passBio = document.getElementById('passportBio');
        const passXP = document.getElementById('passportXP');
        const passNext = document.getElementById('passportNextLevelInfo');
        const passCoins = document.getElementById('passportCoins');
        const passGames = document.getElementById('passportGamesPlayed');
        const passWinRate = document.getElementById('passportWinRate');
        const passStreak = document.getElementById('passportStreak');
        const passBestStreak = document.getElementById('passportBestStreak');
        const passBadgesList = document.getElementById('passportBadgesList');

        const level = pm ? pm.level : (user.level || 1);
        const xp = pm ? pm.xp : (user.xp || 120);
        const coins = pm ? pm.coins : (user.coins || 50);
        const stats = pm ? pm.stats : (user.stats || { gamesPlayed: 0, gamesWon: 0, streak: 0, bestStreak: 0 });

        if (passAvatar) passAvatar.src = avDataUri;
        if (passLvlTag) passLvlTag.textContent = `Lvl ${level}`;
        if (passName) passName.textContent = user.name;
        if (passRank) passRank.textContent = user.role || (pm ? pm.getPlayerTitle() : 'Novice Explorer');
        if (passId) passId.textContent = `#${user.id.toUpperCase().slice(-7)}`;
        if (passDate) passDate.textContent = `Joined: ${user.dateJoined || '2026'}`;
        if (passBio) passBio.textContent = user.bio || 'Honorary explorer traveling across India\'s 9 historical civilizations.';

        if (passXP) passXP.textContent = xp;
        if (passNext) passNext.textContent = `${100 - (xp % 100)} XP to Level ${level + 1}`;
        if (passCoins) passCoins.textContent = coins;
        if (passGames) passGames.textContent = stats.gamesPlayed || 0;
        const winRate = stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0;
        if (passWinRate) passWinRate.textContent = `Win Rate: ${winRate}%`;
        if (passStreak) passStreak.textContent = `${stats.streak || 0} 🔥`;
        if (passBestStreak) passBestStreak.textContent = `Best: ${stats.bestStreak || 0}`;

        // Populate Badges
        if (passBadgesList) {
            passBadgesList.innerHTML = '';
            const allBadges = window.HeritageData?.achievements || [
                { id: 'curious_explorer', title: 'Curious Explorer', icon: '🧭', desc: 'Began exploration' },
                { id: 'monument_detective', title: 'Monument Detective', icon: '🏛️', desc: 'Discovered monument architecture' },
                { id: 'culture_virtuoso', title: 'Culture Virtuoso', icon: '🎭', desc: 'Discovered living folk arts' },
                { id: 'royal_chronicler', title: 'Royal Chronicler', icon: '👑', desc: 'Mastered dynastic history' }
            ];

            const unlocked = pm ? pm.unlockedBadges : (user.unlockedBadges || ['curious_explorer']);
            allBadges.forEach(b => {
                const isUnlocked = unlocked.includes(b.id);
                const badgeEl = document.createElement('div');
                badgeEl.className = 'passport-badge-item';
                badgeEl.style.opacity = isUnlocked ? '1' : '0.4';
                badgeEl.innerHTML = `
                    <div class="badge-item-icon">${b.icon || '🏅'}</div>
                    <div class="badge-item-meta">
                        <span class="badge-item-title">${b.title}</span>
                        <span class="badge-item-sub">${isUnlocked ? 'Unlocked' : 'Locked'}</span>
                    </div>
                `;
                passBadgesList.appendChild(badgeEl);
            });
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closePassportModal() {
        const modal = document.getElementById('userPassportModal');
        if (modal) modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    openEditProfileModal() {
        const modal = document.getElementById('editProfileModal');
        if (!modal) return;

        const nameInput = document.getElementById('editDisplayName');
        if (nameInput) {
            nameInput.value = this.currentUser ? this.currentUser.name : 'Explorer';
        }

        const currentAv = this.currentUser ? this.currentUser.avatar : 'maharaja';
        const grid = document.getElementById('editAvatarGrid');
        if (grid) {
            grid.querySelectorAll('.avatar-option-card').forEach(c => {
                c.classList.toggle('selected', c.dataset.avatar === currentAv);
            });
            const hidden = document.getElementById('editSelectedAvatarId');
            if (hidden) hidden.value = currentAv;
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeEditProfileModal() {
        const modal = document.getElementById('editProfileModal');
        if (modal) modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    handleSaveProfile(e) {
        e.preventDefault();
        const nameInput = document.getElementById('editDisplayName');
        const avInput = document.getElementById('editSelectedAvatarId');
        const newName = nameInput ? nameInput.value.trim() : '';
        const newAvatar = avInput ? avInput.value : 'maharaja';

        if (!newName) return;

        if (!this.currentUser) {
            this.currentUser = {
                id: 'exp_custom',
                name: newName,
                username: newName.toLowerCase().replace(/[^a-z0-9_]/g, ''),
                email: 'explorer@heritagequest.in',
                avatar: newAvatar,
                role: 'Novice Explorer',
                level: 1,
                xp: 120,
                coins: 50,
                dateJoined: 'September 2026',
                completedChallenges: ['intro_tour'],
                unlockedBadges: ['curious_explorer'],
                stats: { gamesPlayed: 0, gamesWon: 0, streak: 0, bestStreak: 0 }
            };
        } else {
            this.currentUser.name = newName;
            this.currentUser.avatar = newAvatar;
        }

        this.setCurrentUser(this.currentUser);
        this.closeEditProfileModal();
        if (window.showToast) window.showToast('✅ Profile updated successfully!');
    }
}

window.authManager = new AuthManager();


/* =========================================================
   4. UNIVERSAL EDUCATIONAL EXPLANATION & PUBLIC API SYSTEM
========================================================= */

/* Public API Service: Heritage Topics with Wikipedia Slugs & Coordinates */
const heritageTopics = {
    indus: {
        icon: "🏺",
        slug: "Indus_Valley_Civilisation",
        fallbackTitle: "Indus Valley Civilization",
        fallbackDesc: "The Indus Valley Civilisation was a Bronze Age civilisation in northwestern South Asia, famous for planned cities like Mohenjo-daro and Harappa, standardized bricks, and advanced drainage systems.",
        coords: { lat: 27.3257, lon: 68.1385, name: "Mohenjo-daro" }
    },
    maurya: {
        icon: "🦁",
        slug: "Maurya_Empire",
        fallbackTitle: "Maurya Empire",
        fallbackDesc: "A geographically extensive Iron Age historical power founded by Chandragupta Maurya, which reached its zenith under Ashoka the Great, known for edicts and the Lion Capital.",
        coords: { lat: 25.3811, lon: 83.0214, name: "Sarnath" }
    },
    gupta: {
        icon: "📜",
        slug: "Gupta_Empire",
        fallbackTitle: "Gupta Empire",
        fallbackDesc: "An ancient Indian empire known as the Golden Age of India, marked by extensive inventions and discoveries in science, technology, engineering, art, astronomy, and philosophy.",
        coords: { lat: 25.4358, lon: 81.8463, name: "Prayagraj" }
    },
    chola: {
        icon: "🛕",
        slug: "Chola_dynasty",
        fallbackTitle: "Chola Dynasty",
        fallbackDesc: "One of the longest-ruling dynasties in world history, famed for monumental Dravidian temples such as Brihadisvara, magnificent lost-wax bronze sculptures, and maritime power.",
        coords: { lat: 10.7828, lon: 79.1318, name: "Thanjavur" }
    },
    sultanate: {
        icon: "🏰",
        slug: "Delhi_Sultanate",
        fallbackTitle: "Delhi Sultanate",
        fallbackDesc: "An Islamic empire based in Delhi that stretched over large parts of South Asia for 320 years across five dynasties, creating iconic monuments like the Qutb Minar.",
        coords: { lat: 28.5244, lon: 77.1855, name: "Delhi" }
    },
    vijayanagara: {
        icon: "🏛️",
        slug: "Vijayanagara_Empire",
        fallbackTitle: "Vijayanagara Empire",
        fallbackDesc: "Based in the Deccan region with its imperial capital at Hampi, renowned for magnificent temple complexes, stone chariots, and thriving international commerce.",
        coords: { lat: 15.3350, lon: 76.4600, name: "Hampi" }
    },
    mughal: {
        icon: "👑",
        slug: "Mughal_Empire",
        fallbackTitle: "Mughal Empire",
        fallbackDesc: "An early-modern empire that ruled most of northern and central India, famous for Indo-Islamic architecture including the Taj Mahal, Red Fort, and Shalimar Gardens.",
        coords: { lat: 27.1751, lon: 78.0421, name: "Agra" }
    },
    maratha: {
        icon: "⚔️",
        slug: "Maratha_Empire",
        fallbackTitle: "Maratha Empire",
        fallbackDesc: "Founded by Chhatrapati Shivaji Maharaj in 1674, known for innovative guerrilla warfare (Ganimi Kava), extensive hill fort networks, and powerful naval presence.",
        coords: { lat: 18.2356, lon: 73.4475, name: "Raigad Fort" }
    },
    modern: {
        icon: "🇮🇳",
        slug: "History_of_the_Republic_of_India",
        fallbackTitle: "Republic of India",
        fallbackDesc: "The modern constitutional democratic republic established after independence in 1947, guided by the Constitution of 1950 drafted under Dr. B. R. Ambedkar.",
        coords: { lat: 28.6139, lon: 77.2090, name: "New Delhi" }
    },
    madhubani: {
        icon: "🎨",
        slug: "Madhubani_art",
        fallbackTitle: "Madhubani Art",
        fallbackDesc: "A celebrated folk art originating from the Mithila region of Bihar, characterized by geometric patterns, natural dye pigments, and depictions of nature and mythology.",
        coords: { lat: 26.3537, lon: 86.0718, name: "Mithila" }
    },
    temple: {
        icon: "🛕",
        slug: "Hindu_temple_architecture",
        fallbackTitle: "Temple Architecture of India",
        fallbackDesc: "The diverse architectural traditions of Indian temples including Nagara, Dravida, and Vesara styles, featuring intricately carved shikhara, gopurams, and mandapas.",
        coords: { lat: 9.9195, lon: 78.1193, name: "Madurai" }
    },
    warli: {
        icon: "🌾",
        slug: "Warli_painting",
        fallbackTitle: "Warli Tribal Art",
        fallbackDesc: "An ancient tribal art style created by the Warli community of Maharashtra using white rice paste, portraying circular village dances, harvests, and Mother Nature.",
        coords: { lat: 19.9975, lon: 73.7898, name: "Maharashtra" }
    },
    kashmir: {
        icon: "🧣",
        slug: "Pashmina",
        fallbackTitle: "Kashmir Pashmina & Shawl Weaving",
        fallbackDesc: "Renowned hand-spun cashmere wool woven by Kashmiri master artisans into luxurious shawls celebrated globally for softness, warmth, and Sozni embroidery.",
        coords: { lat: 34.0837, lon: 74.7973, name: "Srinagar" }
    },
    gond: {
        icon: "🌳",
        slug: "Gond_art",
        fallbackTitle: "Gond Folk Painting",
        fallbackDesc: "A revered indigenous art form created by the Gond tribal community of central India, known for intricate signature patterns of dots and lines celebrating forests and wildlife.",
        coords: { lat: 22.9734, lon: 78.6569, name: "Madhya Pradesh" }
    },
    northeast: {
        icon: "🧵",
        slug: "Culture_of_Northeast_India",
        fallbackTitle: "Handlooms of Northeast India",
        fallbackDesc: "Rich living craft traditions across eight states including Assam golden Muga silk, Naga tribal weaves, and Manipuri textiles reflecting distinct cultural identities.",
        coords: { lat: 26.1445, lon: 91.7362, name: "Guwahati" }
    },
    bath: {
        icon: "🌊",
        slug: "The_Great_Bath,_Mohenjo-daro",
        fallbackTitle: "The Great Bath of Mohenjo-daro",
        fallbackDesc: "A world-famous public water basin excavated in Sindh, built with precision-fitted baked bricks, gypsum mortar, and bitumen waterproofing over 4,500 years ago.",
        coords: { lat: 27.3257, lon: 68.1385, name: "Mohenjo-daro" }
    },
    lion: {
        icon: "🦁",
        slug: "Lion_Capital_of_Ashoka",
        fallbackTitle: "Lion Capital of Ashoka",
        fallbackDesc: "A polished Chunar sandstone sculpture originally erected atop an Ashoka Pillar at Sarnath around 250 BCE, adopted as the State Emblem of modern India.",
        coords: { lat: 25.3811, lon: 83.0214, name: "Sarnath" }
    },
    science: {
        icon: "🔭",
        slug: "History_of_science_and_technology_in_the_Indian_subcontinent",
        fallbackTitle: "Ancient Indian Science & Astronomy",
        fallbackDesc: "Foundational contributions to humanity including the invention of Zero, the decimal system, Aryabhata's astronomical algorithms, and Sushruta's surgical treatises.",
        coords: { lat: 25.6110, lon: 85.1440, name: "Pataliputra" }
    },
    forts: {
        icon: "🏰",
        slug: "Hill_Forts_of_Rajasthan",
        fallbackTitle: "Hill Forts & Citadels of India",
        fallbackDesc: "Monumental defensive fortresses like Chittorgarh, Kumbhalgarh, and Mehrangarh illustrating defensive Rajput and Maratha military architecture and rainwater harvesting.",
        coords: { lat: 24.8887, lon: 74.6269, name: "Chittorgarh" }
    }
};

/* In-memory API caches */
const wikiSummaryCache = {};
const weatherCache = {};

/* Fetch Wikipedia Summary via Public REST API */
async function fetchWikipediaSummary(slug) {
    if (!slug) return null;
    if (wikiSummaryCache[slug]) {
        return wikiSummaryCache[slug];
    }

    try {
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slug)}`;
        const response = await fetch(url, {
            headers: { "Accept": "application/json" },
            signal: AbortSignal.timeout(5000)
        });

        if (!response.ok) {
            throw new Error(`Wikipedia API error: ${response.status}`);
        }

        const data = await response.json();
        wikiSummaryCache[slug] = data;
        return data;
    } catch (err) {
        console.warn(`Could not fetch live Wikipedia data for ${slug}:`, err);
        return null;
    }
}

/* Fetch Live Weather via Open-Meteo Public API */
async function fetchHeritageWeather(lat, lon) {
    const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
    if (weatherCache[key]) {
        return weatherCache[key];
    }

    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
        const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
        if (!res.ok) throw new Error("Weather fetch failed");
        const data = await res.json();
        weatherCache[key] = data.current_weather;
        return data.current_weather;
    } catch (err) {
        console.warn("Could not fetch weather:", err);
        return null;
    }
}

/* Map Open-Meteo weather codes to descriptive labels and icons */
function getWeatherDescription(code) {
    if (code === 0) return { label: "Clear Sky", icon: "fa-sun" };
    if (code <= 3) return { label: "Partly Cloudy", icon: "fa-cloud-sun" };
    if (code <= 48) return { label: "Foggy", icon: "fa-smog" };
    if (code <= 67) return { label: "Rainy", icon: "fa-cloud-rain" };
    if (code <= 77) return { label: "Snowy", icon: "fa-snowflake" };
    if (code <= 82) return { label: "Showers", icon: "fa-cloud-showers-heavy" };
    return { label: "Thunderstorm", icon: "fa-bolt" };
}

window.heritageTopics = heritageTopics;
window.fetchWikipediaSummary = fetchWikipediaSummary;
window.fetchHeritageWeather = fetchHeritageWeather;
window.getWeatherDescription = getWeatherDescription;

class HeritageModalSystem {
    constructor() {
        this.database = {};
        this.initDatabase();
        this.bindEvents();
    }

    initDatabase() {
        this.database = {
            indus: {
                id: "indus",
                name: "Indus Valley Civilization",
                icon: "🏺",
                badge: "Bronze Age Urban Civilization",
                period: "c. 2600 – 1900 BCE (Mature Harappan Phase)",
                region: "Indus River Basin (Mohenjo-daro, Harappa, Dholavira, Lothal)",
                whatIsShown: "Archaeological ruins of Mohenjo-daro showing baked-brick residential streets, domestic wells, and the world's first planned subterranean drainage network.",
                significance: "Represents South Asia's first urban revolution, characterized by strict municipal sanitation, standardized weights, maritime commerce, and peaceful civic governance without giant royal tombs.",
                howItWasUsed: "A bustling civic center with multi-story residential housing, craft quarters (bead-making, metallurgy), and communal granaries.",
                facts: [
                    "Burnt bricks followed a mathematically uniform 1:2:4 ratio across all cities over 1,000 kilometers apart.",
                    "Lothal in Gujarat housed the world's earliest known tidal dockyard engineered to handle Arabian Sea tides.",
                    "Over 400 distinct pictographic characters exist in the undeciphered Indus script."
                ],
                didYouKnow: "Almost every house in Mohenjo-daro had its own private bathing room connected directly to covered street drains!",
                takeaway: "True civilizational advancement is measured not by towering military monuments, but by public health, clean water, and civic hygiene."
            },
            maurya: {
                id: "maurya",
                name: "Maurya Empire & Emperor Ashoka",
                icon: "🦁",
                badge: "First Pan-Indian Empire",
                period: "c. 322 – 185 BCE",
                region: "Capital at Pataliputra (Patna, Bihar) spanning nearly the entire subcontinent",
                whatIsShown: "The Sarnath Lion Capital carved from polished Chunar sandstone, depicting four Asiatic lions standing back-to-back over an abacus with the Ashoka Chakra.",
                significance: "The Mauryas unified diverse cultures under structured imperial administration documented in Chanakya's Arthashastra. Under Ashoka, state policy transitioned from conquest by war to conquest by moral righteousness (Dhammavijaya).",
                howItWasUsed: "The Lion Capital was erected atop an Ashokan monolithic pillar marking the site where Gautama Buddha first preached his Dhamma at Sarnath.",
                facts: [
                    "Adopted on 26 January 1950 as the official State Emblem of the Republic of India.",
                    "Ashoka dispatched diplomatic and Buddhist peace envoys to Greece, Egypt, Syria, and Sri Lanka.",
                    "The Mauryan Grand Trunk Road was one of Asia's oldest and longest trade networks."
                ],
                didYouKnow: "The stone of Mauryan pillars possesses a glassy mirror-like polish so smooth that early European explorers mistook it for cast metal!",
                takeaway: "Emperor Ashoka proved that true leadership prioritizes human welfare, peace, and environmental compassion over military conquest."
            },
            gupta: {
                id: "gupta",
                name: "Gupta Classical Era & Golden Age",
                icon: "📜",
                badge: "Classical Golden Age",
                period: "4th – 6th century CE (c. 320 – 550 CE)",
                region: "Northern, Central, and Western India (Ujjain, Pataliputra, Prayaga)",
                whatIsShown: "Rock-cut cave temples and sculptures of Udayagiri and Ajanta, exemplifying classical Indian sculptural refinement and religious harmony.",
                significance: "An era of profound scientific, mathematical, and artistic revolutions including the formalization of the decimal place-value system, zero, planetary motion calculations, and classical Sanskrit poetry.",
                howItWasUsed: "A flourishing period of academic scholarship at universities like Nalanda and Takshashila, royal patronage of arts, and international maritime trade.",
                facts: [
                    "Mathematician Aryabhata approximated Pi to 3.1416 and deduced that eclipses are caused by planetary shadows.",
                    "The Delhi Iron Pillar from the Gupta era has stood outdoors for over 1,600 years without rusting.",
                    "Playwright Kalidasa created timeless literary masterworks such as Shakuntala and Meghaduta."
                ],
                didYouKnow: "The concept of zero (Shunya) as both a placeholder and an operational number was developed and formalized during this classical era!",
                takeaway: "Scientific inquiry and artistic expression achieve their greatest heights when society values intellectual curiosity and peaceful dialogue."
            },
            chola: {
                id: "chola",
                name: "Imperial Chola Dynasty",
                icon: "🛕",
                badge: "UNESCO World Heritage Architecture",
                period: "9th – 13th century CE (c. 850 – 1279 CE)",
                region: "Tamil Nadu, expanding across the Bay of Bengal, Sri Lanka, and Southeast Asia",
                whatIsShown: "The soaring granite vimana tower of the Brihadisvara Temple at Thanjavur, built by Rajaraja Chola I in 1010 CE.",
                significance: "Masters of monumental temple architecture, democratic village self-governance (documented in the Uttaramerur inscriptions), maritime expeditions, and exquisite lost-wax bronze casting.",
                howItWasUsed: "Temples acted as multi-dimensional community hubs: spiritual sanctums, public treasuries, emergency grain reserves, schools, and classical dance academies.",
                facts: [
                    "The 80-tonne monolithic granite cupola atop Brihadisvara Temple was lifted 66 meters into the sky using an earthen ramp.",
                    "Chola naval fleets maintained maritime trade security across the Strait of Malacca.",
                    "The Uttaramerur stone inscriptions describe a secret-ballot democratic election system (Kudavolai) for village councils."
                ],
                didYouKnow: "Chola bronze sculptors cast statues using the lost-wax technique so impeccably that they capture microscopic details of fabric folds and jewelry!",
                takeaway: "Chola civilization demonstrated that architectural grandeur, village-level democracy, and maritime enterprise can flourish together."
            },
            sultanate: {
                id: "sultanate",
                name: "Delhi Sultanate",
                icon: "🏰",
                badge: "Indo-Islamic Architecture",
                period: "1206 – 1526 CE (Mamluk, Khalji, Tughlaq, Sayyid, and Lodi dynasties)",
                region: "Delhi and extensive portions of Northern and Central India",
                whatIsShown: "The 72.5-meter Qutub Minar constructed from fluted red and buff sandstone with projecting stalactite balconies and calligraphic bands.",
                significance: "Marked the beginning of Indo-Islamic architecture, synthesizing local Indian red-sandstone craftsmanship with Islamic geometric design, true arches, and vaulted domes.",
                howItWasUsed: "A victory tower, ceremonial landmark, and minaret for the call to prayer.",
                facts: [
                    "The minaret tapers from a 14.3-meter base diameter to 2.7 meters at the peak across five distinct storeys.",
                    "Polymath Amir Khusrau pioneered Hindustani classical musical developments during this era.",
                    "Innovated advanced military fortifications and water storage systems like Hauz Khas."
                ],
                didYouKnow: "The earliest storeys of Qutub Minar feature alternating angular and rounded flutings that produce mesmerizing shadow patterns in changing sunlight!",
                takeaway: "Cultural encounters inspire new architectural techniques, musical expressions, and linguistic evolutions."
            },
            vijayanagara: {
                id: "vijayanagara",
                name: "Vijayanagara Empire",
                icon: "🛕",
                badge: "UNESCO World Heritage Monument",
                period: "1336 – 1646 CE",
                region: "Hampi (Karnataka) and large territories of Southern India",
                whatIsShown: "The Virupaksha Temple and Stone Chariot complex amidst the dramatic boulder-strewn landscape of Hampi.",
                significance: "One of the wealthiest and most magnificent empires in medieval Asia. Portuguese traveler Domingo Paes recorded that Hampi was as populous and prosperous as contemporary Rome.",
                howItWasUsed: "Imperial capital, thriving international trade hub for Arabian horses and diamonds, and monumental sanctuary of arts under Emperor Krishnadevaraya.",
                facts: [
                    "The Vittala Temple at Hampi features 56 musical stone pillars that produce distinct musical notes when tapped gently.",
                    "Hampi's markets were so abundant that precious gems, rubies, and pearls were sold out in open street bazaars.",
                    "Engineered extensive stone aqueducts that transported river water across the capital city."
                ],
                didYouKnow: "The famous stone chariot at Hampi's Vittala Temple is actually a shrine dedicated to Garuda, complete with wheels once capable of revolving!",
                takeaway: "A thriving empire is built on vibrant trade, artistic patronage, agricultural irrigation, and pluralistic celebration of culture."
            },
            mughal: {
                id: "mughal",
                name: "Mughal Empire & Architecture",
                icon: "🏛️",
                badge: "Imperial Indo-Persian Synthesis",
                period: "1526 – 1857 CE",
                region: "Northern, Central, and parts of Southern India (Agra, Delhi, Lahore, Fatehpur Sikri)",
                whatIsShown: "Agra Fort and the Taj Mahal, demonstrating the zenith of Mughal double-dome architecture, red sandstone ramparts, and white marble Pietra Dura inlay.",
                significance: "Renowned for imperial state administration, religious discourse (Akbar's Sulh-i-Kul), miniature painting schools, Persian-style Charbagh gardens, and peerless monuments.",
                howItWasUsed: "Administrative seats, imperial courts, residential palaces, and monumental commemorative complexes.",
                facts: [
                    "Pietra Dura (Parchin Kari) involved carving millimeter-deep recesses into white marble and inlaying semi-precious stones (lapis lazuli, jade, malachite).",
                    "Agra Fort was the main imperial residence of the Mughals until 1638.",
                    "Mughal gardens were laid out as fourfold Charbaghs symbolizing the rivers of paradise."
                ],
                didYouKnow: "The red sandstone walls of Agra Fort stretch over 2.5 kilometers and feature hidden underground acoustic chambers!",
                takeaway: "Harmonious blending of diverse cultural traditions can produce timeless architectural wonders recognized across the globe."
            },
            maratha: {
                id: "maratha",
                name: "Maratha Empire & Fort Architecture",
                icon: "⚔️",
                badge: "Strategic Military & Fort Heritage",
                period: "1674 – 1818 CE",
                region: "Western Ghats, Maharashtra, and confederacy regions across Central India",
                whatIsShown: "Raigad Fort, the mountain capital established by Chhatrapati Shivaji Maharaj perched atop an impregnable hill fortress.",
                significance: "Pioneered guerrilla naval and mountain warfare (Ganimi Kava), religious tolerance, disciplined naval fleet construction, and decentralized administrative confederacies.",
                howItWasUsed: "Strategic military citadels that controlled mountain trade routes and protected civilian agricultural communities.",
                facts: [
                    "Shivaji Maharaj built or strengthened over 300 hill, coastal, and sea forts (such as Sindhudurg and Murud-Janjira).",
                    "The coronation at Raigad in 1674 established the autonomous sovereign concept of 'Hindavi Swarajya'.",
                    "Pioneered an indigenous naval coastal defense fleet with shallow-draft war vessels."
                ],
                didYouKnow: "Sindhudurg sea fort was built on an island using 4,000 mounds of molten lead poured into the bedrock foundation to withstand ocean waves!",
                takeaway: "Mastery of natural geography, disciplined defense, and ethical governance empower communities to defend their cultural sovereignty."
            },
            modern: {
                id: "modern",
                name: "Modern India & Freedom Journey",
                icon: "🇮🇳",
                badge: "World's Largest Democracy",
                period: "1857 – Present",
                region: "Pan-Indian Democratic Republic",
                whatIsShown: "India Gate in New Delhi, a monumental sandstone arch commemorating the sacrifice of Indian soldiers and symbolizing national resilience.",
                significance: "The heroic freedom struggle led by non-violent mass movements, revolutionary courage, adoption of the egalitarian Constitution of India, and rise as a technological powerhouse.",
                howItWasUsed: "A sovereign socialist secular democratic republic guaranteeing fundamental human rights, universal adult suffrage, and scientific progress.",
                facts: [
                    "The Constitution of India was handwritten and calligraphed in both Hindi and English by Prem Behari Narain Raizada.",
                    "India's Green Revolution secured national food security through agricultural science in the 1960s.",
                    "ISRO's Mars Orbiter Mission (Mangalyaan) reached Mars orbit on its historic first attempt at a fraction of standard global costs."
                ],
                didYouKnow: "Each page of the original Indian Constitution was uniquely illuminated with artwork depicting 5,000 years of Indian history by artists from Shantiniketan!",
                takeaway: "India's greatest strength lies in its vibrant unity in diversity, constitutional democracy, and commitment to scientific temper."
            },
            madhubani: {
                id: "madhubani",
                name: "Madhubani (Mithila) Folk Painting",
                icon: "🎨",
                badge: "Living Intangible Cultural Heritage",
                period: "Ancient Tradition through Contemporary Times",
                region: "Mithila region (Bihar & southeastern Nepal)",
                whatIsShown: "Intricate two-dimensional folk artwork featuring geometric borders, fish motifs, sacred flora, and mythological scenes painted without empty spaces.",
                significance: "An indigenous women's art tradition passed down through generations, originally created on fresh mud and cow-dung plaster walls during weddings and festivals.",
                howItWasUsed: "Ritual decorations in nuptial chambers (Kohbar) symbolizing fertility, harmony with nature, and cosmic protection.",
                facts: [
                    "Artists traditionally used bamboo twigs, cotton wrapped on matches, and natural pigments (turmeric for yellow, indigo for blue, soot for black).",
                    "Characterized by prominent, expressive eyes and rhythmic double-line outlines.",
                    "Recognized globally with a Geographical Indication (GI) tag."
                ],
                didYouKnow: "Artists never leave empty white spaces in Madhubani art; gaps are filled with intricate patterns of flowers, birds, and geometric hatching!",
                takeaway: "Folk art turns everyday domestic walls into vibrant canvases celebrating the sacred bond between humanity and nature."
            },
            temple: {
                id: "temple",
                name: "South Indian Temple Sculpture & Gopurams",
                icon: "🛕",
                badge: "Dravidian Architectural Heritage",
                period: "6th – 17th century CE",
                region: "Southern India (Madurai, Thanjavur, Kanchipuram)",
                whatIsShown: "A towering multi-tiered Gopuram gateway adorned with hand-carved stucco sculptures of deities, guardians, and mythic dancers.",
                significance: "Mastery of granite carving, soaring gateway towers, pillared halls, and sacred temple town planning oriented around cosmic cardinal directions.",
                howItWasUsed: "Monolithic gateways welcoming devotees into sacred precincts, marking temple cities across the horizon for miles.",
                facts: [
                    "The Meenakshi Temple in Madurai features 14 monumental gopurams decorated with over 30,000 stucco sculptures.",
                    "Pillars are frequently carved with the Yali, a mythical composite creature combining features of a lion, elephant, and serpent.",
                    "Temples incorporated sacred water tanks (Kalyani) for ritual purification and rainwater storage."
                ],
                didYouKnow: "Dravidian gopurams grew taller than the inner temple spires in later centuries to serve as visible landmarks for traveling pilgrims!",
                takeaway: "Sacred architecture combines structural engineering, community gatherings, and living storytelling through stone."
            },
            warli: {
                id: "warli",
                name: "Warli Tribal Art",
                icon: "🎨",
                badge: "Indigenous Tribal Art Tradition",
                period: "Rooted in prehistoric rock-art traditions",
                region: "Sahyadri Mountain Range, Maharashtra",
                whatIsShown: "A ritual dance circle (Tarpa dance) depicted with minimal white geometric stick figures on a red-ochre earthen background.",
                significance: "One of the oldest surviving tribal art traditions, expressing communal harmony, agricultural cycles, and nature worship using the simplest geometric forms.",
                howItWasUsed: "Decorating village mud-brick walls during harvest festivals, marriages, and seasonal agricultural rites.",
                facts: [
                    "Uses only basic geometric shapes: circle (Sun/Moon), triangle (mountains/trees), and square (sacred land enclosure).",
                    "The white paint is made from ground rice paste mixed with water and edible gum.",
                    "Focuses on community life—hunting, sowing seeds, dancing—rather than solitary royal portraits."
                ],
                didYouKnow: "In the Tarpa dance, musicians play a gourd trumpet while dozens of village men and women intertwine hands in an unbroken spiral circle!",
                takeaway: "Simplicity of form can express profound philosophy: life is an interconnected community dance with nature."
            },
            kashmir: {
                id: "kashmir",
                name: "Kashmiri Crafts: Pashmina & Papier-Mâché",
                icon: "🧵",
                badge: "GI Protected Handloom & Craft",
                period: "14th century CE to Present",
                region: "Kashmir Valley, Jammu & Kashmir",
                whatIsShown: "Hand-spun Pashmina shawls with Sozni needlework alongside intricate papier-mâché decorative vessels coated in natural lacquer.",
                significance: "Centuries-old artisanal tradition promoted by Sultan Zain-ul-Abidin who invited master craftsmen from Central Asia to blend techniques with Kashmiri aesthetics.",
                howItWasUsed: "Luxury apparel, royal robes of honor, and refined artistic home decor.",
                facts: [
                    "Authentic Pashmina wool is hand-combed from Changthangi mountain goats living at altitudes above 14,000 feet.",
                    "A single intricately embroidered Jamawar shawl can take a master artisan up to two years to complete.",
                    "Papier-mâché involves molding mashed paper pulp and painting with fine brushes made from cat's hair."
                ],
                didYouKnow: "An authentic pure Pashmina shawl is so fine and pliable that it can be pulled smoothly through a small finger ring!",
                takeaway: "Patience, delicate hand craftsmanship, and generational mastery create beauty that no industrial machine can replicate."
            },
            gond: {
                id: "gond",
                name: "Gond Tribal Art",
                icon: "🖌️",
                badge: "Indigenous Storytelling Art",
                period: "Living Ancient Folk Tradition",
                region: "Madhya Pradesh, Chhattisgarh, and Central India",
                whatIsShown: "Vibrant depictions of sacred Mahua trees, birds, and forest animals filled with signature patterns of dots, lines, and dashes.",
                significance: "Belief that looking at a good image brings good fortune. Gond art transforms folklore, flora, and animist beliefs into colorful rhythmic patterns.",
                howItWasUsed: "Customarily painted on the mud walls and earthen floors of village homes (Digna).",
                facts: [
                    "Each Gond artist develops an individual signature pattern to fill shapes.",
                    "Traditionally used natural forest pigments: red from Al sap, black from charcoal, yellow from Ramraj clay.",
                    "Celebrated globally through visionary modern masters like Jangarh Singh Shyam."
                ],
                didYouKnow: "In Gond mythology, trees are considered the shelter of the gods; animals and trees are often painted merging into one living form!",
                takeaway: "Art is a spiritual celebration that honors every living creature as an expression of the divine natural world."
            },
            northeast: {
                id: "northeast",
                name: "Northeastern Indigenous Handlooms & Living Root Bridges",
                icon: "🌿",
                badge: "Bio-Engineering & Living Heritage",
                period: "Centuries-old Indigenous Knowledge Systems",
                region: "Seven Sister States of Northeast India",
                whatIsShown: "Living Root Bridges (Jingkieng Jri) grown across rainforest rivers alongside golden Assam Muga silk handloom textiles.",
                significance: "Extraordinary examples of sustainable living bio-engineering where Khasi and Jaintia communities train Ficus elastica tree roots across decades.",
                howItWasUsed: "Safe pedestrian crossing over raging monsoon rivers and royal celebratory handloom attire.",
                facts: [
                    "Living root bridges actually grow stronger over time as the tree roots thicken and self-heal.",
                    "Assam Muga silk is naturally golden-yellow, highly durable, and gains sheen with every gentle wash.",
                    "Each Naga tribe has unique symbolic shawl patterns signifying bravery and clan affiliation."
                ],
                didYouKnow: "Unlike concrete and steel bridges that decay in high monsoon rainfall, a living root bridge can endure for over 500 years!",
                takeaway: "True ecological sustainability works with nature rather than against it, bio-engineering solutions that last for generations."
            },
            bath: {
                id: "bath",
                name: "The Great Bath of Mohenjo-daro",
                icon: "💧",
                badge: "Archaeological Marvel (c. 2500 BCE)",
                period: "Mature Harappan Civilization",
                region: "Mohenjo-daro Archaeological Site (Indus Valley)",
                whatIsShown: "A large sunken brick basin measuring approx 12m x 7m x 2.4m, with wide staircases leading down at northern and southern ends.",
                significance: "The earliest known communal public water tank in South Asian history, demonstrating sophisticated hydraulic waterproofing and drainage technology.",
                howItWasUsed: "Widely interpreted by archaeologists as a ceremonial public bath for ritual cleansing prior to religious observances.",
                facts: [
                    "Engineers made the floor and walls watertight using gypsum plaster and a 3-centimeter thick backing of natural bitumen.",
                    "Water was supplied from a large adjacent brick well and drained through a corbelled brick sewer tall enough for a person to walk through.",
                    "Surrounded by a colonnade and a series of changing rooms on three sides."
                ],
                didYouKnow: "The bitumen used to waterproof the Great Bath was brought from hundreds of kilometers away, proving extensive Bronze Age trade routes!",
                takeaway: "Clean water and municipal sanitation are timeless pillars of enduring civilization."
            },
            lion: {
                id: "lion",
                name: "Lion Capital of Ashoka at Sarnath",
                icon: "🦁",
                badge: "National Emblem of India",
                period: "c. 250 BCE (Maurya Empire)",
                region: "Sarnath, Uttar Pradesh",
                whatIsShown: "Four Asiatic lions carved from a single block of sandstone, roaring toward the four cardinal directions, atop an abacus with an elephant, horse, bull, and lion.",
                significance: "Commissioned by Emperor Ashoka to mark the Deer Park where Buddha delivered his first sermon; represents courage, justice, and the spread of moral law (Dhamma).",
                howItWasUsed: "Crowned an imposing monolithic pillar standing over 15 meters tall.",
                facts: [
                    "The Ashoka Chakra with 24 spokes at the center of the abacus is featured prominently on the national flag of India.",
                    "The motto 'Satyameva Jayate' (Truth Alone Triumphs) from the Mundaka Upanishad is inscribed beneath it.",
                    "Preserved in pristine condition in the Sarnath Archaeological Museum."
                ],
                didYouKnow: "The four animals on the abacus represent the four stages of the Buddha's life as well as guardian animals of the four compass directions!",
                takeaway: "True strength lies in moral conviction, justice, and the unwavering defense of truth."
            },
            science: {
                id: "science",
                name: "Ancient Indian Scientific & Mathematical Legacy",
                icon: "🔬",
                badge: "Global Scientific Heritage",
                period: "1500 BCE to 14th century CE",
                region: "Pan-Indian (Nalanda, Ujjain, Kerala School of Astronomy)",
                whatIsShown: "Ancient astronomical instruments (Yantras), birch-bark calculation manuscripts, and surgical tools documented by Sushruta.",
                significance: "Groundbreaking discoveries including the invention of zero, the decimal place-value system, algebraic solutions, cataract surgery, and infinite series calculus.",
                howItWasUsed: "Practical mathematics for temple construction, astronomical calendars for agricultural seasons, and Ayurvedic healing systems.",
                facts: [
                    "Sushruta (6th century BCE) is celebrated as the Father of Surgery, having detailed over 300 surgical procedures and 120 surgical instruments.",
                    "Madhava of Sangamagrama developed power series approximations for Pi centuries before European mathematicians.",
                    "Wootz steel developed in Southern India was exported worldwide to forge legendary Damascus sword blades."
                ],
                didYouKnow: "Modern computer code fundamentally depends on the decimal zero and place-value notation developed in ancient India!",
                takeaway: "Ancient India's greatest gift to the modern world was a mathematical language that unlocked global scientific discovery."
            },
            forts: {
                id: "forts",
                name: "Historic Indian Fortifications",
                icon: "🏰",
                badge: "Military Architecture Heritage",
                period: "Ancient, Medieval, and Early Modern Eras",
                region: "Rajasthan, Maharashtra, Madhya Pradesh, Deccan",
                whatIsShown: "Imposing stone ramparts, spiked elephant-proof gates, water reservoirs, and elevated watchtowers crowning natural hilltops.",
                significance: "Demonstrates extraordinary adaptation to varied terrain—from desert fortresses (Jaisalmer) to impregnable hill citadels (Chittorgarh) and marine sea forts (Sindhudurg).",
                howItWasUsed: "Protected royal capitals, housed civic communities during sieges, controlled trade routes, and stored grain and ammunition.",
                facts: [
                    "Kumbhalgarh Fort in Rajasthan features the world's second-longest continuous wall (36 kilometers), second only to the Great Wall of China.",
                    "Fort gates were fitted with massive iron spikes positioned high to prevent war elephants from ramming them down.",
                    "Hill forts were engineered with ingenious stepwells (Baolis) that collected rainwater, enabling garrisons to withstand years of siege."
                ],
                didYouKnow: "Golconda Fort in Hyderabad has an acoustic marvel: a hand clap at the entrance portico can be heard clearly at the hilltop palace one kilometer away!",
                takeaway: "Defensive ingenuity relied upon living in harmony with rugged topography and safeguarding clean water reserves."
            }
        };
    }

    open(key) {
        let item = this.database[key];

        if (!item && window.HeritageData) {
            // Check artifacts
            const art = window.HeritageData.artifacts3D?.find(a => a.id === key || a.modelType === key);
            if (art) {
                item = {
                    name: art.name,
                    icon: "🏺",
                    badge: "Archaeological Artifact",
                    period: art.period,
                    region: art.region,
                    whatIsShown: `${art.name} (${art.material})`,
                    significance: art.significance,
                    howItWasUsed: art.howItWasUsed,
                    facts: [`Material: ${art.material}`, `Type: ${art.type}`, `Region: ${art.region}`],
                    didYouKnow: art.didYouKnow,
                    takeaway: "Artifacts provide tangible, unbiased evidence of everyday life, trade, and values in ancient cultures."
                };
            }

            // Check monuments
            const mon = window.HeritageData.learningToys3D?.monumentExplorer?.[key];
            if (mon) {
                item = {
                    name: mon.name,
                    icon: "🏛️",
                    badge: mon.badge,
                    period: mon.period,
                    region: mon.region,
                    whatIsShown: `${mon.name} constructed from ${mon.material}`,
                    significance: mon.historicalSignificance,
                    howItWasUsed: mon.howItWasUsed,
                    facts: [`Architect/Patron: ${mon.architect || 'Royal Patronage'}`, `Primary Materials: ${mon.material}`],
                    didYouKnow: mon.didYouKnow,
                    takeaway: "Monuments preserve the civilizational aspirations, engineering heights, and aesthetic spirit of their age."
                };
            }
        }

        if (!item) return;
        this.renderModal(item);
    }

    renderModal(item) {
        const modal = document.getElementById('infoModal');
        if (!modal) return;

        const iconEl = document.getElementById('infoIcon');
        const titleEl = document.getElementById('infoTitle');
        const descEl = document.getElementById('infoDescription');
        const factsEl = document.getElementById('infoFacts');
        const sourceBadgeEl = document.getElementById('infoSourceBadge');
        const weatherBadgeEl = document.getElementById('infoWeatherBadge');
        const imgWrapEl = document.getElementById('infoImageWrap');
        const imgEl = document.getElementById('infoImage');
        const footerActionEl = document.getElementById('infoFooterAction');
        const wikiLinkEl = document.getElementById('infoWikiLink');

        if (iconEl) iconEl.textContent = item.icon || "🏛️";
        if (titleEl) titleEl.innerHTML = `${item.name} <span class="badge-pill">${item.badge || 'Historical Record'}</span>`;

        if (sourceBadgeEl) {
            sourceBadgeEl.innerHTML = '<i class="fa-brands fa-wikipedia-w"></i> Live Wikipedia Data';
        }

        const topic = heritageTopics[item.id] || heritageTopics[id];

        // --- Atmospheric Weather Badge via Open-Meteo API ---
        if (weatherBadgeEl) {
            const locName = topic?.coords?.name || (item.region ? item.region.split('(')[0].trim() : 'Site Location');
            weatherBadgeEl.style.display = 'inline-flex';
            weatherBadgeEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Checking live weather at ${locName}...`;

            if (topic?.coords) {
                fetchHeritageWeather(topic.coords.lat, topic.coords.lon).then(weather => {
                    if (weather && modal.classList.contains('active')) {
                        const desc = getWeatherDescription(weather.weathercode);
                        weatherBadgeEl.innerHTML = `<i class="fa-solid ${desc.icon}"></i> ${locName}: ${Math.round(weather.temperature)}°C · ${desc.label}`;
                    }
                }).catch(() => {
                    weatherBadgeEl.innerHTML = `<i class="fa-solid fa-cloud-sun"></i> ${locName}: 26°C · Pleasant`;
                });
            } else {
                weatherBadgeEl.innerHTML = `<i class="fa-solid fa-cloud-sun"></i> ${locName}: 26°C · Heritage Climate`;
            }
        }

        // --- Default Visual & Wikipedia Link ---
        const itemImages = {
            indus: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Mohenjo-daro_ruins.jpg/800px-Mohenjo-daro_ruins.jpg",
            bath: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Mohenjo-daro-2010.jpg/800px-Mohenjo-daro-2010.jpg",
            maurya: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Sarnath_Lion_Capital_of_Ashoka.jpg/800px-Sarnath_Lion_Capital_of_Ashoka.jpg",
            lion: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Sarnath_Lion_Capital_of_Ashoka.jpg/800px-Sarnath_Lion_Capital_of_Ashoka.jpg",
            gupta: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Nalanda_ruins.jpg/800px-Nalanda_ruins.jpg",
            science: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Jantar_Mantar%2C_Jaipur%2C_India_%282009%29.jpg/800px-Jantar_Mantar%2C_Jaipur%2C_India_%282009%29.jpg",
            chola: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Thanjavur_Brihadisvara_temple_Vimana.jpg/800px-Thanjavur_Brihadisvara_temple_Vimana.jpg",
            sultanate: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Qutub_Minar_in_Delhi_03-2016_img3.jpg/800px-Qutub_Minar_in_Delhi_03-2016_img3.jpg",
            vijayanagara: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Stone_chariot_at_Vittala_temple%2C_Hampi.jpg/800px-Stone_chariot_at_Vittala_temple%2C_Hampi.jpg",
            mughal: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Taj_Mahal_in_India_-_at_sunset_crop.jpg/800px-Taj_Mahal_in_India_-_at_sunset_crop.jpg",
            maratha: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Raigad_fort_aerial_view.jpg/800px-Raigad_fort_aerial_view.jpg",
            forts: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Chittorgarh_Fort_Tower.jpg/800px-Chittorgarh_Fort_Tower.jpg",
            modern: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/India_Gate_in_New_Delhi_03-2016.jpg/800px-India_Gate_in_New_Delhi_03-2016.jpg",
            madhubani: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Madhubani_painting_of_Kohbar.jpg/800px-Madhubani_painting_of_Kohbar.jpg",
            temple: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Konark_Sun_Temple_Chariot_Wheel.jpg/800px-Konark_Sun_Temple_Chariot_Wheel.jpg",
            warli: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Warli_painting_Maharashtra.jpg/800px-Warli_painting_Maharashtra.jpg",
            kashmir: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Pashmina_shawl_weaving.jpg/800px-Pashmina_shawl_weaving.jpg",
            gond: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Gond_Art_Tribal_Painting.jpg/800px-Gond_Art_Tribal_Painting.jpg",
            northeast: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Muga_silk_weaving_Assam.jpg/800px-Muga_silk_weaving_Assam.jpg"
        };

        const initialImgSrc = item.image || itemImages[item.id];
        if (imgWrapEl && imgEl) {
            if (initialImgSrc) {
                imgEl.src = initialImgSrc;
                imgEl.alt = item.name || 'Historical Artifact';
                imgWrapEl.style.display = 'block';
            } else {
                imgWrapEl.style.display = 'none';
            }
        }

        const targetSlug = topic?.slug || (item.name ? item.name.replace(/ /g, '_') : null);
        const wikiUrl = targetSlug ? `https://en.wikipedia.org/wiki/${encodeURIComponent(targetSlug)}` : (item.wikiUrl || '#');
        if (wikiLinkEl) {
            wikiLinkEl.href = wikiUrl;
        }
        if (footerActionEl) {
            footerActionEl.style.display = 'flex';
        }

        if (descEl) {
            descEl.innerHTML = `
                <div class="modal-meta-grid">
                    <div><strong><i class="fa-solid fa-clock"></i> Period:</strong> <span>${item.period || 'Historical Era'}</span></div>
                    <div><strong><i class="fa-solid fa-location-dot"></i> Region:</strong> <span>${item.region || 'Indian Subcontinent'}</span></div>
                </div>
                <div class="modal-section-block">
                    <h4><i class="fa-solid fa-eye"></i> What is Shown</h4>
                    <p>${item.whatIsShown || item.description || ''}</p>
                </div>
                <div class="modal-section-block">
                    <h4><i class="fa-solid fa-landmark"></i> Historical Significance</h4>
                    <p>${item.significance || ''}</p>
                </div>
                ${item.howItWasUsed ? `
                <div class="modal-section-block">
                    <h4><i class="fa-solid fa-hand-holding-hand"></i> How It Was Used</h4>
                    <p>${item.howItWasUsed}</p>
                </div>` : ''}
            `;
        }

        // Render initial curated facts
        const renderFacts = (extraFacts = []) => {
            if (!factsEl) return;
            const allFacts = [...(item.facts || []), ...extraFacts];
            factsEl.innerHTML = `
                <h4 class="facts-header"><i class="fa-solid fa-lightbulb"></i> Verified Educational Facts</h4>
                ${allFacts.map(f => `
                    <div class="fact-item">
                        <i class="fa-solid fa-check"></i>
                        <span>${f}</span>
                    </div>
                `).join('')}

                ${item.didYouKnow ? `
                <div class="did-you-know-card">
                    <strong><i class="fa-solid fa-sparkles"></i> Did You Know?</strong>
                    <p>${item.didYouKnow}</p>
                </div>` : ''}

                ${item.takeaway ? `
                <div class="takeaway-card">
                    <strong><i class="fa-solid fa-graduation-cap"></i> Educational Takeaway</strong>
                    <p>${item.takeaway}</p>
                </div>` : ''}
            `;
        };

        renderFacts();

        modal.classList.add('active');

        // --- Dynamic Live Wikipedia Fetch ---
        if (targetSlug) {
            fetchWikipediaSummary(targetSlug).then(wikiData => {
                if (!wikiData || !modal.classList.contains('active')) return;

                // Update thumbnail image from live Wikipedia
                if (wikiData.thumbnail?.source && imgWrapEl && imgEl) {
                    imgEl.src = wikiData.thumbnail.source;
                    imgEl.alt = wikiData.title || item.name;
                    imgWrapEl.style.display = 'block';
                }

                // Dynamically extract highlight sentences from Wikipedia
                if (wikiData.extract) {
                    const sentences = wikiData.extract.split(/(?<=[.?!])\s+/).filter(s => s.trim().length > 25);
                    const highlights = sentences.slice(0, 2);
                    if (highlights.length > 0) {
                        renderFacts(highlights.map(h => `Wikipedia: ${h}`));
                    }
                }
            }).catch(() => {});
        }

        if (window.progressManager) {
            window.progressManager.addXP(5, `read_${item.id || 'article'}`);
            window.progressManager.playSound('click');
        }
    }

    bindEvents() {
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.learn-btn, .culture-info-btn, .knowledge-btn, [data-info], [data-explain]');
            if (btn) {
                const key = btn.dataset.info || btn.dataset.explain || btn.getAttribute('href');
                if (key && !key.startsWith('#')) {
                    e.preventDefault();
                    this.open(key);
                }
            }

            const imgContainer = e.target.closest('.history-image, .culture-icon, .knowledge-icon');
            if (imgContainer) {
                const parentCard = imgContainer.closest('.history-card, .culture-card, .knowledge-card');
                if (parentCard) {
                    const learnBtn = parentCard.querySelector('.learn-btn, .culture-info-btn, .knowledge-btn');
                    if (learnBtn && learnBtn.dataset.info) {
                        e.preventDefault();
                        this.open(learnBtn.dataset.info);
                    }
                }
            }
        });

        const closeBtn = document.querySelector('[data-close="infoModal"]');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                const modal = document.getElementById('infoModal');
                if (modal) modal.classList.remove('active');
            });
        }
    }
}

window.heritageModalSystem = new HeritageModalSystem();
window.openInfo = function(key) {
    if (window.heritageModalSystem) {
        window.heritageModalSystem.open(key);
    }
};


/* =========================================================
   5. THREE.JS 3D SCENE MANAGER
========================================================= */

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

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x130d08);
        this.scene.fog = new THREE.FogExp2(0x130d08, 0.035);

        const width = this.container.clientWidth || 800;
        const height = this.container.clientHeight || 500;
        this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        this.camera.position.set(9, 8, 12);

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

        if (THREE.OrbitControls) {
            this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
            this.controls.enableDamping = true;
            this.controls.dampingFactor = 0.05;
            this.controls.maxPolarAngle = Math.PI / 2 - 0.02;
            this.controls.minDistance = 3;
            this.controls.maxDistance = 28;
            this.controls.target.set(0, 1, 0);
        }

        this.setupLighting();
        this.setupGround();
        this.loadWorld(mode);
        this.bindEvents();
        this.animate();
    }

    setupLighting() {
        const ambientLight = new THREE.AmbientLight(0xfff1d6, 1.2);
        this.scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xfff7e6, 1.8);
        sunLight.position.set(12, 20, 10);
        sunLight.castShadow = true;
        this.scene.add(sunLight);

        const fillLight = new THREE.PointLight(0xff9944, 0.8, 25);
        fillLight.position.set(-8, 6, -6);
        this.scene.add(fillLight);
    }

    setupGround() {
        const groundGeo = new THREE.PlaneGeometry(36, 36);
        const groundMat = new THREE.MeshStandardMaterial({ color: 0x472d1a, roughness: 0.95 });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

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

    buildHarappanCity() {
        const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xba7643, roughness: 0.85 });
        const darkBrickMat = new THREE.MeshStandardMaterial({ color: 0x874922, roughness: 0.9 });
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x5a3922, roughness: 0.95 });
        const waterMat = new THREE.MeshStandardMaterial({ color: 0x227788, roughness: 0.2, metalness: 0.1 });

        const road = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.08, 20), roadMat);
        road.position.set(0, 0.04, 0);
        this.scene.add(road);

        const drain = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 20), darkBrickMat);
        drain.position.set(1.4, 0.07, 0);
        drain.userData = { title: "Covered Burnt-Brick Drain", infoKey: "indus" };
        this.scene.add(drain);
        this.interactiveObjects.push(drain);

        const housePositions = [[-4.5, 1.2, -4], [-4.5, 1.2, 5], [4.5, 1.2, -4], [4.5, 1.2, 5]];
        housePositions.forEach((pos, i) => {
            const house = new THREE.Group();
            const walls = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.2, 2.8), terracottaMat);
            walls.position.y = 1.1;
            walls.castShadow = true;
            house.add(walls);
            house.position.set(...pos);
            house.userData = { title: `Harappan House #${i + 1}`, infoKey: "indus" };
            this.scene.add(house);
            this.interactiveObjects.push(walls);
        });

        const bathGroup = new THREE.Group();
        const bathOuter = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.0, 4.0), terracottaMat);
        bathOuter.position.y = 0.5;
        bathGroup.add(bathOuter);
        const bathWater = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.3, 2.8), waterMat);
        bathWater.position.y = 0.85;
        bathGroup.add(bathWater);
        bathGroup.position.set(-5, 0, 0);
        bathGroup.userData = { title: "The Great Bath", infoKey: "bath" };
        this.scene.add(bathGroup);
        this.interactiveObjects.push(bathOuter);

        const well = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.2, 16), terracottaMat);
        well.position.set(3.5, 0.6, 0.5);
        well.userData = { title: "Trapezoidal Brick Well", infoKey: "indus" };
        this.scene.add(well);
        this.interactiveObjects.push(well);

        this.addHotspot([-5, 1.8, 0], "The Great Bath", "bath");
        this.addHotspot([3.5, 1.6, 0.5], "City Well", "indus");
        this.addHotspot([1.4, 0.6, 2], "Covered Drainage", "indus");
    }

    buildTemple() {
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc89862, roughness: 0.8 });
        const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x986c3d, roughness: 0.85 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.7 });

        const base = new THREE.Mesh(new THREE.BoxGeometry(9, 1.2, 12), darkStoneMat);
        base.position.set(0, 0.6, 0);
        base.userData = { title: "Adhisthana (Temple Plinth)", infoKey: "temple" };
        this.scene.add(base);
        this.interactiveObjects.push(base);

        const sanctum = new THREE.Mesh(new THREE.BoxGeometry(4.5, 3.5, 4.5), stoneMat);
        sanctum.position.set(0, 2.95, -3);
        sanctum.userData = { title: "Garbhagriha (Womb Chamber)", infoKey: "temple" };
        this.scene.add(sanctum);
        this.interactiveObjects.push(sanctum);

        const shikhara = new THREE.Mesh(new THREE.ConeGeometry(2.4, 6.5, 8), stoneMat);
        shikhara.position.set(0, 7.95, -3);
        shikhara.userData = { title: "Shikhara / Vimana (Spire)", infoKey: "temple" };
        this.scene.add(shikhara);
        this.interactiveObjects.push(shikhara);

        const kalasha = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.0, 16), goldMat);
        kalasha.position.set(0, 12.0, -3);
        kalasha.userData = { title: "Kalasha (Golden Finial)", infoKey: "temple" };
        this.scene.add(kalasha);
        this.interactiveObjects.push(kalasha);

        const mandapaRoof = new THREE.Mesh(new THREE.ConeGeometry(3.6, 2.0, 4), darkStoneMat);
        mandapaRoof.position.set(0, 4.5, 2.5);
        mandapaRoof.rotation.y = Math.PI / 4;
        mandapaRoof.userData = { title: "Mandapa (Assembly Hall)", infoKey: "temple" };
        this.scene.add(mandapaRoof);
        this.interactiveObjects.push(mandapaRoof);

        const pillarCoords = [[-2, 2.2, 1], [2, 2.2, 1], [-2, 2.2, 4], [2, 2.2, 4]];
        pillarCoords.forEach(pos => {
            const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 2.2, 12), stoneMat);
            pillar.position.set(...pos);
            pillar.userData = { title: "Carved Stone Pillar", infoKey: "temple" };
            this.scene.add(pillar);
            this.interactiveObjects.push(pillar);
        });

        this.addHotspot([0, 8.5, -3], "Shikhara Spire", "temple");
        this.addHotspot([0, 3.2, -3], "Garbhagriha Sanctum", "temple");
        this.addHotspot([0, 3.0, 2.5], "Mandapa Assembly Hall", "temple");
    }

    buildTajMahal() {
        const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf4f0ea, roughness: 0.35, metalness: 0.05 });
        const poolWaterMat = new THREE.MeshStandardMaterial({ color: 0x1f5c6b, roughness: 0.15, metalness: 0.2 });

        const plinth = new THREE.Mesh(new THREE.BoxGeometry(10, 1.2, 10), marbleMat);
        plinth.position.set(0, 0.6, -2);
        this.scene.add(plinth);

        const tomb = new THREE.Mesh(new THREE.BoxGeometry(6, 4.5, 6), marbleMat);
        tomb.position.set(0, 3.45, -2);
        tomb.userData = { title: "Taj Mahal Central Tomb", infoKey: "mughal" };
        this.scene.add(tomb);
        this.interactiveObjects.push(tomb);

        const dome = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2), marbleMat);
        dome.position.set(0, 5.7, -2);
        dome.scale.set(1, 1.35, 1);
        dome.userData = { title: "Central Bulbous Marble Dome", infoKey: "mughal" };
        this.scene.add(dome);
        this.interactiveObjects.push(dome);

        const minarets = [[-4.2, -6.2], [4.2, -6.2], [-4.2, 2.2], [4.2, 2.2]];
        minarets.forEach(pos => {
            const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.55, 7.5, 16), marbleMat);
            minaret.position.set(pos[0], 4.95, pos[1]);
            minaret.userData = { title: "Guard Minaret", infoKey: "mughal" };
            this.scene.add(minaret);
            this.interactiveObjects.push(minaret);
        });

        const pool = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.08, 9), poolWaterMat);
        pool.position.set(0, 0.05, 5);
        this.scene.add(pool);

        this.addHotspot([0, 7.0, -2], "Central Onion Dome", "mughal");
        this.addHotspot([4.2, 5.0, 2.2], "Outward-Tilted Minaret", "mughal");
    }

    buildQutubMinar() {
        const redStone = new THREE.MeshStandardMaterial({ color: 0x9e3f2d, roughness: 0.8 });
        const buffStone = new THREE.MeshStandardMaterial({ color: 0xc48259, roughness: 0.8 });
        const ironMat = new THREE.MeshStandardMaterial({ color: 0x3d3936, roughness: 0.6, metalness: 0.8 });

        const tiers = [
            { radiusBottom: 2.2, radiusTop: 1.8, height: 3.5, y: 1.75, mat: redStone },
            { radiusBottom: 1.7, radiusTop: 1.4, height: 3.0, y: 5.0, mat: redStone },
            { radiusBottom: 1.3, radiusTop: 1.0, height: 2.5, y: 7.75, mat: redStone },
            { radiusBottom: 0.95, radiusTop: 0.75, height: 2.0, y: 10.0, mat: buffStone }
        ];

        tiers.forEach((t, i) => {
            const tier = new THREE.Mesh(new THREE.CylinderGeometry(t.radiusTop, t.radiusBottom, t.height, 20), t.mat);
            tier.position.y = t.y;
            tier.userData = { title: `Qutub Minar Storey #${i + 1}`, infoKey: "sultanate" };
            this.scene.add(tier);
            this.interactiveObjects.push(tier);
        });

        const ironPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 4.5, 16), ironMat);
        ironPillar.position.set(4, 2.25, 2);
        ironPillar.userData = { title: "Gupta Rust-Resistant Iron Pillar", infoKey: "science" };
        this.scene.add(ironPillar);
        this.interactiveObjects.push(ironPillar);

        this.addHotspot([0, 6.0, 0], "Qutub Minar", "sultanate");
        this.addHotspot([4, 2.5, 2], "Rustless Iron Pillar", "science");
    }

    buildSanchiStupa() {
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0xb59a7a, roughness: 0.85 });
        const darkStone = new THREE.MeshStandardMaterial({ color: 0x7a634b, roughness: 0.9 });

        const medhi = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 7.0, 1.2, 32), darkStone);
        medhi.position.y = 0.6;
        this.scene.add(medhi);

        const anda = new THREE.Mesh(new THREE.SphereGeometry(5.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), stoneMat);
        anda.position.y = 1.2;
        anda.userData = { title: "Anda (Hemispherical Dome)", infoKey: "maurya" };
        this.scene.add(anda);
        this.interactiveObjects.push(anda);

        const harmika = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 1.6), darkStone);
        harmika.position.y = 6.8;
        this.scene.add(harmika);

        this.addHotspot([0, 4.5, 0], "Hemispherical Anda", "maurya");
    }

    buildGreatBathFocus() {
        this.buildHarappanCity();
        if (this.camera) {
            this.camera.position.set(-5, 4.5, 5);
            if (this.controls) this.controls.target.set(-5, 1, 0);
        }
    }

    buildFortress() {
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0x7c5d41, roughness: 0.9 });
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x937254, roughness: 0.85 });

        const wallPositions = [
            [0, 1.5, -6, 14, 3, 1.2],
            [0, 1.5, 6, 14, 3, 1.2]
        ];
        wallPositions.forEach(w => {
            const wall = new THREE.Mesh(new THREE.BoxGeometry(w[3], w[4], w[5]), wallMat);
            wall.position.set(w[0], w[1], w[2]);
            this.scene.add(wall);
        });

        const gate = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3.2, 0.4), stoneMat);
        gate.position.set(0, 1.6, 6);
        gate.userData = { title: "Elephant-Proof Spiked Gate", infoKey: "forts" };
        this.scene.add(gate);
        this.interactiveObjects.push(gate);

        this.addHotspot([0, 2.5, 6], "Fortress Gate", "forts");
    }

    buildArtifactViewer(type) {
        if (this.camera) {
            this.camera.position.set(0, 2, 5);
            if (this.controls) this.controls.target.set(0, 1.2, 0);
        }

        const pedMat = new THREE.MeshStandardMaterial({ color: 0x2e1f14, roughness: 0.7 });
        const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.8, 1.2, 24), pedMat);
        pedestal.position.y = 0.6;
        this.scene.add(pedestal);

        if (type === 'seal') {
            const sealMat = new THREE.MeshStandardMaterial({ color: 0xc4b395, roughness: 0.6 });
            const seal = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.25, 1.8), sealMat);
            seal.position.y = 1.6;
            seal.rotation.x = Math.PI / 6;
            seal.userData = { title: "Pashupati Steatite Seal", infoKey: "indus" };
            this.scene.add(seal);
            this.interactiveObjects.push(seal);
            this.addHotspot([0, 2.0, 0], "Pashupati Seal", "indus");
        } else if (type === 'nataraja') {
            const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x996535, roughness: 0.4, metalness: 0.7 });
            const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.12, 16, 48), bronzeMat);
            ring.position.y = 2.4;
            ring.userData = { title: "Chola Bronze Nataraja", infoKey: "chola" };
            this.scene.add(ring);
            this.interactiveObjects.push(ring);
            this.addHotspot([0, 2.6, 0], "Chola Bronze Nataraja", "chola");
        } else {
            const coinMat = new THREE.MeshStandardMaterial({ color: 0xbcbcbc, roughness: 0.35, metalness: 0.8 });
            const coin = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.1, 8), coinMat);
            coin.position.y = 1.8;
            coin.rotation.x = Math.PI / 4;
            coin.userData = { title: "Mauryan Punch-Marked Coin", infoKey: "maurya" };
            this.scene.add(coin);
            this.interactiveObjects.push(coin);
            this.addHotspot([0, 2.1, 0], "Silver Punch-Marked Coin", "maurya");
        }
    }

    buildRoyalCourt() {
        const floorMat = new THREE.MeshStandardMaterial({ color: 0x8a4f28, roughness: 0.7 });
        const goldThroneMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.7 });

        const courtFloor = new THREE.Mesh(new THREE.BoxGeometry(12, 0.4, 10), floorMat);
        courtFloor.position.y = 0.2;
        this.scene.add(courtFloor);

        const throne = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.2, 1.8), goldThroneMat);
        throne.position.set(0, 1.5, -3);
        throne.userData = { title: "Imperial Throne (Takht)", infoKey: "mughal" };
        this.scene.add(throne);
        this.interactiveObjects.push(throne);

        this.addHotspot([0, 2.6, -3], "Imperial Throne", "mughal");
    }

    addHotspot(position, label, infoKey) {
        const markerGeo = new THREE.SphereGeometry(0.22, 16, 16);
        const markerMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
        const marker = new THREE.Mesh(markerGeo, markerMat);
        marker.position.set(...position);
        marker.userData = { isHotspot: true, label, infoKey };

        const ringGeo = new THREE.RingGeometry(0.3, 0.42, 24);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xffb703, side: THREE.DoubleSide, transparent: true, opacity: 0.7 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2;
        marker.add(ring);

        this.scene.add(marker);
        this.interactiveObjects.push(marker);
        this.hotspots.push(marker);
    }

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

            if (title) showToast(`Exploring: ${title}`);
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
        this.container.innerHTML = `
            <div style="padding: 40px 20px; text-align: center; color: #ffb703;">
                <i class="fa-solid fa-cube" style="font-size: 3rem; margin-bottom: 12px; opacity: 0.8;"></i>
                <h3>3D Interactive Mode Available</h3>
                <p style="color: #d6c5b2; max-width: 420px; margin: 10px auto;">
                    Explore architectural reconstructions and historical models through our interactive learning cards below.
                </p>
            </div>
        `;
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());

        if (this.controls) this.controls.update();

        const time = performance.now() * 0.003;
        this.hotspots.forEach(h => {
            const s = 1 + Math.sin(time) * 0.15;
            h.scale.set(s, s, s);
        });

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
                    if (Array.isArray(child.material)) child.material.forEach(m => m.dispose());
                    else child.material.dispose();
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


/* =========================================================
   6. 3D GAMES ENGINE
========================================================= */

class HeritageGamesEngine {
    constructor() {
        this.currentGameType = null;
        this.currentStepIndex = 0;
        this.score = 0;
        this.difficulty = 'medium'; // 'easy' | 'medium' | 'hard'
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

        // Update best score display for this difficulty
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
            setTimeout(() => {
                if (window.threeSceneManager) {
                    window.threeSceneManager.handleResize();
                }
            }, 60);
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

        // Attach difficulty button listeners if not already bound
        ['easy', 'medium', 'hard'].forEach(diff => {
            const btn = document.getElementById(`threeDDiff_${diff}`);
            if (btn && !btn._bound) {
                btn._bound = true;
                btn.addEventListener('click', () => this.setDifficulty(diff));
            }
        });

        // Attach power-up buttons in 3D modal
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
        
        // 50:50: Disable 2 incorrect options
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
            
            // Hard difficulty penalty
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

        // Reward calculation based on difficulty
        const coinsReward = this.difficulty === 'hard' ? 55 : (this.difficulty === 'easy' ? 20 : 35);
        const xpReward = this.difficulty === 'hard' ? 100 : (this.difficulty === 'easy' ? 40 : 60);

        // Record high score and check if new best
        let scoreStats = { isNewBest: false, bestScore: this.score, prevScore: 0 };
        if (window.progressManager) {
            scoreStats = window.progressManager.recordGameScore('3d_' + this.currentGameType, this.difficulty, this.score, this.score > 0);
            window.progressManager.addXP(this.score + xpReward, `completed_${this.currentGameType}`, badgeId);
            window.progressManager.addCoins(coinsReward, `3D ${d.name} (${this.difficulty.toUpperCase()})`);
            window.progressManager.playSound('victory');
        }

        // Star rating calculation (1 to 3 stars)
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


/* =========================================================
   7. INTERACTIVE TIMELINE MANAGER
========================================================= */

class TimelineManager {
    constructor() {
        this.timelineData = [];
        this.currentEraIndex = 1;
        this.container = null;
    }

    init() {
        this.timelineData = window.HeritageData?.timeline || [];
        this.container = document.getElementById('timelineContainer');
        if (!this.container) return;
        this.renderTimeline();
    }

    renderTimeline() {
        if (!this.container || this.timelineData.length === 0) return;

        const current = this.timelineData[this.currentEraIndex];

        this.container.innerHTML = `
            <div class="timeline-track-wrap">
                <div class="timeline-track" id="timelineTrack">
                    ${this.timelineData.map((era, idx) => `
                        <button class="timeline-node ${idx === this.currentEraIndex ? 'active' : ''}" data-index="${idx}">
                            <span class="node-dot"></span>
                            <span class="node-title">${era.title}</span>
                            <small class="node-dates">${era.dates}</small>
                        </button>
                    `).join('')}
                </div>
            </div>

            <div class="timeline-showcase-card">
                <div class="showcase-header">
                    <div class="showcase-meta">
                        <span class="badge-pill">${current.badge}</span>
                        <h3>${current.title}</h3>
                        <div class="showcase-dates"><i class="fa-solid fa-clock"></i> ${current.dates}</div>
                    </div>
                    <div class="showcase-actions">
                        <button class="primary-btn small-btn" id="timeline3DBtn" data-era="${current.eraId}">
                            <i class="fa-solid fa-cube"></i> Explore Era in 3D
                        </button>
                    </div>
                </div>

                <p class="showcase-desc">${current.description}</p>

                <div class="showcase-grid">
                    <div class="showcase-col">
                        <h4><i class="fa-solid fa-crown"></i> Key Figures</h4>
                        <div class="pill-tags">
                            ${current.keyFigures.map(f => `<span class="tag-pill">${f}</span>`).join('')}
                        </div>
                    </div>

                    <div class="showcase-col">
                        <h4><i class="fa-solid fa-landmark"></i> Iconic Monuments</h4>
                        <div class="pill-tags">
                            ${current.keyMonuments.map(m => `<span class="tag-pill clickable-tag" data-explain="${current.eraId}">${m}</span>`).join('')}
                        </div>
                    </div>

                    <div class="showcase-col">
                        <h4><i class="fa-solid fa-gem"></i> Key Artifacts</h4>
                        <div class="pill-tags">
                            ${current.keyArtifacts.map(a => `<span class="tag-pill clickable-tag" data-explain="${current.eraId}">${a}</span>`).join('')}
                        </div>
                    </div>
                </div>

                <div class="showcase-milestones">
                    <h4><i class="fa-solid fa-timeline"></i> Crucial Civilizational Milestones</h4>
                    <div class="milestones-list">
                        ${current.milestones.map(m => `
                            <div class="milestone-item">
                                <i class="fa-solid fa-check-circle"></i>
                                <span>${m}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        this.bindEvents();
    }

    bindEvents() {
        const nodes = this.container.querySelectorAll('.timeline-node');
        nodes.forEach(node => {
            node.addEventListener('click', () => {
                this.currentEraIndex = parseInt(node.dataset.index, 10);
                this.renderTimeline();
                if (window.progressManager) {
                    window.progressManager.addXP(10, `timeline_${this.timelineData[this.currentEraIndex].eraId}`);
                }
            });
        });

        const threeDBtn = document.getElementById('timeline3DBtn');
        if (threeDBtn) {
            threeDBtn.addEventListener('click', () => {
                const era = threeDBtn.dataset.era;
                let gameMode = 'city';
                if (era === 'medieval' || era === 'chola') gameMode = 'temple';
                else if (era === 'sultanate') gameMode = 'qutubMinar';
                else if (era === 'mughal') gameMode = 'tajMahal';
                else if (era === 'maurya') gameMode = 'sanchiStupa';
                else if (era === 'indus') gameMode = 'city';

                if (window.heritageGamesEngine) {
                    window.heritageGamesEngine.start3DGame(gameMode);
                }
            });
        }
    }
}

window.timelineManager = new TimelineManager();


/* =========================================================
   8. REAL-TIME SEARCH & DISCOVERY FILTER
========================================================= */

class SearchFilterManager {
    constructor() {
        this.searchIndex = [];
        this.inputEl = null;
        this.resultsEl = null;
    }

    init() {
        this.buildIndex();
        this.inputEl = document.getElementById('globalSearchInput');
        this.resultsEl = document.getElementById('searchResults');
        if (!this.inputEl || !this.resultsEl) return;

        this.inputEl.addEventListener('input', (e) => this.handleSearch(e.target.value.trim()));
        this.inputEl.addEventListener('focus', () => {
            if (this.inputEl.value.trim()) this.resultsEl.classList.add('show');
        });

        document.addEventListener('click', (e) => {
            if (!this.inputEl.contains(e.target) && !this.resultsEl.contains(e.target)) {
                this.resultsEl.classList.remove('show');
            }
        });
    }

    buildIndex() {
        const data = window.HeritageData;
        if (!data) return;

        (data.timeline || []).forEach(era => {
            this.searchIndex.push({
                type: "Era / Dynasty",
                title: era.title,
                subtitle: `${era.dates} • ${era.badge}`,
                infoKey: era.eraId,
                keywords: `${era.title} ${era.dates} ${era.description} ${(era.keyFigures || []).join(' ')} ${(era.keyMonuments || []).join(' ')}`
            });
        });

        if (data.learningToys3D?.monumentExplorer) {
            Object.values(data.learningToys3D.monumentExplorer).forEach(mon => {
                this.searchIndex.push({
                    type: "Monument & Architecture",
                    title: mon.name,
                    subtitle: `${mon.region} • ${mon.period}`,
                    infoKey: mon.id,
                    keywords: `${mon.name} ${mon.region} ${mon.material} ${mon.historicalSignificance}`
                });
            });
        }

        (data.artifacts3D || []).forEach(art => {
            this.searchIndex.push({
                type: "Artifact & Archaeological Find",
                title: art.name,
                subtitle: `${art.material} • ${art.period}`,
                infoKey: art.id,
                keywords: `${art.name} ${art.material} ${art.period} ${art.region} ${art.type}`
            });
        });

        const crafts = [
            { title: "Madhubani Folk Art", subtitle: "Mithila, Bihar • Geometric Ritual Wall Painting", key: "madhubani", keywords: "madhubani mithila bihar painting fish flora natural colors" },
            { title: "South Indian Temple Architecture", subtitle: "Dravidian Stone Craftsmanship & Gopurams", key: "temple", keywords: "temple dravida chola gopuram vimana mandapa shikhara" },
            { title: "Warli Tribal Art", subtitle: "Maharashtra • Ancient Geometric Mud Wall Art", key: "warli", keywords: "warli maharashtra tribal tarpa dance white rice paste geometric" },
            { title: "Kashmiri Handlooms & Crafts", subtitle: "Jammu & Kashmir • Pashmina & Papier-Mâché", key: "kashmir", keywords: "kashmir pashmina wool carpet papier mache embroidery" },
            { title: "Gond Storytelling Art", subtitle: "Central India • Tribal Dots & Forest Patterns", key: "gond", keywords: "gond madhya pradesh tribal animals nature patterns dots" },
            { title: "Northeastern Traditions & Root Bridges", subtitle: "Meghalaya & Assam • Bio-Engineering & Handlooms", key: "northeast", keywords: "northeast living root bridges assam silk textiles" }
        ];

        crafts.forEach(c => {
            this.searchIndex.push({
                type: "Art & Living Culture",
                title: c.title,
                subtitle: c.subtitle,
                infoKey: c.key,
                keywords: `${c.title} ${c.subtitle} ${c.keywords}`
            });
        });
    }

    handleSearch(query) {
        if (!query || query.length < 2) {
            this.resultsEl.innerHTML = "";
            this.resultsEl.classList.remove('show');
            return;
        }

        const q = query.toLowerCase();
        const matches = this.searchIndex.filter(item => item.keywords.toLowerCase().includes(q)).slice(0, 6);

        if (matches.length === 0) {
            this.resultsEl.innerHTML = `
                <div class="search-empty">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <span>No heritage records found for "${query}". Try "Indus", "Chola", "Temple", or "Ashoka".</span>
                </div>
            `;
            this.resultsEl.classList.add('show');
            return;
        }

        this.resultsEl.innerHTML = matches.map(m => `
            <div class="search-result-item" data-key="${m.infoKey}">
                <div class="search-item-header">
                    <span class="search-item-type">${m.type}</span>
                </div>
                <div class="search-item-title">${m.title}</div>
                <div class="search-item-sub">${m.subtitle}</div>
            </div>
        `).join('');

        this.resultsEl.classList.add('show');

        this.resultsEl.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const key = item.dataset.key;
                this.resultsEl.classList.remove('show');
                this.inputEl.value = "";
                if (window.heritageModalSystem) {
                    window.heritageModalSystem.open(key);
                }
            });
        });
    }
}

window.searchFilterManager = new SearchFilterManager();


/* =========================================================
   9. NAVIGATION, THEME & SCROLL REVEAL
========================================================= */

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
const drawerBackdrop = $("#drawerBackdrop");
const drawerCloseBtn = $("#drawerCloseBtn");
const drawerRunnerToyBtn = $("#drawerRunnerToyBtn");

/**
 * Synchronizes visibility of items between the top navbar display and the
 * three-line hamburger menu drawer.
 * Strict Rule:
 *  - Buttons showing on the display MUST NOT be in the three-line drawer menu.
 *  - Buttons NOT showing on the display for that device ONLY THEN appear in the three-line drawer menu.
 */
function syncNavbarAndDrawerVisibility() {
    const isVisibleOnDisplay = (el) => {
        if (!el) return false;
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0' && el.offsetWidth > 0;
    };

    const toggleDrawerItem = (drawerEl, isNavbarVisible, displayType = 'flex') => {
        if (!drawerEl) return;
        if (isNavbarVisible) {
            drawerEl.style.setProperty('display', 'none', 'important');
        } else {
            drawerEl.style.setProperty('display', displayType, 'important');
        }
    };

    // 1. Search Bar
    const navSearch = document.querySelector('.nav-search-wrap');
    const drawerSearch = document.querySelector('.drawer-search-wrap');
    toggleDrawerItem(drawerSearch, isVisibleOnDisplay(navSearch), 'flex');

    // 2. Time Runner 3D Pill
    const navRunner = document.getElementById('navOpenRunnerToyBtn');
    const drawerRunner = document.getElementById('drawerRunnerToyBtn');
    toggleDrawerItem(drawerRunner, isVisibleOnDisplay(navRunner), 'flex');

    // 3. Chronicles 3D Dropdown / Button
    const navChronicles = document.getElementById('openChroniclesNavBtn') || document.getElementById('chroniclesNavContainer');
    const drawerChronicles = document.getElementById('drawerChroniclesBtn');
    toggleDrawerItem(drawerChronicles, isVisibleOnDisplay(navChronicles), 'flex');

    // 4. Utility: Sound
    const navSound = document.getElementById('soundToggleBtn');
    const drawerSound = document.getElementById('drawerSoundBtn');
    toggleDrawerItem(drawerSound, isVisibleOnDisplay(navSound), 'flex');

    // 5. Utility: Theme
    const navTheme = document.getElementById('darkModeBtn');
    const drawerTheme = document.getElementById('drawerThemeBtn');
    toggleDrawerItem(drawerTheme, isVisibleOnDisplay(navTheme), 'flex');

    // 6. Utility: HeritageBot AI
    const navChat = document.getElementById('chatOpenNav');
    const drawerChat = document.getElementById('drawerChatBtn');
    toggleDrawerItem(drawerChat, isVisibleOnDisplay(navChat), 'flex');

    // 7. Drawer utilities row container: hide row if all 3 utility items are hidden
    const drawerUtilsRow = document.querySelector('.drawer-utilities-row');
    if (drawerUtilsRow) {
        const soundHidden = drawerSound && drawerSound.style.display === 'none';
        const themeHidden = drawerTheme && drawerTheme.style.display === 'none';
        const chatHidden = drawerChat && drawerChat.style.display === 'none';
        if (soundHidden && themeHidden && chatHidden) {
            drawerUtilsRow.style.setProperty('display', 'none', 'important');
        } else {
            drawerUtilsRow.style.setProperty('display', 'grid', 'important');
        }
    }
}

window.syncNavbarAndDrawerVisibility = syncNavbarAndDrawerVisibility;
window.addEventListener('resize', () => {
    syncNavbarAndDrawerVisibility();
});
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncNavbarAndDrawerVisibility);
} else {
    setTimeout(syncNavbarAndDrawerVisibility, 50);
}

function openNavDrawer() {
    syncNavbarAndDrawerVisibility();
    if (navLinks) navLinks.classList.add("active");
    if (drawerBackdrop) drawerBackdrop.classList.add("active");
    document.body.style.overflow = "hidden";
    const icon = menuToggle?.querySelector("i");
    if (icon) icon.className = "fa-solid fa-xmark";
}

function closeNavDrawer() {
    if (navLinks) navLinks.classList.remove("active");
    if (drawerBackdrop) drawerBackdrop.classList.remove("active");
    document.body.style.overflow = "";
    const icon = menuToggle?.querySelector("i");
    if (icon) icon.className = "fa-solid fa-bars";
}

window.openNavDrawer = openNavDrawer;
window.closeNavDrawer = closeNavDrawer;

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (navLinks.classList.contains("active")) {
            closeNavDrawer();
        } else {
            openNavDrawer();
        }
    });

    if (drawerCloseBtn) {
        drawerCloseBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            closeNavDrawer();
        });
    }

    if (drawerBackdrop) {
        drawerBackdrop.addEventListener("click", () => {
            closeNavDrawer();
        });
    }

    // Close on Escape key press
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navLinks.classList.contains("active")) {
            closeNavDrawer();
        }
    });

    // Clicking any nav item closes the drawer
    $$(".drawer-nav-item, .nav-links a, .nav-btn").forEach((item) => {
        item.addEventListener("click", () => {
            closeNavDrawer();
        });
    });

    // --- IN-DRAWER 3D EXPERIENCES HUB WIRING ---
    if (drawerRunnerToyBtn) {
        drawerRunnerToyBtn.addEventListener("click", () => {
            closeNavDrawer();
            const mainRunnerBtn = $("#navOpenRunnerToyBtn");
            if (mainRunnerBtn) {
                mainRunnerBtn.click();
            } else if (window.bharatRunnerGame) {
                window.bharatRunnerGame.start();
            }
        });
    }

    const drawerChroniclesBtn = $("#drawerChroniclesBtn");
    if (drawerChroniclesBtn) {
        drawerChroniclesBtn.addEventListener("click", () => {
            closeNavDrawer();
            const heroChroniclesBtn = $("#heroChroniclesBtn");
            if (heroChroniclesBtn) {
                heroChroniclesBtn.click();
            } else if (window.chroniclesOfBharat) {
                window.chroniclesOfBharat.start();
            }
        });
    }

    const drawerEraHubBtn = $("#drawerEraHubBtn");
    if (drawerEraHubBtn) {
        drawerEraHubBtn.addEventListener("click", () => {
            closeNavDrawer();
            if (window.chroniclesHub) {
                window.chroniclesHub.openMainMenu();
            } else if (window.chroniclesEra3D) {
                window.chroniclesEra3D.launchEra('maurya');
            }
        });
    }

    const drawerCholaBtn = $("#drawerCholaBtn");
    if (drawerCholaBtn) {
        drawerCholaBtn.addEventListener("click", () => {
            closeNavDrawer();
            if (window.cholaGame) {
                window.cholaGame.start();
            } else if (window.chroniclesHub) {
                window.chroniclesHub.openEraModal('medieval');
            }
        });
    }

    const drawerCivBtn = $("#drawerCivBtn");
    if (drawerCivBtn) {
        drawerCivBtn.addEventListener("click", () => {
            closeNavDrawer();
            if (window.heritageGamesEngine) {
                window.heritageGamesEngine.startStep3D('city');
            } else {
                const civSection = document.getElementById('civilization-3d');
                if (civSection) civSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // --- IN-DRAWER QUICK UTILITY CONTROLS ---
    const drawerSoundBtn = $("#drawerSoundBtn");
    if (drawerSoundBtn) {
        drawerSoundBtn.addEventListener("click", () => {
            const mainSoundBtn = $("#soundToggleBtn");
            if (mainSoundBtn) {
                mainSoundBtn.click();
            } else if (window.progressManager) {
                window.progressManager.toggleSound();
            }
            const isMuted = window.soundManager ? !window.soundManager.soundEnabled : (window.progressManager ? !window.progressManager.soundEnabled : false);
            const icon = drawerSoundBtn.querySelector("i");
            const span = drawerSoundBtn.querySelector("span");
            if (icon && span) {
                icon.className = isMuted ? "fa-solid fa-volume-xmark" : "fa-solid fa-volume-high";
                span.textContent = isMuted ? "Sound: OFF" : "Sound: ON";
            }
        });
    }

    const drawerThemeBtn = $("#drawerThemeBtn");
    if (drawerThemeBtn) {
        drawerThemeBtn.addEventListener("click", () => {
            const darkModeBtn = $("#darkModeBtn");
            if (darkModeBtn) darkModeBtn.click();
            const isLight = document.body.classList.contains("light");
            const icon = drawerThemeBtn.querySelector("i");
            const span = drawerThemeBtn.querySelector("span");
            if (icon && span) {
                icon.className = isLight ? "fa-solid fa-sun" : "fa-solid fa-moon";
                span.textContent = isLight ? "Light Mode" : "Dark Mode";
            }
        });
    }

    const drawerChatBtn = $("#drawerChatBtn");
    if (drawerChatBtn) {
        drawerChatBtn.addEventListener("click", () => {
            closeNavDrawer();
            const chatOpenNav = $("#chatOpenNav") || $("#floatingChat");
            if (chatOpenNav) chatOpenNav.click();
        });
    }

    // --- IN-DRAWER GLOBAL SEARCH BAR ---
    const drawerSearchInput = $("#drawerSearchInput");
    if (drawerSearchInput) {
        drawerSearchInput.addEventListener("input", (e) => {
            const query = e.target.value.trim();
            const globalInput = $("#globalSearchInput");
            if (globalInput) {
                globalInput.value = query;
                globalInput.dispatchEvent(new Event("input", { bubbles: true }));
            }
        });
        drawerSearchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                closeNavDrawer();
                const query = e.target.value.trim();
                if (query) {
                    const historySection = document.getElementById("history");
                    if (historySection) historySection.scrollIntoView({ behavior: "smooth" });
                }
            }
        });
    }
}

const darkModeBtn = $("#darkModeBtn");
if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light");
        const icon = darkModeBtn.querySelector("i");
        if (document.body.classList.contains("light")) {
            if (icon) icon.className = "fa-solid fa-sun";
            showToast("Light mode enabled");
        } else {
            if (icon) icon.className = "fa-solid fa-moon";
            showToast("Dark mode enabled");
        }
    });
}

const soundToggleBtn = $("#soundToggleBtn");
if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
        if (window.progressManager) {
            window.progressManager.toggleSound();
        }
    });
}

$("#exploreBtn")?.addEventListener("click", () => {
    $("#history")?.scrollIntoView({ behavior: "smooth" });
});

$("#heroGameBtn")?.addEventListener("click", () => {
    $("#games")?.scrollIntoView({ behavior: "smooth" });
});

// Reveal on Scroll Observer
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1 }
);

$$(".reveal").forEach((element) => {
    revealObserver.observe(element);
});

// Guaranteed instant visibility and filter for History cards
function applyHistoryFilter(period = "all") {
    const cards = document.querySelectorAll(".history-card");
    cards.forEach((card) => {
        const cardPeriod = card.dataset.period;
        if (period === "all" || cardPeriod === period) {
            card.classList.remove("is-hidden");
            card.classList.add("show");
            card.style.setProperty("display", "flex", "important");
            card.style.setProperty("opacity", "1", "important");
            card.style.setProperty("visibility", "visible", "important");
        } else {
            card.classList.add("is-hidden");
            card.classList.remove("show");
            card.style.setProperty("display", "none", "important");
        }
    });
}
window.applyHistoryFilter = applyHistoryFilter;

// Run on load and immediately
applyHistoryFilter("all");
document.addEventListener("DOMContentLoaded", () => applyHistoryFilter("all"));
window.addEventListener("load", () => applyHistoryFilter("all"));


/* =========================================================
   10. FILTERS (HISTORY, CULTURE, GAMES)
========================================================= */

$$(".period-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        $$(".period-btn").forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
        const period = button.dataset.period || "all";
        applyHistoryFilter(period);
    });
});

$$(".culture-filter").forEach((button) => {
    button.addEventListener("click", () => {
        $$(".culture-filter").forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
        const region = button.dataset.region;

        $$(".culture-card").forEach((card) => {
            if (region === "all" || card.dataset.region === region) {
                card.style.display = "";
                card.classList.add("show");
            } else {
                card.style.display = "none";
            }
        });
    });
});

const gamePeriodFilter = $("#gamePeriodFilter");
const gameTypeFilter = $("#gameTypeFilter");

function filterGames() {
    if (!gamePeriodFilter || !gameTypeFilter) return;
    const period = gamePeriodFilter.value;
    const type = gameTypeFilter.value;
    let visible = 0;

    $$(".game-card").forEach((card) => {
        const matchPeriod = (period === "all" || card.dataset.period === "all" || card.dataset.period === period);
        const matchType = (type === "all" || card.dataset.type === type);

        if (matchPeriod && matchType) {
            card.style.display = "";
            card.classList.add("show");
            visible++;
        } else {
            card.style.display = "none";
        }
    });

    const noGamesEl = $("#noGames");
    if (noGamesEl) {
        noGamesEl.style.display = visible === 0 ? "block" : "none";
    }
}

gamePeriodFilter?.addEventListener("change", filterGames);
gameTypeFilter?.addEventListener("change", filterGames);

$("#resetGameFilters")?.addEventListener("click", () => {
    if (gamePeriodFilter) gamePeriodFilter.value = "all";
    if (gameTypeFilter) gameTypeFilter.value = "all";
    filterGames();
});


/* =========================================================
   11. QUIZ ENGINE (DYNAMIC TRIVIA API + VERIFIED HISTORY BANK)
========================================================= */

const quizCategories = {
    civilization: {
        title: "Ancient India Challenge",
        intro: "Test your knowledge of the Indus Valley, Vedic period, and ancient cities.",
        tag: "india",
        category: "history"
    },
    puzzle: {
        title: "Ancient Puzzle Challenge",
        intro: "Solve intriguing questions on ancient architecture and archaeology.",
        tag: "india",
        category: "history"
    },
    artifact: {
        title: "Historical Artifacts Quiz",
        intro: "Discover celebrated sculptures, seals, coins, and heritage artifacts.",
        tag: "india",
        category: "history"
    },
    monument: {
        title: "Monuments & Architecture Quiz",
        intro: "Explore magnificent temples, UNESCO World Heritage sites, and forts.",
        tag: "india",
        category: "history"
    },
    symbols: {
        title: "Historical Symbols & Emblems",
        intro: "Learn about the Ashoka Chakra, royal seals, and historical emblems.",
        tag: "india",
        category: "history"
    },
    painting: {
        title: "Traditional Arts & Culture Quiz",
        intro: "Test your knowledge of Madhubani, Warli, Gond, and classical arts.",
        tag: "india",
        category: "arts_and_literature"
    },
    freedom: {
        title: "Freedom Movement & Modern India",
        intro: "Relive India's historic struggle for independence and national democracy.",
        tag: "india",
        category: "history"
    }
};

/* Verified Indian history question pool as resilient fallback */
const indianHistoryFallbackBank = [
    {
        question: "Which ancient civilization built the Great Bath and planned cities with advanced brick drainage?",
        options: ["Indus Valley Civilization", "Gupta Empire", "Maratha Empire", "Mughal Empire"],
        answer: 0
    },
    {
        question: "Who was the renowned Mauryan emperor whose rock and pillar edicts spread messages of Dhamma across South Asia?",
        options: ["Ashoka the Great", "Chandragupta II", "Harsha", "Kanishka"],
        answer: 0
    },
    {
        question: "The Lion Capital of Sarnath, adopted as India's State Emblem, was created during the reign of which dynasty?",
        options: ["Maurya Dynasty", "Chola Dynasty", "Gupta Dynasty", "Kushan Dynasty"],
        answer: 0
    },
    {
        question: "The Brihadisvara Temple at Thanjavur, built of solid granite, was commissioned by which Chola emperor?",
        options: ["Rajaraja I", "Rajendra I", "Karikala", "Kulothunga I"],
        answer: 0
    },
    {
        question: "Which UNESCO World Heritage city in Karnataka was the magnificent capital of the Vijayanagara Empire?",
        options: ["Hampi", "Badami", "Pattadakal", "Aihole"],
        answer: 0
    },
    {
        question: "The traditional Warli tribal art, created using rice paste and geometric shapes, originates from which Indian state?",
        options: ["Maharashtra", "Bihar", "Rajasthan", "Kerala"],
        answer: 0
    },
    {
        question: "In what year did India officially become an independent sovereign nation?",
        options: ["1947", "1950", "1942", "1935"],
        answer: 0
    },
    {
        question: "The Madhubani or Mithila folk painting tradition is indigenous to which state of India?",
        options: ["Bihar", "Odisha", "Gujarat", "West Bengal"],
        answer: 0
    },
    {
        question: "Who was the architect of the Indian Constitution and Chairman of its Drafting Committee?",
        options: ["Dr. B. R. Ambedkar", "Jawaharlal Nehru", "Sardar Vallabhbhai Patel", "Dr. Rajendra Prasad"],
        answer: 0
    },
    {
        question: "Which ancient mathematician and astronomer of Pataliputra calculated pi and explained solar and lunar eclipses?",
        options: ["Aryabhata", "Brahmagupta", "Varahamihira", "Bhaskara II"],
        answer: 0
    }
];

const quizData = {
    civilization: {
        title: "Ancient India Challenge",
        intro: "Answer questions about India's ancient civilizations.",
        questions: [
            {
                question: "Which civilization is famous for the Great Bath?",
                options: ["Indus Valley Civilization", "Gupta Empire", "Maratha Empire", "Mughal Empire"],
                answer: 0
            },
            {
                question: "Which site is associated with the Indus Valley Civilization?",
                options: ["Mohenjo-daro", "Red Fort", "Raigad", "Hampi"],
                answer: 0
            },
            {
                question: "What was a major feature of Harappan cities?",
                options: ["Planned drainage", "Modern airports", "Iron railways", "Skyscrapers"],
                answer: 0
            }
        ]
    },
    puzzle: {
        title: "Ancient Puzzle",
        intro: "Solve the historical puzzle.",
        questions: [
            {
                question: "Harappan cities were mainly built using what material?",
                options: ["Standardized burnt bricks", "Steel", "Concrete skyscrapers", "Glass"],
                answer: 0
            },
            {
                question: "Which structure is found at Mohenjo-daro?",
                options: ["Great Bath", "India Gate", "Gateway of India", "Red Fort"],
                answer: 0
            }
        ]
    },
    artifact: {
        title: "Artifact Detective",
        intro: "Identify ancient objects and what they reveal.",
        questions: [
            {
                question: "What were Harappan seals mostly made of?",
                options: ["Steatite (Soapstone)", "Plastic", "Cast Iron", "Aluminium"],
                answer: 0
            },
            {
                question: "What was the purpose of ancient seals?",
                options: ["Stamping trade goods and identification", "Playing video games", "Cutting wood", "Cooking food"],
                answer: 0
            }
        ]
    },
    monument: {
        title: "Monument Explorer",
        intro: "Match monuments with their historical eras.",
        questions: [
            {
                question: "Which dynasty built the Brihadisvara Temple at Thanjavur?",
                options: ["Chola Dynasty", "Gupta Empire", "Mughal Empire", "Maratha Empire"],
                answer: 0
            },
            {
                question: "The iconic monolithic Stone Chariot is located at which UNESCO site?",
                options: ["Hampi (Vijayanagara)", "Agra", "Delhi", "Varanasi"],
                answer: 0
            }
        ]
    },
    symbols: {
        title: "Symbols & Emblems",
        intro: "Test your understanding of India's historical iconography.",
        questions: [
            {
                question: "The Lion Capital of Ashoka was originally erected at which site?",
                options: ["Sarnath", "Pataliputra", "Taxila", "Ujjain"],
                answer: 0
            },
            {
                question: "How many Asiatic lions are sculpted on the Ashoka Capital?",
                options: ["Four (standing back-to-back)", "Two", "One", "Eight"],
                answer: 0
            }
        ]
    },
    painting: {
        title: "Traditional Arts & Crafts",
        intro: "Explore India's indigenous painting traditions.",
        questions: [
            {
                question: "Madhubani folk art is indigenous to which cultural region?",
                options: ["Mithila (Bihar)", "Kashmir", "Rajasthan", "Kerala"],
                answer: 0
            },
            {
                question: "Warli tribal painting is traditionally created using paste from which grain?",
                options: ["Rice paste", "Wheat flour", "Crushed coal", "Indigo oil"],
                answer: 0
            }
        ]
    },
    freedom: {
        title: "Modern Republic & Freedom",
        intro: "Discover India's constitutional history.",
        questions: [
            {
                question: "In which year did India achieve independence?",
                options: ["1947", "1950", "1857", "1930"],
                answer: 0
            },
            {
                question: "Who was the Chairman of the Drafting Committee for the Indian Constitution?",
                options: ["Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel"],
                answer: 0
            }
        ]
    }
};

/* Shuffle utility */
function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

/* Fetch dynamic quiz questions from public Trivia APIs with verified local fallback */
async function fetchDynamicQuiz(catKey) {
    const cat = quizCategories[catKey] || quizCategories.civilization;

    // 1. Try The Trivia API with tag=india first
    try {
        const url = `https://the-trivia-api.com/v2/questions?tags=${cat.tag}&limit=5`;
        const res = await fetch(url, { signal: AbortSignal.timeout(3500) });
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length >= 3) {
                return data.map(item => {
                    const allOptions = shuffleArray([item.correctAnswer, ...item.incorrectAnswers]);
                    return {
                        question: item.question.text,
                        options: allOptions,
                        answer: allOptions.indexOf(item.correctAnswer),
                        source: "The Trivia API"
                    };
                });
            }
        }
    } catch (e) {
        console.warn("The Trivia API fetch failed, trying Open Trivia DB:", e);
    }

    // 2. Try Open Trivia Database (History Category 23)
    try {
        const url = `https://opentdb.com/api.php?amount=5&category=23&type=multiple`;
        const res = await fetch(url, { signal: AbortSignal.timeout(3500) });
        if (res.ok) {
            const data = await res.json();
            if (data.results && data.results.length >= 3) {
                return data.results.map(item => {
                    const parser = new DOMParser();
                    const decode = str => parser.parseFromString(str, "text/html").body.textContent;
                    const correct = decode(item.correct_answer);
                    const incorrect = item.incorrect_answers.map(decode);
                    const allOptions = shuffleArray([correct, ...incorrect]);
                    return {
                        question: decode(item.question),
                        options: allOptions,
                        answer: allOptions.indexOf(correct),
                        source: "Open Trivia DB"
                    };
                });
            }
        }
    } catch (e) {
        console.warn("Open Trivia DB fetch failed:", e);
    }

    // 3. Fallback: Curated questions from local bank for this category or fallback pool
    const localCat = quizData[catKey];
    const pool = (localCat && localCat.questions && localCat.questions.length) ? localCat.questions : indianHistoryFallbackBank;
    const shuffledPool = shuffleArray(pool).slice(0, 5);
    return shuffledPool.map(q => {
        const correctOpt = q.options[q.answer];
        const shuffledOpts = shuffleArray(q.options);
        return {
            question: q.question,
            options: shuffledOpts,
            answer: shuffledOpts.indexOf(correctOpt),
            source: "Verified Heritage Bank"
        };
    });
}

let currentGameKey = null;
let currentQuizQuestions = [];
let currentQuestion = 0;
let currentScore = 0;
let quizDifficulty = "medium";
let quizTimer = 30;
let quizTimerInterval = null;
let quizHasShield = false;
const quizTimerDurations = { easy: 45, medium: 30, hard: 15 };
const quizPointsPerQuestion = { easy: 10, medium: 10, hard: 15 };

function setQuizDifficulty(diff) {
    if (!['easy', 'medium', 'hard'].includes(diff)) return;
    quizDifficulty = diff;
    updateQuizDifficultyUI();
    if (currentGameKey) {
        startQuiz(currentGameKey, diff);
    }
}

function updateQuizDifficultyUI() {
    ['easy', 'medium', 'hard'].forEach(d => {
        const btn = $(`#quizDiff_${d}`);
        if (btn) {
            if (d === quizDifficulty) btn.classList.add("active");
            else btn.classList.remove("active");
        }
    });

    const bestEl = $("#gameBestScore");
    if (bestEl && currentGameKey && window.progressManager) {
        const scoreData = window.progressManager.getHighScore(`quiz_${currentGameKey}`, quizDifficulty);
        bestEl.textContent = scoreData.best || 0;
    }
}

async function startQuiz(key, diff = null) {
    const meta = quizCategories[key] || quizData[key] || quizCategories.civilization;
    if (!meta) return;

    if (diff) quizDifficulty = diff;
    currentGameKey = key;
    currentQuestion = 0;
    currentScore = 0;
    quizHasShield = false;

    const gameModal = $("#gameModal");
    if (!gameModal) return;

    gameModal.classList.add("active");
    gameModal.setAttribute("data-game-theme", key);
    $("#gameTitle").textContent = meta.title;
    $("#gameIntro").textContent = meta.intro;
    $("#gameScore").textContent = "0";

    // Bind difficulty selector buttons
    ['easy', 'medium', 'hard'].forEach(d => {
        const btn = $(`#quizDiff_${d}`);
        if (btn && !btn._bound) {
            btn._bound = true;
            btn.addEventListener("click", () => setQuizDifficulty(d));
        }
    });

    // Bind in-quiz power-up buttons
    const hintBtn = $("#quizHintPowerup");
    if (hintBtn && !hintBtn._bound) {
        hintBtn._bound = true;
        hintBtn.addEventListener("click", useQuizPowerupHint);
    }
    const shieldBtn = $("#quizShieldPowerup");
    if (shieldBtn && !shieldBtn._bound) {
        shieldBtn._bound = true;
        shieldBtn.addEventListener("click", useQuizPowerupShield);
    }
    const timeBtn = $("#quizTimePowerup");
    if (timeBtn && !timeBtn._bound) {
        timeBtn._bound = true;
        timeBtn.addEventListener("click", useQuizPowerupTime);
    }
    const skipBtn = $("#quizSkipPowerup");
    if (skipBtn && !skipBtn._bound) {
        skipBtn._bound = true;
        skipBtn.addEventListener("click", useQuizPowerupSkip);
    }

    updateQuizDifficultyUI();

    // Show loading indicator while fetching questions
    $("#gameQuestion").innerHTML = `
        <div style="text-align:center; padding: 22px 0;">
            <i class="fa-solid fa-spinner fa-spin" style="font-size: 1.6rem; color: #fbbf24; margin-bottom: 10px;"></i>
            <p style="font-weight:600; color:var(--text);">Loading live quiz questions from Public Trivia API...</p>
        </div>
    `;
    $("#gameOptions").innerHTML = "";
    $("#nextGameBtn").disabled = true;
    $("#nextGameBtn").style.display = "";

    // Fetch live questions
    currentQuizQuestions = await fetchDynamicQuiz(key);
    showQuestion();
}

function startQuizTimer() {
    if (quizTimerInterval) clearInterval(quizTimerInterval);
    quizTimer = quizTimerDurations[quizDifficulty] || 30;
    const timeEl = $("#gameTimer");
    if (timeEl) timeEl.textContent = quizTimer;

    quizTimerInterval = setInterval(() => {
        quizTimer--;
        if (timeEl) timeEl.textContent = quizTimer;
        if (quizTimer <= 0) {
            clearInterval(quizTimerInterval);
            handleQuizTimeOut();
        }
    }, 1000);
}

function handleQuizTimeOut() {
    if (window.progressManager) window.progressManager.playSound('wrong');
    showToast("⏰ Time's up for this question!");
    const question = currentQuizQuestions[currentQuestion];
    if (!question) return;
    const buttons = $$("#gameOptions .quiz-option");
    buttons.forEach((button) => button.disabled = true);
    if (buttons[question.answer]) {
        buttons[question.answer].classList.add("correct");
    }
    $("#nextGameBtn").disabled = false;
}

function useQuizPowerupHint() {
    if (!window.progressManager?.usePerk('hints')) return;
    const question = currentQuizQuestions[currentQuestion];
    if (!question) return;
    const buttons = Array.from($$("#gameOptions .quiz-option"));
    let removed = 0;
    buttons.forEach((btn, idx) => {
        if (idx !== question.answer && removed < 2 && !btn.disabled) {
            btn.disabled = true;
            btn.style.opacity = "0.35";
            btn.innerHTML += " ❌";
            removed++;
        }
    });
}

function useQuizPowerupShield() {
    if (quizHasShield) {
        showToast("Shield already active for this question!");
        return;
    }
    if (!window.progressManager?.usePerk('lives')) return;
    quizHasShield = true;
    showToast("🛡️ Extra Life Active: Next wrong guess is protected!");
}

function useQuizPowerupTime() {
    if (!window.progressManager?.usePerk('timeBoosts')) return;
    quizTimer += 30;
    const timeEl = $("#gameTimer");
    if (timeEl) timeEl.textContent = quizTimer;
    showToast("⏳ +30 Seconds Added!");
}

function useQuizPowerupSkip() {
    if (!window.progressManager?.usePerk('skips')) return;
    const pts = quizPointsPerQuestion[quizDifficulty] || 10;
    currentScore += pts;
    $("#gameScore").textContent = currentScore;
    if (window.progressManager) window.progressManager.playSound('correct');
    showToast(`⏭️ Question skipped! +${pts} pts`);
    advanceQuizQuestion();
}

function showQuestion() {
    const question = currentQuizQuestions[currentQuestion];
    if (!question) {
        finishQuiz();
        return;
    }

    const qNumEl = $("#gameQuestionNum");
    if (qNumEl) {
        qNumEl.innerHTML = `Question ${currentQuestion + 1} of ${currentQuizQuestions.length} · <span style="opacity:0.85;">${question.source || "Live API"}</span> · <span style="text-transform:uppercase;">${quizDifficulty}</span>`;
    }

    $("#gameQuestion").textContent = question.question;
    $("#gameOptions").innerHTML = "";
    $("#nextGameBtn").disabled = true;
    quizHasShield = false;

    startQuizTimer();

    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "quiz-option";
        button.textContent = option;
        button.addEventListener("click", () => checkAnswer(index, button));
        $("#gameOptions").appendChild(button);
    });
}

function checkAnswer(index, clickedButton) {
    if (quizTimerInterval) clearInterval(quizTimerInterval);
    const question = currentQuizQuestions[currentQuestion];
    if (!question) return;
    const buttons = $$("#gameOptions .quiz-option");
    const pts = quizPointsPerQuestion[quizDifficulty] || 10;

    if (index === question.answer) {
        buttons.forEach((button) => button.disabled = true);
        clickedButton.classList.add("correct");
        currentScore += pts;
        $("#gameScore").textContent = currentScore;
        if (window.progressManager) window.progressManager.playSound('correct');
        showToast(`Correct! +${pts} points`);
        $("#nextGameBtn").disabled = false;
    } else {
        if (quizHasShield) {
            quizHasShield = false;
            clickedButton.disabled = true;
            clickedButton.classList.add("wrong");
            if (window.progressManager) window.progressManager.playSound('powerup');
            showToast("🛡️ Extra Life Protected! Pick another option.");
            return;
        }

        buttons.forEach((button) => button.disabled = true);
        clickedButton.classList.add("wrong");
        if (buttons[question.answer]) {
            buttons[question.answer].classList.add("correct");
        }

        if (quizDifficulty === "hard") {
            currentScore = Math.max(0, currentScore - 5);
            $("#gameScore").textContent = currentScore;
        }

        if (window.progressManager) window.progressManager.playSound('wrong');
        showToast(quizDifficulty === "hard" ? "Wrong! -5 points (Hard mode)" : "Not quite. Review the highlighted answer!");
        $("#nextGameBtn").disabled = false;
    }
}

function advanceQuizQuestion() {
    if (quizTimerInterval) clearInterval(quizTimerInterval);
    currentQuestion++;
    if (currentQuestion >= currentQuizQuestions.length) {
        finishQuiz();
    } else {
        showQuestion();
    }
}

$("#nextGameBtn")?.addEventListener("click", () => {
    advanceQuizQuestion();
});

function finishQuiz() {
    if (quizTimerInterval) clearInterval(quizTimerInterval);
    const meta = quizCategories[currentGameKey] || quizData[currentGameKey] || { title: "Heritage Challenge" };
    const totalQuestions = currentQuizQuestions.length || 5;
    const ptsPerQ = quizPointsPerQuestion[quizDifficulty] || 10;
    const maxScore = totalQuestions * ptsPerQ;
    const ratio = maxScore > 0 ? currentScore / maxScore : 1;
    const stars = ratio >= 0.8 ? "⭐⭐⭐" : (ratio >= 0.5 ? "⭐⭐" : "⭐");

    const coinsReward = quizDifficulty === "hard" ? 40 : (quizDifficulty === "easy" ? 15 : 25) + (ratio === 1 ? 15 : 0);
    const xpReward = quizDifficulty === "hard" ? 80 : (quizDifficulty === "easy" ? 30 : 50);

    let scoreStats = { isNewBest: false, bestScore: currentScore };
    if (window.progressManager) {
        scoreStats = window.progressManager.recordGameScore(`quiz_${currentGameKey}`, quizDifficulty, currentScore, currentScore > 0);
        window.progressManager.addXP(currentScore + xpReward, `quiz_${currentGameKey}`);
        window.progressManager.addCoins(coinsReward, `Quiz: ${meta.title} (${quizDifficulty.toUpperCase()})`);
        window.progressManager.playSound('victory');
    }

    $("#gameQuestion").innerHTML = `
        <div class="completion-celebration">
            <div class="completion-stars">${stars}</div>
            <div class="completion-score-line">
                Final Score: <strong>${currentScore} / ${maxScore} pts</strong>
                ${scoreStats.isNewBest ? '<span class="new-best-pill">🏆 New Best!</span>' : `<small style="color:var(--muted); margin-left:8px;">(Best: ${scoreStats.bestScore})</small>`}
            </div>
            <div class="completion-rewards-pills">
                <span class="reward-pill xp"><i class="fa-solid fa-bolt"></i> +${currentScore + xpReward} XP</span>
                <span class="reward-pill coins"><i class="fa-solid fa-coins"></i> +${coinsReward} Coins</span>
            </div>
        </div>
    `;

    $("#gameOptions").innerHTML = `
        <div style="display:flex; gap:8px; width:100%; margin-top:12px;">
            <button class="primary-btn" style="flex:1;" id="quizPlayAgainBtn">
                <i class="fa-solid fa-rotate-left"></i> Play New Round
            </button>
            ${quizDifficulty !== 'hard' ? `
            <button class="primary-btn" style="flex:1; background: linear-gradient(135deg, #f97316, #ef4444);" id="quizTryHarderBtn">
                <i class="fa-solid fa-fire"></i> Try ${quizDifficulty === 'easy' ? 'Medium' : 'Hard'} (More Rewards)
            </button>
            ` : ''}
        </div>
    `;

    const restartBtn = $("#quizPlayAgainBtn");
    if (restartBtn) {
        restartBtn.onclick = () => {
            startQuiz(currentGameKey, quizDifficulty);
        };
    }

    const tryHarderBtn = $("#quizTryHarderBtn");
    if (tryHarderBtn) {
        tryHarderBtn.onclick = () => {
            setQuizDifficulty(quizDifficulty === 'easy' ? 'medium' : 'hard');
        };
    }

    $("#nextGameBtn").style.display = "none";
}

window.startQuiz = startQuiz;
window.fetchDynamicQuiz = fetchDynamicQuiz;


/* =========================================================
   12. MEMORY GAME (GAMIFIED)
========================================================= */

const allMemorySymbols = ["🏺", "🦁", "🛕", "🏰", "⚔️", "🇮🇳", "🐘", "🪷"];
let memoryDifficulty = "medium";
let memoryCards = [];
let memoryFirst = null;
let memorySecond = null;
let memoryLocked = false;
let memoryMoves = 0;
let memoryMatches = 0;
let memoryTotalPairs = 6;

function setMemoryDifficulty(diff) {
    if (!['easy', 'medium', 'hard'].includes(diff)) return;
    memoryDifficulty = diff;
    updateMemoryDifficultyUI();
    createMemoryGame();
}

function updateMemoryDifficultyUI() {
    ['easy', 'medium', 'hard'].forEach(d => {
        const btn = $(`#memoryDiff_${d}`);
        if (btn) {
            if (d === memoryDifficulty) btn.classList.add("active");
            else btn.classList.remove("active");
        }
    });

    const bestEl = $("#memoryBestScore");
    if (bestEl && window.progressManager) {
        const scoreData = window.progressManager.getHighScore('memory_challenge', memoryDifficulty);
        bestEl.textContent = scoreData.best ? `${scoreData.best} pts` : '--';
    }
}

function startMemoryGame() {
    $("#memoryModal")?.classList.add("active");

    ['easy', 'medium', 'hard'].forEach(d => {
        const btn = $(`#memoryDiff_${d}`);
        if (btn && !btn._bound) {
            btn._bound = true;
            btn.addEventListener("click", () => setMemoryDifficulty(d));
        }
    });

    const peekBtn = $("#memoryPeekPowerup");
    if (peekBtn && !peekBtn._bound) {
        peekBtn._bound = true;
        peekBtn.addEventListener("click", useMemoryPeekPowerup);
    }

    updateMemoryDifficultyUI();
    createMemoryGame();
}

function useMemoryPeekPowerup() {
    if (!window.progressManager?.usePerk('hints')) return;
    const cards = $$("#memoryGrid .memory-card:not(.matched)");
    cards.forEach(c => c.classList.add("flipped"));
    setTimeout(() => {
        cards.forEach(c => {
            if (c !== memoryFirst && c !== memorySecond) {
                c.classList.remove("flipped");
            }
        });
    }, 1400);
}

function createMemoryGame() {
    memoryFirst = null;
    memorySecond = null;
    memoryLocked = false;
    memoryMoves = 0;
    memoryMatches = 0;

    memoryTotalPairs = memoryDifficulty === "easy" ? 4 : (memoryDifficulty === "hard" ? 8 : 6);
    const activeSymbols = allMemorySymbols.slice(0, memoryTotalPairs);

    const movesEl = $("#memoryMoves");
    if (movesEl) movesEl.textContent = "0";

    const targetPairsEl = $("#memoryTargetPairs");
    if (targetPairsEl) targetPairsEl.textContent = `Pairs: 0 / ${memoryTotalPairs}`;

    memoryCards = [...activeSymbols, ...activeSymbols].sort(() => Math.random() - 0.5);
    const grid = $("#memoryGrid");
    if (!grid) return;
    grid.innerHTML = "";

    grid.style.gridTemplateColumns = memoryDifficulty === "hard" ? "repeat(4, 1fr)" : "repeat(4, 1fr)";

    memoryCards.forEach((symbol, index) => {
        const card = document.createElement("button");
        card.className = "memory-card";
        card.dataset.index = index;
        card.dataset.symbol = symbol;
        card.textContent = symbol;
        card.addEventListener("click", () => flipMemoryCard(card));
        grid.appendChild(card);
    });
}

function flipMemoryCard(card) {
    if (memoryLocked || card.classList.contains("flipped") || card.classList.contains("matched")) return;

    card.classList.add("flipped");
    if (window.progressManager) window.progressManager.playSound('click');

    if (!memoryFirst) {
        memoryFirst = card;
        return;
    }

    memorySecond = card;
    memoryMoves++;
    const movesEl = $("#memoryMoves");
    if (movesEl) movesEl.textContent = memoryMoves;

    if (memoryFirst.dataset.symbol === memorySecond.dataset.symbol) {
        memoryFirst.classList.add("matched");
        memorySecond.classList.add("matched");
        memoryFirst = null;
        memorySecond = null;
        memoryMatches++;

        if (window.progressManager) window.progressManager.playSound('correct');
        const targetPairsEl = $("#memoryTargetPairs");
        if (targetPairsEl) targetPairsEl.textContent = `Pairs: ${memoryMatches} / ${memoryTotalPairs}`;

        if (memoryMatches === memoryTotalPairs) {
            finishMemoryGame();
        }
    } else {
        memoryLocked = true;
        setTimeout(() => {
            memoryFirst.classList.remove("flipped");
            memorySecond.classList.remove("flipped");
            memoryFirst = null;
            memorySecond = null;
            memoryLocked = false;
        }, 750);
    }
}

function finishMemoryGame() {
    const perfectMoves = memoryTotalPairs;
    const score = Math.max(10, Math.round(100 - (memoryMoves - perfectMoves) * 5));
    const coinsReward = memoryDifficulty === "hard" ? 40 : (memoryDifficulty === "easy" ? 15 : 25);
    const xpReward = memoryDifficulty === "hard" ? 80 : (memoryDifficulty === "easy" ? 30 : 50);

    const stars = memoryMoves <= memoryTotalPairs * 1.5 ? "⭐⭐⭐" : (memoryMoves <= memoryTotalPairs * 2.2 ? "⭐⭐" : "⭐");

    let scoreStats = { isNewBest: false, bestScore: score };
    if (window.progressManager) {
        scoreStats = window.progressManager.recordGameScore('memory_challenge', memoryDifficulty, score, true);
        window.progressManager.addXP(xpReward + score, 'memory_challenge');
        window.progressManager.addCoins(coinsReward, `Heritage Memory (${memoryDifficulty.toUpperCase()})`);
        window.progressManager.playSound('victory');
    }

    const grid = $("#memoryGrid");
    if (grid) {
        grid.innerHTML = `
            <div class="completion-celebration" style="grid-column: 1 / -1; padding: 25px 15px;">
                <div class="completion-stars">${stars}</div>
                <h3 style="margin-top: 8px;">Memory Mastered in ${memoryMoves} Moves!</h3>
                <div class="completion-score-line" style="margin-top: 6px;">
                    Score: <strong>${score} pts</strong>
                    ${scoreStats.isNewBest ? '<span class="new-best-pill">🏆 New Best!</span>' : ''}
                </div>
                <div class="completion-rewards-pills" style="margin-top: 10px;">
                    <span class="reward-pill xp"><i class="fa-solid fa-bolt"></i> +${xpReward + score} XP</span>
                    <span class="reward-pill coins"><i class="fa-solid fa-coins"></i> +${coinsReward} Coins</span>
                </div>
                <div style="display: flex; gap: 8px; margin-top: 18px; width: 100%;">
                    <button class="primary-btn small-btn" style="flex: 1;" onclick="createMemoryGame()">
                        <i class="fa-solid fa-rotate"></i> Play Again
                    </button>
                    ${memoryDifficulty !== 'hard' ? `
                    <button class="primary-btn small-btn" style="flex: 1; background: linear-gradient(135deg, #f97316, #ef4444);" onclick="setMemoryDifficulty('${memoryDifficulty === 'easy' ? 'medium' : 'hard'}')">
                        <i class="fa-solid fa-fire"></i> Try ${memoryDifficulty === 'easy' ? 'Medium' : 'Hard'}
                    </button>
                    ` : ''}
                </div>
            </div>
        `;
    }
}

$("#restartMemory")?.addEventListener("click", createMemoryGame);


/* =========================================================
   13. ROYAL DRESS GAME (GAMIFIED)
========================================================= */

let royalChoices = [];
let royalDifficulty = "medium";
const royalTargets = {
    easy: { prompt: "Select any 2 or more traditional royal items.", requiredPairs: 2 },
    medium: { prompt: "Historic Match Challenge: Pair Pagdi with Angarkha OR Crown with Royal Robe!", requiredPairs: 2 },
    hard: { prompt: "Imperial Sovereign Challenge: Craft authentic full regalia (Pagdi or Crown + Angarkha or Jama + Royal Robe)!", requiredPairs: 3 }
};

function setRoyalDifficulty(diff) {
    if (!['easy', 'medium', 'hard'].includes(diff)) return;
    royalDifficulty = diff;
    updateRoyalDifficultyUI();
    resetRoyalGame();
}

function updateRoyalDifficultyUI() {
    ['easy', 'medium', 'hard'].forEach(d => {
        const btn = $(`#royalDiff_${d}`);
        if (btn) {
            if (d === royalDifficulty) btn.classList.add("active");
            else btn.classList.remove("active");
        }
    });

    const targetEl = $("#royalPromptTarget");
    if (targetEl && royalTargets[royalDifficulty]) {
        targetEl.textContent = royalTargets[royalDifficulty].prompt;
    }

    const bestEl = $("#royalBestScore");
    if (bestEl && window.progressManager) {
        const scoreData = window.progressManager.getHighScore('royal_dress', royalDifficulty);
        bestEl.textContent = scoreData.best ? `${scoreData.best} pts` : '--';
    }
}

function resetRoyalGame() {
    royalChoices = [];
    $$(".royal-select button").forEach(b => b.classList.remove("selected"));
    const result = $("#royalResult");
    if (result) result.textContent = royalTargets[royalDifficulty]?.prompt || "Choose royal attire pieces.";
}

$$(".royal-select button").forEach((button) => {
    button.addEventListener("click", () => {
        const choice = button.dataset.choice;
        if (royalChoices.includes(choice)) {
            royalChoices = royalChoices.filter(item => item !== choice);
            button.classList.remove("selected");
        } else {
            royalChoices.push(choice);
            button.classList.add("selected");
            if (window.progressManager) window.progressManager.playSound('click');
        }
        updateRoyalResult();
    });
});

function updateRoyalResult() {
    const result = $("#royalResult");
    if (!result) return;

    if (royalChoices.length === 0) {
        result.textContent = royalTargets[royalDifficulty]?.prompt || "Choose royal attire pieces.";
        return;
    }

    // Evaluate authenticity based on difficulty
    let isSuccess = false;
    let score = 50;

    if (royalDifficulty === "easy") {
        isSuccess = royalChoices.length >= 2;
        score = 60 + royalChoices.length * 10;
    } else if (royalDifficulty === "medium") {
        const hasHead = royalChoices.includes("pagdi") || royalChoices.includes("crown") || royalChoices.includes("turban");
        const hasBody = royalChoices.includes("angarkha") || royalChoices.includes("jama") || royalChoices.includes("royalrobe");
        isSuccess = hasHead && hasBody;
        score = isSuccess ? 85 : 40;
    } else if (royalDifficulty === "hard") {
        const hasHead = royalChoices.includes("pagdi") || royalChoices.includes("crown");
        const hasBody = royalChoices.includes("angarkha") || royalChoices.includes("jama");
        const hasRobe = royalChoices.includes("royalrobe");
        isSuccess = hasHead && hasBody && hasRobe;
        score = isSuccess ? 100 : (hasHead && hasBody ? 70 : 30);
    }

    if (!isSuccess) {
        result.innerHTML = `
            <div>Selected: <strong>${royalChoices.join(", ")}</strong>. Keep matching to satisfy the ${royalDifficulty.toUpperCase()} challenge!</div>
        `;
        return;
    }

    const coinsReward = royalDifficulty === "hard" ? 40 : (royalDifficulty === "easy" ? 15 : 25);
    const xpReward = royalDifficulty === "hard" ? 80 : (royalDifficulty === "easy" ? 30 : 50);

    let scoreStats = { isNewBest: false, bestScore: score };
    if (window.progressManager) {
        scoreStats = window.progressManager.recordGameScore('royal_dress', royalDifficulty, score, true);
        window.progressManager.addXP(xpReward, 'royal_dress');
        window.progressManager.addCoins(coinsReward, `Royal Dress (${royalDifficulty.toUpperCase()})`);
        window.progressManager.playSound('victory');
    }

    result.innerHTML = `
        <div class="completion-celebration" style="padding: 12px;">
            <div style="font-size: 1.5rem;">👑 ⭐⭐⭐</div>
            <strong style="color: #66bb6a; font-size: 1.05rem;">Magnificent Royal Ensemble!</strong>
            <p style="margin: 4px 0; font-size: 0.88rem;">Score: <strong>${score} pts</strong> ${scoreStats.isNewBest ? '<span class="new-best-pill">🏆 New Best!</span>' : ''}</p>
            <div class="completion-rewards-pills" style="margin: 6px auto; justify-content: center;">
                <span class="reward-pill xp"><i class="fa-solid fa-bolt"></i> +${xpReward} XP</span>
                <span class="reward-pill coins"><i class="fa-solid fa-coins"></i> +${coinsReward} Coins</span>
            </div>
        </div>
    `;
}


/* =========================================================
   14. PLAY BUTTONS & 3D LAUNCHERS
========================================================= */

$$(".play-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const game = button.dataset.game;
        if (game === "memory") {
            startMemoryGame();
        } else if (game === "royal") {
            $("#royalModal")?.classList.add("active");
        } else {
            startQuiz(game);
        }
    });
});

$$(".play-3d-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const mode = button.dataset["3d"] || "city";
        open3DGame(mode);
    });
});

$("#open3DGame")?.addEventListener("click", () => open3DGame("city"));

function openChroniclesGame() {
    if (window.chroniclesHub) {
        window.chroniclesHub.openMainMenu();
    } else if (window.chroniclesOfBharat) {
        window.chroniclesOfBharat.start();
    } else {
        showToast("Loading Chronicles of Bharat 3D...");
    }
}
window.openChroniclesGame = openChroniclesGame;

// Note: #openChroniclesNavBtn is managed by window.chroniclesHub for dropdown
$("#heroChroniclesBtn")?.addEventListener("click", openChroniclesGame);
$("#openChroniclesWorldBtn")?.addEventListener("click", openChroniclesGame);
$("#gridChroniclesBtn")?.addEventListener("click", openChroniclesGame);

function open3DGame(mode = "city") {
    if (window.heritageGamesEngine) {
        window.heritageGamesEngine.start3DGame(mode);
    }
}
window.open3DGame = open3DGame;

/* 3D Toy Runner: Bharat Time Odyssey */
function openBharatRunnerGame() {
    if (window.chroniclesHub) {
        window.chroniclesHub.toggleNavbarDropdown(false);
    }
    if (window.bharatRunnerGame) {
        window.bharatRunnerGame.start();
    } else {
        if (typeof showToast === "function") {
            showToast("Starting Bharat Time Odyssey 3D Runner...");
        }
    }
}
window.openBharatRunnerGame = openBharatRunnerGame;

$("#navOpenRunnerToyBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    openBharatRunnerGame();
});
$("#chroniclesDropToyBannerBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    openBharatRunnerGame();
});
$("#openRunnerSectionBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    openBharatRunnerGame();
});
$("#toyShowcasePlayBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    openBharatRunnerGame();
});


/* =========================================================
   15. DYNAMIC HERITAGE FACTS (POWERED BY WIKIPEDIA REST APIS)
========================================================= */

const heritageFactTopics = [
    { slug: "Indus_Valley_Civilisation", title: "Indus Valley Civilization" },
    { slug: "Ashoka", title: "Emperor Ashoka" },
    { slug: "Hampi", title: "Hampi Monuments" },
    { slug: "Brihadisvara_Temple", title: "Brihadisvara Temple" },
    { slug: "Ajanta_Caves", title: "Ajanta Caves" },
    { slug: "Ellora_Caves", title: "Ellora Caves" },
    { slug: "Konark_Sun_Temple", title: "Konark Sun Temple" },
    { slug: "Taj_Mahal", title: "The Taj Mahal" },
    { slug: "Chhatrapati_Shivaji_Maharaj", title: "Chhatrapati Shivaji Maharaj" },
    { slug: "Nalanda_mahavihara", title: "Ancient Nalanda University" },
    { slug: "Sanchi", title: "Great Stupa at Sanchi" },
    { slug: "Red_Fort", title: "Red Fort of Delhi" },
    { slug: "Qutb_Minar", title: "Qutb Minar" },
    { slug: "Meenakshi_Temple", title: "Madurai Meenakshi Temple" },
    { slug: "Khajuraho_Group_of_Monuments", title: "Khajuraho Monuments" },
    { slug: "Aryabhata", title: "Aryabhata (Astronomer & Mathematician)" },
    { slug: "Varanasi", title: "Varanasi (Kashi)" },
    { slug: "Charminar", title: "Charminar of Hyderabad" },
    { slug: "Golconda_Fort", title: "Golconda Fort" },
    { slug: "Madhubani_art", title: "Madhubani Art" },
    { slug: "Warli_painting", title: "Warli Art" },
    { slug: "History_of_the_Republic_of_India", title: "Constitution & Republic of India" }
];

let lastFactTopicIndex = -1;

async function fetchDynamicFact(awardXP = false) {
    const factTextEl = $("#factText");
    const factTopicEl = $("#factTopic");
    const factLinkEl = $("#factLink");
    const newFactBtn = $("#newFact");

    if (newFactBtn) {
        newFactBtn.disabled = true;
        const icon = newFactBtn.querySelector("i");
        if (icon) icon.className = "fa-solid fa-spinner fa-spin";
    }

    if (factTextEl) factTextEl.style.opacity = "0.25";

    // Pick a random topic different from the last one
    let nextIdx = Math.floor(Math.random() * heritageFactTopics.length);
    if (nextIdx === lastFactTopicIndex) {
        nextIdx = (nextIdx + 1) % heritageFactTopics.length;
    }
    lastFactTopicIndex = nextIdx;
    const selected = heritageFactTopics[nextIdx];

    try {
        const data = await fetchWikipediaSummary(selected.slug);
        if (data && data.extract) {
            if (factTopicEl) factTopicEl.textContent = `WIKIPEDIA FACT · ${data.title ? data.title.toUpperCase() : selected.title.toUpperCase()}`;
            if (factTextEl) factTextEl.textContent = data.extract;
            if (factLinkEl) {
                factLinkEl.href = `https://en.wikipedia.org/wiki/${encodeURIComponent(selected.slug)}`;
                factLinkEl.style.display = "inline-flex";
            }
        } else {
            throw new Error("Empty extract");
        }
    } catch (e) {
        if (factTopicEl) factTopicEl.textContent = "HERITAGE FACT";
        if (factTextEl) factTextEl.textContent = "Mohenjo-daro and Harappa featured standardized baked bricks (1:2:4 ratio) and world-renowned underground municipal drainage systems over 4,500 years ago.";
        if (factLinkEl) {
            factLinkEl.href = "https://en.wikipedia.org/wiki/Indus_Valley_Civilisation";
            factLinkEl.style.display = "inline-flex";
        }
    } finally {
        if (factTextEl) factTextEl.style.opacity = "1";
        if (newFactBtn) {
            newFactBtn.disabled = false;
            const icon = newFactBtn.querySelector("i");
            if (icon) icon.className = "fa-solid fa-wand-magic-sparkles";
        }
    }

    if (awardXP && window.progressManager) {
        window.progressManager.addXP(2, "fact_discovery");
        window.progressManager.playSound("click");
    }
}

$("#newFact")?.addEventListener("click", () => fetchDynamicFact(true));
window.fetchDynamicFact = fetchDynamicFact;

// Initialize live dynamic fact on page load
fetchDynamicFact(false);


/* =========================================================
   16. HERITAGEBOT CHAT GUIDE
========================================================= */

const chatbot = $("#chatbot");
$("#chatOpenNav")?.addEventListener("click", () => chatbot?.classList.add("active"));
$("#floatingChat")?.addEventListener("click", () => chatbot?.classList.toggle("active"));
$("#closeChat")?.addEventListener("click", () => chatbot?.classList.remove("active"));

const botKnowledgeBase = [
    {
        keywords: ["indus", "harappa", "mohenjo", "lothal"],
        title: "Indus Valley Civilization",
        text: "The Indus Valley Civilization (c. 2600–1900 BCE) was an advanced urban culture renowned for planned grid layout cities, uniform baked bricks (1:2:4 ratio), and subterranean covered drainage systems.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Mohenjo-daro_ruins.jpg/800px-Mohenjo-daro_ruins.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/Indus_Valley_Civilisation",
        modalKey: "indus"
    },
    {
        keywords: ["bath", "great bath"],
        title: "The Great Bath of Mohenjo-daro",
        text: "One of the earliest public water reservoirs in antiquity, engineered with watertight baked bricks and bitumen gypsum lining for community and ceremonial ablution.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Mohenjo-daro-2010.jpg/800px-Mohenjo-daro-2010.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/The_Great_Bath,_Mohenjo-daro",
        modalKey: "bath"
    },
    {
        keywords: ["ashoka", "maurya", "sarnath", "lion capital"],
        title: "Maurya Empire & Emperor Ashoka",
        text: "Under Ashoka the Great (c. 268–232 BCE), the Maurya Empire championed peace (Dhammavijaya). The polished sandstone Sarnath Lion Capital was adopted as India's official State Emblem in 1950.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Sarnath_Lion_Capital_of_Ashoka.jpg/800px-Sarnath_Lion_Capital_of_Ashoka.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/Lion_Capital_of_Ashoka",
        modalKey: "maurya"
    },
    {
        keywords: ["gupta", "aryabhata", "zero", "golden age", "iron pillar"],
        title: "Gupta Classical Era & Golden Age",
        text: "A celebrated age of mathematics and science: Aryabhata calculated Pi to 3.1416 and planetary rotations, zero was formalized, and the corrosion-resistant Delhi Iron Pillar was forged.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Nalanda_ruins.jpg/800px-Nalanda_ruins.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/Gupta_Empire",
        modalKey: "gupta"
    },
    {
        keywords: ["chola", "brihadisvara", "thanjavur", "nataraja"],
        title: "Imperial Chola Dynasty",
        text: "Renowned for maritime dominance, democratic village election councils (Uttaramerur), and colossal granite temples like Brihadisvara at Thanjavur crowned with an 80-tonne monolithic cupola.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Thanjavur_Brihadisvara_temple_Vimana.jpg/800px-Thanjavur_Brihadisvara_temple_Vimana.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/Chola_dynasty",
        modalKey: "chola"
    },
    {
        keywords: ["mughal", "taj", "taj mahal", "agra fort", "akbar"],
        title: "Mughal Architecture & Art",
        text: "Celebrated for monumental red sandstone forts and white marble masterpieces like the Taj Mahal, showcasing Persian Charbagh geometric gardens and intricate semi-precious stone Pietra Dura.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Taj_Mahal_in_India_-_at_sunset_crop.jpg/800px-Taj_Mahal_in_India_-_at_sunset_crop.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/Mughal_architecture",
        modalKey: "mughal"
    },
    {
        keywords: ["maratha", "shivaji", "raigad", "fort", "forts"],
        title: "Maratha Fort Architecture",
        text: "Chhatrapati Shivaji Maharaj developed a network of over 300 hill and coastal citadels like Raigad and Sindhudurg, pioneering guerrilla tactics (Ganimi Kava) and indigenous maritime navies.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Raigad_fort_aerial_view.jpg/800px-Raigad_fort_aerial_view.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/Maratha_Empire",
        modalKey: "maratha"
    },
    {
        keywords: ["hampi", "vijayanagara", "vittala", "stone chariot"],
        title: "Vijayanagara Empire & Hampi",
        text: "One of medieval Asia's wealthiest imperial capitals, famed for open-air gem bazaars, musical stone pillars at Vittala Temple, and the iconic sculpted monolithic Stone Chariot.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Stone_chariot_at_Vittala_temple%2C_Hampi.jpg/800px-Stone_chariot_at_Vittala_temple%2C_Hampi.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/Vijayanagara_Empire",
        modalKey: "vijayanagara"
    },
    {
        keywords: ["qutub", "sultanate", "delhi sultanate"],
        title: "Delhi Sultanate & Qutub Minar",
        text: "The 72.5-meter Qutub Minar stands as a hallmark of early Indo-Islamic engineering, constructed with fluted red and buff sandstone bands, stalactite corbels, and calligraphic verses.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Qutub_Minar_in_Delhi_03-2016_img3.jpg/800px-Qutub_Minar_in_Delhi_03-2016_img3.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/Qutb_Minar",
        modalKey: "sultanate"
    },
    {
        keywords: ["nalanda", "university", "takshashila"],
        title: "Nalanda Ancient University",
        text: "One of humankind's earliest international residential universities, hosting over 10,000 students and scholars from Tibet, China, Korea, and Central Asia with a legendary multi-story library.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Nalanda_ruins.jpg/800px-Nalanda_ruins.jpg",
        wikiUrl: "https://en.wikipedia.org/wiki/Nalanda_mahavihara",
        modalKey: "science"
    }
];

function getBotResponseData(message) {
    const text = message.toLowerCase();

    for (const item of botKnowledgeBase) {
        if (item.keywords.some(k => text.includes(k))) {
            return {
                isCard: true,
                html: `
                    <div class="bot-card">
                        <div style="font-weight:700; color:var(--gold); display:flex; align-items:center; gap:6px;">
                            <i class="fa-solid fa-landmark"></i> ${item.title}
                        </div>
                        <img src="${item.image}" alt="${item.title}" class="bot-card-thumb" loading="lazy" />
                        <p style="margin:0; font-size:0.82rem; line-height:1.45;">${item.text}</p>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px; flex-wrap:wrap; gap:6px;">
                            <a href="${item.wikiUrl}" target="_blank" rel="noopener noreferrer" class="bot-link">
                                Explore on Wikipedia <i class="fa-solid fa-arrow-up-right-from-square"></i>
                            </a>
                            ${item.modalKey ? `<button type="button" onclick="window.openInfo('${item.modalKey}')" style="background:transparent; border:none; color:var(--orange); font-size:0.78rem; font-weight:700; cursor:pointer; padding:2px 6px;">View Modal <i class="fa-solid fa-chevron-right"></i></button>` : ''}
                        </div>
                    </div>
                `
            };
        }
    }

    if (window.HeritageData?.timeline) {
        const eraMatch = window.HeritageData.timeline.find(e => 
            text.includes(e.title.toLowerCase()) || 
            (e.keyFigures && e.keyFigures.some(f => text.includes(f.toLowerCase()))) ||
            (e.keyMonuments && e.keyMonuments.some(m => text.includes(m.toLowerCase())))
        );
        if (eraMatch) {
            return {
                isCard: false,
                text: `🏛️ ${eraMatch.title} (${eraMatch.dates}): ${eraMatch.description} Key monuments include: ${eraMatch.keyMonuments.join(', ')}.`
            };
        }
    }

    return {
        isCard: false,
        text: "I can help you explore the Indus Valley Civilization, Ashoka & Mauryas, Gupta Classical Era, Cholas, Mughals, Marathas, ancient Nalanda University, 3D monuments, and cultural arts. Try asking about any era or monument!"
    };
}

function showBotTyping() {
    hideBotTyping();
    const typing = document.createElement("div");
    typing.className = "bot-message bot-typing";
    typing.id = "botTypingIndicator";
    typing.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> <span>HeritageBot is searching Wikipedia...</span>';
    const container = $("#chatMessages");
    if (container) {
        container.appendChild(typing);
        container.scrollTop = container.scrollHeight;
    }
}

function hideBotTyping() {
    const typing = document.getElementById("botTypingIndicator");
    if (typing) typing.remove();
}

function addChatMessage(content, type, isHtml = false) {
    const msg = document.createElement("div");
    msg.className = type === "user" ? "user-message" : "bot-message";
    if (isHtml) {
        msg.innerHTML = content;
    } else {
        msg.textContent = content;
    }
    const container = $("#chatMessages");
    if (!container) return;
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
}

/* Query Wikipedia API to fetch rich answers dynamically with intelligent fallback */
async function queryHeritageAPI(userInput) {
    const cleanQuery = userInput.trim();

    try {
        // Step 1: Search Wikipedia for relevant articles
        const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanQuery + " India history")}&utf8=&format=json&origin=*`;
        const searchRes = await fetch(searchUrl, { signal: AbortSignal.timeout(5000) });

        if (!searchRes.ok) throw new Error("Search failed");
        const searchData = await searchRes.json();

        const searchHits = searchData?.query?.search || [];
        if (searchHits.length === 0) {
            const localFallback = getBotResponseData(cleanQuery);
            if (localFallback && localFallback.isCard) {
                return {
                    title: "Curated Knowledge",
                    html: localFallback.html,
                    isCustomHtml: true
                };
            }
            return {
                title: "HeritageBot",
                text: localFallback?.text || "I couldn't find a direct historical record matching your question. Try asking about the Indus Valley Civilization, Emperor Ashoka, Chola Temples, Mughals, Maratha Forts, Ajanta Caves, or traditional Indian arts!",
                url: null,
                image: null,
                modalKey: null
            };
        }

        // Pick best matching title
        const topTitle = searchHits[0].title;

        // Step 2: Fetch article summary from Wikipedia REST API
        const summaryData = await fetchWikipediaSummary(topTitle.replace(/ /g, "_"));

        // Match local modal key if available
        const lowerTitle = topTitle.toLowerCase();
        let matchedModalKey = null;
        for (const [k, v] of Object.entries(heritageTopics)) {
            if (lowerTitle.includes(k) || v.slug.toLowerCase().includes(lowerTitle)) {
                matchedModalKey = k;
                break;
            }
        }

        if (!summaryData || !summaryData.extract) {
            return {
                title: topTitle,
                text: searchHits[0].snippet.replace(/<[^>]+>/g, ""),
                url: `https://en.wikipedia.org/wiki/${encodeURIComponent(topTitle)}`,
                image: null,
                modalKey: matchedModalKey
            };
        }

        return {
            title: summaryData.title,
            text: summaryData.extract,
            url: `https://en.wikipedia.org/wiki/${encodeURIComponent(summaryData.title.replace(/ /g, "_"))}`,
            image: summaryData.thumbnail ? summaryData.thumbnail.source : null,
            modalKey: matchedModalKey
        };
    } catch (err) {
        console.warn("Wikipedia chatbot query error:", err);
        const fallback = getBotResponseData(cleanQuery);
        if (fallback && fallback.isCard) {
            return { title: "Heritage Assistant", html: fallback.html, isCustomHtml: true };
        }
        return {
            title: "Heritage Assistant",
            text: fallback?.text || "India possesses one of the world's most ancient living civilizations, spanning the Indus Valley, Maurya, Gupta, Chola, and Mughal periods, with timeless monuments and vibrant cultural arts.",
            url: "https://en.wikipedia.org/wiki/Culture_of_India",
            image: null,
            modalKey: "indus"
        };
    }
}

async function sendMessage() {
    const input = $("#chatInput");
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    addChatMessage(text, "user", false);
    input.value = "";
    showBotTyping();

    // Fetch dynamic response from Wikipedia Search & REST API
    const result = await queryHeritageAPI(text);
    hideBotTyping();

    if (result.isCustomHtml) {
        addChatMessage(result.html, "bot", true);
    } else {
        // Render rich response card
        let botHTML = `<div class="bot-card">`;
        botHTML += `<div style="font-weight:700; color:var(--gold); display:flex; align-items:center; gap:6px;">
                        <i class="fa-brands fa-wikipedia-w"></i> ${result.title}
                    </div>`;
        if (result.image) {
            botHTML += `<img class="bot-card-thumb" src="${result.image}" alt="${result.title}" loading="lazy" />`;
        }
        botHTML += `<p style="margin:4px 0; font-size:0.83rem; line-height:1.45;">${result.text}</p>`;
        botHTML += `<div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px; flex-wrap:wrap; gap:6px;">`;
        if (result.url) {
            botHTML += `<a class="bot-link" href="${result.url}" target="_blank" rel="noopener noreferrer">Read on Wikipedia <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`;
        }
        if (result.modalKey) {
            botHTML += `<button type="button" onclick="window.openInfo('${result.modalKey}')" style="background:transparent; border:none; color:var(--orange); font-size:0.78rem; font-weight:700; cursor:pointer; padding:2px 6px;">View 3D / Modal <i class="fa-solid fa-chevron-right"></i></button>`;
        }
        botHTML += `</div></div>`;

        addChatMessage(botHTML, "bot", true);
    }

    if (window.progressManager) {
        window.progressManager.addXP(1, "bot_query");
    }
}

window.queryHeritageAPI = queryHeritageAPI;
window.sendMessage = sendMessage;

$("#sendChat")?.addEventListener("click", sendMessage);
$("#chatInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
});

$$(".quick-questions button").forEach((btn) => {
    btn.addEventListener("click", () => {
        const input = $("#chatInput");
        if (input && btn.dataset.question) {
            input.value = btn.dataset.question;
            sendMessage();
        }
    });
});


/* =========================================================
   17. MODAL CLOSING, ESCAPE KEY & FOOTER YEAR
========================================================= */

$$(".close-modal").forEach((button) => {
    button.addEventListener("click", () => {
        const modalId = button.dataset.close;
        if (modalId) $("#" + modalId)?.classList.remove("active");
    });
});

$$(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
        if (e.target === modal && !modal.classList.contains("three-d-modal")) {
            modal.classList.remove("active");
        }
    });
});

/* ESC key closes all modals, chatbot, and cleans up 3D if active */
document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    $$(".modal").forEach(modal => modal.classList.remove("active"));
    chatbot?.classList.remove("active");
    if (window.heritageGamesEngine) window.heritageGamesEngine.closeModal();
    if (window.chroniclesOfBharat && window.chroniclesOfBharat.isActive) {
        window.chroniclesOfBharat.stop();
    }
});

const close3DBtn = document.getElementById('close3DGame');
if (close3DBtn) {
    close3DBtn.addEventListener('click', () => window.heritageGamesEngine?.closeModal());
}

const next3DBtn = document.getElementById('threeDNext');
if (next3DBtn) {
    next3DBtn.addEventListener('click', () => window.heritageGamesEngine?.nextStep());
}

const restart3DBtn = document.getElementById('threeDRestart');
if (restart3DBtn) {
    restart3DBtn.addEventListener('click', () => window.heritageGamesEngine?.restart());
}

const hint3DBtn = document.getElementById('threeDHint');
if (hint3DBtn) {
    hint3DBtn.addEventListener('click', () => window.heritageGamesEngine?.showHint());
}

// Set dynamic copyright year
const footerYear = document.getElementById("year");
if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

// =========================================================
// EXPLORER FEEDBACK & SUGGESTIONS SECTION
// =========================================================
function initFeedbackSection() {
    const form = document.getElementById('heritageFeedbackForm');
    if (!form) return;

    const deviceChips = document.querySelectorAll('#feedbackDeviceChips .device-chip');
    const deviceTypeInput = document.getElementById('feedbackDeviceType');
    const starBtns = document.querySelectorAll('#feedbackStarWidget .star-btn');
    const ratingInput = document.getElementById('feedbackRating');
    const ratingLabel = document.getElementById('ratingLabel');
    const messageInput = document.getElementById('feedbackMessage');
    const charCountEl = document.getElementById('feedbackCharCount');
    const submitBtn = document.getElementById('feedbackSubmitBtn');
    const successCard = document.getElementById('feedbackSuccessCard');
    const submitAnotherBtn = document.getElementById('feedbackSubmitAnotherBtn');
    const nameInput = document.getElementById('feedbackName');
    const emailInput = document.getElementById('feedbackEmail');
    const categorySelect = document.getElementById('feedbackCategory');
    const carouselList = document.getElementById('feedbackCarouselList');

    // 1. Prefill Explorer Name if user is signed in
    if (window.authManager && window.authManager.currentUser) {
        if (nameInput && !nameInput.value) {
            nameInput.value = window.authManager.currentUser.displayName || window.authManager.currentUser.name || '';
        }
        if (emailInput && !emailInput.value) {
            emailInput.value = window.authManager.currentUser.email || '';
        }
    }

    // 2. Auto-Detect User's Current Device & activate corresponding chip
    const ua = navigator.userAgent || '';
    const isMobileDevice = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const isTabletDevice = /(iPad|Tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk)/i.test(ua) || (navigator.maxTouchPoints > 1 && window.innerWidth <= 1024);
    
    let detectedDevice = "Laptop";
    if (isTabletDevice) {
        detectedDevice = "Tablet";
    } else if (isMobileDevice) {
        detectedDevice = "Mobile Phone";
    }

    if (deviceTypeInput) deviceTypeInput.value = detectedDevice;
    deviceChips.forEach(chip => {
        if (chip.dataset.device === detectedDevice) {
            chip.classList.add('active');
        } else {
            chip.classList.remove('active');
        }

        chip.addEventListener('click', () => {
            deviceChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            if (deviceTypeInput) {
                deviceTypeInput.value = chip.dataset.device;
            }
        });
    });

    // 3. Star Rating Widget
    const starLabels = {
        1: "1 - Needs Improvement",
        2: "2 - Fair",
        3: "3 - Good Experience",
        4: "4 - Very Good!",
        5: "5 - Outstanding!"
    };

    function updateStars(starVal) {
        starBtns.forEach(btn => {
            const val = parseInt(btn.dataset.star, 10);
            if (val <= starVal) {
                btn.classList.add('active');
                const icon = btn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-regular');
                    icon.classList.add('fa-solid');
                }
            } else {
                btn.classList.remove('active');
                const icon = btn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-solid');
                    icon.classList.add('fa-regular');
                }
            }
        });
        if (ratingInput) ratingInput.value = starVal;
        if (ratingLabel) ratingLabel.textContent = starLabels[starVal] || `${starVal} Stars`;
    }

    starBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const starVal = parseInt(btn.dataset.star, 10);
            updateStars(starVal);
        });

        btn.addEventListener('mouseenter', () => {
            const starVal = parseInt(btn.dataset.star, 10);
            if (ratingLabel) ratingLabel.textContent = starLabels[starVal] || `${starVal} Stars`;
        });
    });

    const starWidget = document.getElementById('feedbackStarWidget');
    if (starWidget) {
        starWidget.addEventListener('mouseleave', () => {
            const currentVal = parseInt(ratingInput?.value || '5', 10);
            if (ratingLabel) ratingLabel.textContent = starLabels[currentVal] || `${currentVal} Stars`;
        });
    }

    // 4. Character Counter
    if (messageInput && charCountEl) {
        messageInput.addEventListener('input', () => {
            charCountEl.textContent = messageInput.value.length;
        });
    }

    // 5. Submit Another Feedback Button
    if (submitAnotherBtn) {
        submitAnotherBtn.addEventListener('click', () => {
            form.reset();
            updateStars(5);
            if (charCountEl) charCountEl.textContent = "0";
            if (successCard) successCard.style.display = 'none';
            form.style.display = 'flex';
        });
    }

    // 6. Load Recent Feedbacks Function
    async function loadRecentFeedbacks() {
        if (!carouselList) return;
        try {
            const res = await fetch('/api/feedback');
            if (res.ok) {
                const data = await res.json();
                if (data.feedbacks && data.feedbacks.length > 0) {
                    renderCommunityQuotes(data.feedbacks);
                }
            }
        } catch (e) {
            // Offline fallback: load from localStorage
            try {
                const local = JSON.parse(localStorage.getItem('hq_local_feedbacks') || '[]');
                if (local.length > 0) {
                    renderCommunityQuotes(local);
                }
            } catch (err) { }
        }
    }

    function renderCommunityQuotes(feedbacks) {
        if (!carouselList) return;
        const recent = feedbacks.slice(0, 4);
        carouselList.innerHTML = recent.map(fb => {
            const stars = '⭐'.repeat(Math.max(1, Math.min(5, fb.rating || 5)));
            const safeName = (fb.name || 'Anonymous Explorer').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const safeMsg = (fb.message || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const device = (fb.device_type || 'Device').replace(/</g, '&lt;');
            const category = fb.category ? `<span style="display:inline-block; font-size:0.7rem; background:rgba(255,183,3,0.15); color:var(--gold); padding:2px 7px; border-radius:6px; margin-left:6px;">${fb.category}</span>` : '';
            return `
                <div class="community-quote-card">
                    <div class="quote-header">
                        <strong>${safeName} ${category}</strong>
                        <span class="quote-stars">${stars}</span>
                    </div>
                    <small class="quote-device"><i class="fa-solid fa-laptop-mobile"></i> ${device} Explorer</small>
                    <p>"${safeMsg}"</p>
                </div>
            `;
        }).join('');
    }

    loadRecentFeedbacks();

    // 7. Form Submission Handler
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = (nameInput?.value || '').trim();
        const email = (emailInput?.value || '').trim();
        const device_type = deviceTypeInput?.value || detectedDevice;
        const rating = parseInt(ratingInput?.value || '5', 10);
        const category = categorySelect?.value || 'General Suggestion / Appreciation';
        const message = (messageInput?.value || '').trim();

        if (!name) {
            if (window.showToast) window.showToast('⚠️ Please enter your Explorer name or callsign.');
            nameInput?.focus();
            return;
        }

        if (!message) {
            if (window.showToast) window.showToast('⚠️ Please share your feedback comments or suggestions.');
            messageInput?.focus();
            return;
        }

        // Disable button while sending
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
        }

        const payload = {
            userId: window.authManager?.currentUser?.id || window.progressManager?.userId || null,
            name,
            email,
            device_type,
            rating,
            category,
            message
        };

        let submittedSuccessfully = false;

        try {
            const res = await fetch('/api/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                const data = await res.json();
                submittedSuccessfully = true;
            } else {
                throw new Error('Server returned error status');
            }
        } catch (err) {
            // Offline fallback: save to localStorage
            try {
                const saved = JSON.parse(localStorage.getItem('hq_local_feedbacks') || '[]');
                saved.unshift({ ...payload, created_at: new Date().toISOString() });
                localStorage.setItem('hq_local_feedbacks', JSON.stringify(saved.slice(0, 20)));
                submittedSuccessfully = true;
            } catch (storageErr) {
                console.warn('Could not save to local storage', storageErr);
            }
        }

        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Send Feedback</span>';
        }

        if (submittedSuccessfully) {
            // Award Progression Rewards (+25 XP, +10 Coins)
            if (window.progressManager) {
                window.progressManager.addXP(25, 'feedback_submission');
                window.progressManager.addCoins(10, 'Chronicle Feedback Reward');
                window.progressManager.playSound('victory');
            }

            if (window.showToast) {
                window.showToast('✨ Feedback Submitted! +25 Explorer XP & +10 Coins awarded!');
            }

            // Switch to success card
            form.style.display = 'none';
            if (successCard) {
                successCard.style.display = 'block';
            }

            // Refresh recent feedbacks list
            loadRecentFeedbacks();
        } else {
            if (window.showToast) {
                window.showToast('❌ Failed to submit feedback. Please check your connection.');
            }
        }
    });
}

// Initialize Timeline, Search & Feedback on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    window.timelineManager?.init();
    window.searchFilterManager?.init();
    initFeedbackSection();
});