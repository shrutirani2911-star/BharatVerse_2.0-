/**
 * ============================================================================
 * CHRONICLES OF BHARAT: CHOLA EMPIRE HISTORICAL DATA REPOSITORY
 * Verified Historical & Archaeological Dataset (c. 848 – 1279 CE)
 * ============================================================================
 * Strict verification standards:
 * - "HISTORICALLY VERIFIED": Backed by direct epigraphical, numismatic, or
 *   archaeological evidence (e.g., Thanjavur temple inscriptions, copper plates).
 * - "HISTORICALLY DEBATED": Different scholarly interpretations exist.
 * - "HISTORICALLY INSPIRED RECONSTRUCTION": Architectural or artistic reconstruction
 *   modeled after preserved Chola structural styles (e.g., Brihadeeswarar, Gangaikonda).
 */

const CholaData = {
    meta: {
        civilization: "Chola Empire (Imperial Cholas)",
        period: "c. 848 CE – 1279 CE",
        coreRegion: "Kaveri River Delta (Cholamandalam), Southern India",
        primaryCapitals: ["Thanjavur (Tanjore)", "Gangaikonda Cholapuram", "Pazhaiyarai (secondary / religious capital)"],
        majorPorts: ["Nagapattinam", "Kaveripattinam (Poompuhar)", "Mamallapuram (naval transit)"],
        language: "Tamil (administrative, epigraphical & literary) & Sanskrit (sacred inscriptions)",
        religion: "Shaivism (patrons of Shiva, while actively maintaining Vaishnava and Buddhist endowments like Chudamani Vihara)"
    },

    // 1. Structured Ruler Database
    rulers: [
        {
            id: "vijayalaya",
            name: "Vijayalaya Chola",
            reign: "c. 848 – 871 CE",
            capital: "Thanjavur",
            status: "HISTORICALLY VERIFIED",
            achievements: "Revived Chola fortunes by capturing Thanjavur from the Muttaraiyar chieftains (feudatories of the Pallavas). Established the temple of goddess Nisumbhasudani in Thanjavur.",
            construction: "Nisumbhasudani Temple at Thanjavur, early fortification of Thanjavur town.",
            administration: "Re-established imperial Chola dynastic line, initiating the transition from local chieftains to sovereign imperial rulers.",
            militaryCampaigns: "Defeated the Muttaraiyars around 850 CE; allied opportunistically in the Pallava-Pandya power balance.",
            victories: ["Capture of Thanjavur from Muttaraiyars"],
            defeats: ["Early skirmishes during regional Pallava-Pandya struggles"],
            opponents: ["Muttaraiyars", "Early Pandyas"],
            culturalContribution: "Revived classical Tamil dynastic patronage after centuries of Kalabhra and feudatory obscurity.",
            mapBoundaries: { north: 11.5, south: 10.0, east: 79.8, west: 78.5, zoom: 6 }
        },
        {
            id: "aditya_1",
            name: "Aditya I",
            reign: "c. 871 – 907 CE",
            capital: "Thanjavur",
            status: "HISTORICALLY VERIFIED",
            achievements: "Overthrew his former overlord, Pallava king Aparajita, at the Battle of Thirupurambiyam / Sripurambiyam (c. 885 CE), bringing Tondaimandalam directly under Chola sovereignty.",
            construction: "Commissioned numerous stone temples dedicated to Shiva along both banks of the sacred Kaveri River.",
            administration: "Integrated the ancient northern Pallava territory into the expanding Chola revenue and administrative machinery.",
            militaryCampaigns: "Conquest of Tondaimandalam; subdued Western Gangas to secure northwestern borders.",
            victories: ["Battle of Sripurambiyam (victory alongside Pallavas initially, then conquest of Pallava realm c. 893 CE)"],
            defeats: ["Border conflicts with Rashtrakuta buffer kingdoms"],
            opponents: ["Pallavas (Aparajita)", "Pandyas (Varaguna II)", "Western Gangas"],
            culturalContribution: "Established the tradition of building permanent granite stone temples along the Kaveri river banks.",
            mapBoundaries: { north: 13.0, south: 9.8, east: 80.2, west: 78.0, zoom: 6 }
        },
        {
            id: "parantaka_1",
            name: "Parantaka I",
            reign: "c. 907 – 955 CE",
            capital: "Thanjavur",
            status: "HISTORICALLY VERIFIED",
            achievements: "Assumed the title 'Maduraikonda' (Captor of Madurai) after vanquishing the Pandyas. Renowned for gilded roofing of the Nataraja shrine at Chidambaram. Promulgated the famous Uttiramerur Inscription detailing democratic village self-governance.",
            construction: "Golden roof over Chidambaram Nataraja sanctum; established canal networks and civic reservoirs.",
            administration: "Standardized the democratic 'Kudavolai' system of local representative democracy at Uttiramerur with strict qualification & anti-corruption rules.",
            militaryCampaigns: "Campaigns against Pandya king Maravarman Rajasimha II and Sri Lankan allies. Catastrophic clash with Rashtrakutas at Battle of Takkolam (949 CE).",
            victories: ["Battle of Vellur (against Pandya-Sinhalese coalition)"],
            defeats: ["Battle of Takkolam (949 CE) where Crown Prince Rajaditya was killed by Rashtrakuta king Krishna III"],
            opponents: ["Pandyas", "Sinhalese Kingdom (Mahinda IV era)", "Rashtrakutas (Krishna III)"],
            culturalContribution: "Immortalized democratic village governance in stone inscriptions; golden patronage of Chidambaram.",
            mapBoundaries: { north: 13.2, south: 8.8, east: 80.3, west: 77.5, zoom: 6 }
        },
        {
            id: "rajaraja_1",
            name: "Rajaraja I (Arulmozhi Varman)",
            reign: "c. 985 – 1014 CE",
            capital: "Thanjavur",
            status: "HISTORICALLY VERIFIED",
            achievements: "Greatest imperial architect of Chola might. Built the monumental Brihadeeswarar Temple (Rajarajeswaram) in Thanjavur. Standardized comprehensive land surveys, reformed civil bureaucracy, created an invincible naval fleet, conquered northern Sri Lanka, and established maritime dominance over the Maldives.",
            construction: "Brihadeeswarar Temple (Thanjavur, completed 1010 CE), extensive royal highways, irrigation dams and stone granaries.",
            administration: "Conducted the massive revenue land survey ('Kani Nilam') of 1001 CE. Standardized copper plate land grants with poetic 'Meikeerthi' historical preambles.",
            militaryCampaigns: "Destruction of Chera navy at Kandalur Salai; annexation of Madurai (Pandya country); invasion and subjugation of northern Sri Lanka (Anuradhapura); conquest of Maldives ('Twelve Thousand Islands'); campaigns against Western Chalukyas.",
            victories: ["Kandalur Salai (Chera naval base)", "Anuradhapura Campaign (Sri Lanka)", "Conquest of Western Chalukya territories (Nolambapadi, Gangapadi)", "Maldives expedition"],
            defeats: ["Occasional stiff Chalukyan resistance along northern Krishna river frontiers"],
            opponents: ["Cheras (Bhaskara Ravi Varman)", "Pandyas (Amarabhujanga)", "Sinhalese (Mahinda V)", "Western Chalukyas (Satyasraya)"],
            culturalContribution: "Epitome of Dravidian temple architecture (216 ft granite vimana). Recovered the lost Shaivite hymns of Thevaram by Nambiyandar Nambi.",
            mapBoundaries: { north: 16.0, south: 7.0, east: 82.5, west: 75.0, zoom: 5 }
        },
        {
            id: "rajendra_1",
            name: "Rajendra I (Gangaikonda Cholan)",
            reign: "c. 1014 – 1044 CE",
            capital: "Gangaikonda Cholapuram",
            status: "HISTORICALLY VERIFIED",
            achievements: "Expanded the empire into an international superpower. Marched armies north to the sacred Ganges River and founded a new imperial capital: Gangaikonda Cholapuram. Launched history's greatest Indian naval expedition across the Bay of Bengal, subduing the maritime empire of Srivijaya (Sumatra & Malay Peninsula).",
            construction: "Gangaikonda Cholapuram Great Temple; 'Chola Gangam' (Solaganga) — a gigantic 16-mile artificial reservoir dubbed the 'liquid pillar of victory'.",
            administration: "Appointed royal viceroys ('Chola-Pandya' governors) to govern conquered provinces; established maritime trading guilds with Chinese imperial embassies.",
            militaryCampaigns: "Northern expedition to Bengal defeating Mahipala of Pala Dynasty; annexation of all of Sri Lanka; trans-oceanic naval raid on Srivijaya (Kedah, Pannai, Malacca).",
            victories: ["Northern Ganges Expedition (Pala Dynasty)", "Full annexation of Sri Lanka (captured Mahinda V's crown jewels)", "Srivijaya Naval Raid (1025 CE - captured King Sangrama Vijayottungavarman)"],
            defeats: ["Minor border skirmishes with Western Chalukyas under Jayasimha II"],
            opponents: ["Pala Dynasty (Mahipala I)", "Srivijaya Maritime Empire", "Western Chalukyas", "Sinhalese resistance"],
            culturalContribution: "Turned the Bay of Bengal into a 'Chola Lake'; expanded international Sanskrit-Tamil schools and educational ghatikas.",
            mapBoundaries: { north: 23.0, south: 5.5, east: 104.0, west: 74.0, zoom: 4 }
        },
        {
            id: "rajadhiraja_1",
            name: "Rajadhiraja I",
            reign: "c. 1044 – 1054 CE",
            capital: "Gangaikonda Cholapuram",
            status: "HISTORICALLY VERIFIED",
            achievements: "Fierce warrior king renowned for his bravery. Performed the ancient Ashvamedha (Horse Sacrifice). Died fighting gallantly atop his war elephant at the epic Battle of Koppam.",
            construction: "Maintenance of Gangaikonda Cholapuram and expansion of military frontier outposts.",
            administration: "Employed junior princes in joint co-regency to ensure administrative stability and military readiness.",
            militaryCampaigns: "Crushed multiple rebellions in Sri Lanka and Pandya territory; major invasion of Western Chalukya heartland, sacking their capital Kalyani.",
            victories: ["Sacking of Western Chalukya capital Kalyani (brought back the bronze guardian dvarapala statue)"],
            defeats: ["Killed in action at the Battle of Koppam (1054 CE), though his brother Rajendra II rallying the troops converted it into a tactical Chola victory"],
            opponents: ["Western Chalukyas (Someshvara I)", "Pandya & Sinhalese insurgents"],
            culturalContribution: "Celebrated in epigraphs for the Ashvamedha sacrifice and unwavering martial valor.",
            mapBoundaries: { north: 17.5, south: 6.5, east: 83.0, west: 75.0, zoom: 5 }
        },
        {
            id: "kulothunga_1",
            name: "Kulothunga I",
            reign: "c. 1070 – 1122 CE",
            capital: "Gangaikonda Cholapuram",
            status: "HISTORICALLY VERIFIED",
            achievements: "United the Eastern Chalukya and Chola crowns, establishing the Later Chola dynasty. Abolished heavy customs and toll taxes earning the beloved title 'Sungam Thavirtha Cholan'. Sent famous merchant embassies to the Chinese Song imperial court.",
            construction: "Substantial renovations to the Chidambaram and Srirangam temple complexes.",
            administration: "Conducted an updated nationwide land survey in 1086 CE; prioritized international oceanic commerce and local agrarian deregulation.",
            militaryCampaigns: "Repulsed Western Chalukya invasions by Vikramaditya VI; two victorious campaigns in Kalinga (immortalized in the Tamil literary masterpiece Kalingathu Parani).",
            victories: ["Kalinga Wars (celebrated in poetry)", "Defense against Western Chalukyas at Vengi"],
            defeats: ["Loss of direct administrative control over southern Sri Lanka to Vijayabahu I"],
            opponents: ["Western Chalukyas (Vikramaditya VI)", "Eastern Gangas of Kalinga (Anantavarman Chodaganga)", "Vijayabahu I of Sri Lanka"],
            culturalContribution: "Patron of great Tamil court poets including Jayamkondar (author of Kalingathu Parani).",
            mapBoundaries: { north: 19.5, south: 8.5, east: 85.0, west: 76.5, zoom: 5 }
        },
        {
            id: "rajaraja_2",
            name: "Rajaraja II",
            reign: "c. 1146 – 1173 CE",
            capital: "Gangaikonda Cholapuram",
            status: "HISTORICALLY VERIFIED",
            achievements: "Preserved imperial order and sponsored peak Dravidian artistic finesse. Built the Airavatesvara Temple at Darasuram, a UNESCO World Heritage site celebrated for its stone chariot mandapas and exquisite miniature carvings.",
            construction: "Airavatesvara Temple at Darasuram; expanded royal water gardens.",
            administration: "Maintained civil bureaucracy during an era of peace, encouraging civic endowments and guild assemblies.",
            militaryCampaigns: "Maintained regional frontier stability; occasional pacification of rebellious feudatory vassals.",
            victories: ["Maintained integrity of the core Tamil heartland"],
            defeats: ["Gradual rise of assertive feudatories (Kadapavas and emerging Hoysalas)"],
            opponents: ["Rising regional feudatory chieftains"],
            culturalContribution: "Patron of Ottakoothar; Airavatesvara Temple represents the zenith of miniature stone sculpturing in Chola art.",
            mapBoundaries: { north: 15.0, south: 9.0, east: 80.5, west: 77.0, zoom: 6 }
        }
    ],

    // 2. Documented Military Battles & Campaigns
    battles: [
        {
            id: "sripurambiyam",
            name: "Battle of Thirupurambiyam (Sripurambiyam)",
            date: "c. 885 CE",
            location: "Near modern Kumbakonam, Tamil Nadu",
            status: "HISTORICALLY VERIFIED",
            opponent: "Pandya Kingdom (Varaguna II) vs Pallava-Chola-Ganga coalition",
            outcome: "VICTORY",
            significance: "Crushed Pandya ascendancy. While Pallava Aparajita won with Chola assistance, Aditya I subsequently overthrew the weakened Pallavas, inaugurating the golden imperial Chola epoch.",
            route: ["Thanjavur", "Kumbakonam", "Thirupurambiyam"]
        },
        {
            id: "takkolam",
            name: "Battle of Takkolam",
            date: "949 CE",
            location: "Takkolam, Arakkonam, Tamil Nadu",
            status: "HISTORICALLY VERIFIED",
            opponent: "Rashtrakuta Empire (Krishna III) with Western Ganga allies",
            outcome: "DEFEAT",
            significance: "Crown Prince Rajaditya was struck by an arrow while atop his war elephant. Chola expansion halted temporarily for three decades until Rajaraja I revitalized the realm.",
            route: ["Thanjavur", "Kanchipuram", "Takkolam"]
        },
        {
            id: "kandalur_salai",
            name: "Destruction of Kandalur Salai",
            date: "c. 988 CE",
            location: "Near modern Vizhinjam / Thiruvananthapuram, Kerala",
            status: "HISTORICALLY VERIFIED",
            opponent: "Chera Kingdom (Ay feudatories / Bhaskara Ravi Varman)",
            outcome: "VICTORY",
            significance: "Rajaraja I dismantled the premier naval and martial training academy of the Cheras, establishing undisputed Chola naval hegemony over the Arabian Sea trade gateways.",
            route: ["Thanjavur", "Madurai", "Kandalur Salai"]
        },
        {
            id: "anuradhapura_srilanka",
            name: "Chola Conquest of Sri Lanka (Ilam)",
            date: "993 – 1017 CE",
            location: "Anuradhapura & Polonnaruwa, Sri Lanka",
            status: "HISTORICALLY VERIFIED",
            opponent: "Sinhalese Monarchy (Mahinda V)",
            outcome: "VICTORY",
            significance: "Northern Sri Lanka was annexed by Rajaraja I as the 'Mummudi Chola Mandalam'. Rajendra I subsequently captured the entire island in 1017 CE, establishing Polonnaruwa as provincial capital.",
            route: ["Nagapattinam", "Palk Strait", "Mantai Port", "Anuradhapura"]
        },
        {
            id: "ganges_expedition",
            name: "Rajendra Chola's Northern Expedition to the River Ganges",
            date: "1021 – 1023 CE",
            location: "From Vengi through Odisha to Bengal (Pala Dynasty)",
            status: "HISTORICALLY VERIFIED",
            opponent: "Pala Dynasty (Mahipala I), Eastern Chalukyas, Somavamshis",
            outcome: "VICTORY",
            significance: "Chola general Araiyan Rajarajan marched north to bring the holy waters of the Ganges to the new southern capital Gangaikonda Cholapuram, proclaiming supreme prestige across India.",
            route: ["Gangaikonda Cholapuram", "Vengi", "Mahanadi River", "Ganges River Delta"]
        },
        {
            id: "srivijaya_naval_campaign",
            name: "Trans-Oceanic Naval Expedition against Srivijaya",
            date: "1025 CE",
            location: "Strait of Malacca, Sumatra, Kedah, and Malay Peninsula",
            status: "HISTORICALLY VERIFIED",
            opponent: "Srivijaya Maritime Empire (King Sangrama Vijayottungavarman)",
            outcome: "VICTORY",
            significance: "The most formidable maritime armada in pre-modern Asian history sailed 1,500+ nautical miles. Captured the Srivijayan monarch and 14 fortified port cities, safeguarding Indian Ocean sea lanes for trade with Song China.",
            route: ["Nagapattinam Port", "Nicobar Islands (Nakkavaram)", "Kedah (Kadaram)", "Palembang (Sri Vijaya)", "Malacca Strait"]
        },
        {
            id: "battle_of_koppam",
            name: "Battle of Koppam",
            date: "1054 CE",
            location: "Koppam on the Krishna River, Karnataka",
            status: "HISTORICALLY VERIFIED",
            opponent: "Western Chalukyas (Someshvara I)",
            outcome: "MIXED / COMPLEX OUTCOME",
            significance: "King Rajadhiraja I was slain on his war elephant. His younger brother Rajendra II, though wounded, coronated himself right on the battlefield, rallied the frontlines, and routed the Chalukyan army into retreat.",
            route: ["Gangaikonda Cholapuram", "Koppam (Krishna River)"]
        }
    ],

    // 3. The 12 explorable districts with rich environmental storytelling
    districts: [
        {
            id: "palace",
            name: "Royal Palace & Durbar (Avanam)",
            badge: "HISTORICALLY INSPIRED RECONSTRUCTION",
            desc: "The nerve center of Chola imperial governance. Grand pillared audience halls where the King, ministers (Perundanam), royal scribes (Tirumandira Olai), and diplomats deliberated state policy.",
            landmarks: ["Throne of the Chola Emperor", "Royal Scribe Inscription Desk", "Imperial Territorial Expansion Map"],
            keyNPCs: ["Emperor Rajaraja I", "Prime Minister Aniruddha", "Chief Scribe Arulmozhi", "Royal Guard Commander"]
        },
        {
            id: "temple",
            name: "Great Temple Complex (Peruvudaiyar Kovil)",
            badge: "HISTORICALLY VERIFIED",
            desc: "Inspired by the architectural marvels of Thanjavur and Gangaikonda Cholapuram. Featuring a towering monolithic vimana, sacred Nandi mandapa, brass temple bells, living rituals, and stone inscriptions recording every donation.",
            landmarks: ["216-foot Granite Vimana", "Monolithic Sacred Nandi", "Inscribed Granite Base Plinths"],
            keyNPCs: ["Chief Priest Sivacharya", "Temple Dancer (Devadasi) Madhuravani", "Granite Master Carver Raman", "Temple Treasurer"]
        },
        {
            id: "construction",
            name: "Temple Construction Zone & Quarry Works",
            badge: "HISTORICALLY INSPIRED RECONSTRUCTION",
            desc: "A bustling construction site demonstrating ancient engineering prowess: stonecutters chiseling massive granite boulders, ramp systems for lifting heavy cupolas, carpenters assembling scaffolding, and elephant teams moving blocks.",
            landmarks: ["Earthen Incline Ramp", "Granite Chisel Workstation", "Elephant Hauling Harness Station"],
            keyNPCs: ["Royal Architect (Sthapati) Kunjaramallan", "Granite Quarry Worker Murugan", "Elephant Handler Karuppan", "Scaffolding Carpenter"]
        },
        {
            id: "market",
            name: "Imperial Marketplace (Nangadi & Allangadi)",
            badge: "HISTORICALLY INSPIRED RECONSTRUCTION",
            desc: "Vibrant day and evening bazaars operated by merchant guilds such as the Manigramam and Ayyavole 500. Traders barter fine Kanchipuram silks, Kaveri spices, terracotta pottery, and metal tools.",
            landmarks: ["Merchant Guild Hall", "Potter's Wheel Courtyard", "Silk Weaver's Loom", "Spice Granary"],
            keyNPCs: ["Guild Merchant Chettiar", "Silk Weaver Sundaram", "Terracotta Potter Kannan", "Spice Trader Selvi"]
        },
        {
            id: "agriculture",
            name: "Agricultural Village & Hydraulic Irrigation Network",
            badge: "HISTORICALLY VERIFIED",
            desc: "The agrarian foundation of Chola prosperity. Precision hydraulic networks channeling water from large civic reservoirs (Eri) through stone sluices (Kalingu) into sub-canals (Vaykal) to nourish green Kaveri paddy fields.",
            landmarks: ["Grand Water Tank (Eri)", "Regulated Sluice Gate (Kalingu)", "Terraced Rice Paddy Paddies", "Village Assembly Tree (Sabha)"],
            keyNPCs: ["Village Elder Maran", "Irrigation Sluice Master (Kalkatti)", "Paddy Farmer Velan", "Kudavolai Election Scribe"]
        },
        {
            id: "military",
            name: "Imperial Military Camp (Senai Mukam)",
            badge: "HISTORICALLY INSPIRED RECONSTRUCTION",
            desc: "The encampment of the formidable Chola standing army: infantry (Kaikoalar), elite bodyguards (Velaikkarar), cavalry, and war elephant brigades (Anaiyatkal) practicing disciplined formations.",
            landmarks: ["Weapon Smithy & Armoury", "Elephant Stables", "Archery & Sword Practice Grounds", "Strategic War Room Map"],
            keyNPCs: ["Senapathi (General) Krishnan Raman", "Elite Velaikkara Warrior", "Armoury Blacksmith Thangavel", "Cavalry Master"]
        },
        {
            id: "fortified",
            name: "Fortified Citadel & City Gates (Mathil)",
            badge: "HISTORICALLY INSPIRED RECONSTRUCTION",
            desc: "Massive dressed-stone defensive walls, deep protective moats fed by river tributaries, elevated archer bastions, and heavily fortified gates guarding the administrative core.",
            landmarks: ["Northern Gatehouse", "Watchtower Bastion", "Moat Drawbridge", "Checkpoint Post"],
            keyNPCs: ["Gate Watchman Muthu", "Citadel Commander", "Scout Lookout"]
        },
        {
            id: "harbour",
            name: "Imperial Maritime Harbour & Naval Shipyard",
            badge: "HISTORICALLY VERIFIED",
            desc: "Modeled after Nagapattinam and Kaveripattinam. High-masted wooden merchant vessels and war dhows, maritime cargo wharves with porcelain, spices, and copper ingots, and naval sailors preparing for international voyages.",
            landmarks: ["Chola War Dhow Flagship", "Cargo Wharf & Crane", "Shipwright Dry-dock", "Indian Ocean Maritime Navigation Map"],
            keyNPCs: ["Naval Captain (Kappal Thalapathi) Maravan", "Shipwright Carpenter", "Arab Merchant Ibn Wahab", "Cargo Dockmaster"]
        },
        {
            id: "art_culture",
            name: "Art, Bronze Foundry & Cultural Quarter",
            badge: "HISTORICALLY VERIFIED",
            desc: "The cradle of world-renowned Chola bronzes. Metal artisans practicing the sacred cire-perdue (lost-wax) casting process to create iconic Nataraja statues, alongside classical music and dance pavilions.",
            landmarks: ["Lost-Wax Bronze Foundry Furnace", "Nataraja Polishing Pavilion", "Natya Mandapa (Dance Stage)"],
            keyNPCs: ["Master Bronze Sculptor (Sirpi) Deva", "Wax Model Crafter", "Carnatic Flautist", "Classical Natya Dancer"]
        },
        {
            id: "education",
            name: "Ghatika & Vedic-Tamil Knowledge Center",
            badge: "HISTORICALLY VERIFIED",
            desc: "Center of higher learning where scholars inscribed palm-leaf manuscripts (Olai Chuvadi) on astronomy, mathematics, medicine (Siddha), grammar (Tholkappiyam), and civic administration.",
            landmarks: ["Palm-Leaf Manuscript Archives", "Sundial Astronomical Pillar", "Grantha Script Scriptorium"],
            keyNPCs: ["Scholar (Pandithar) Madhavan", "Manuscript Scribe Ilango", "Astronomy Student"]
        },
        {
            id: "residential",
            name: "Civic Residential Quarters (Cheri & Kudiyana)",
            badge: "HISTORICALLY INSPIRED RECONSTRUCTION",
            desc: "Traditional thatched and clay-tiled courtyard homes with rangoli-adorned thresholds (Kolam), communal wells, playing children, and peaceful family life.",
            landmarks: ["Courtyard House", "Community Water Well", "Village Shrine"],
            keyNPCs: ["Civic Mother Parvathi", "Weaver's Apprentice", "Fruit Vendor"]
        },
        {
            id: "roads",
            name: "Imperial Highways & Connecting Waterways",
            badge: "HISTORICALLY INSPIRED RECONSTRUCTION",
            desc: "Paved stone royal highways (Rajarajan Peruvazhi) bordered by shady banyan trees, oil lamps, milestones, and stone bridges traversing irrigation waterways.",
            landmarks: ["Rajaraja Royal Highway", "Canal Arched Stone Bridge", "Ancient Milestone Inscription"],
            keyNPCs: ["Messenger Post Runner", "Traveling Pilgrim", "Caravan Guard"]
        }
    ],

    // 4. Exploration Quests (Missions)
    quests: [
        {
            id: "quest_palace",
            title: "Audience with the Emperor",
            district: "palace",
            objective: "Approach Emperor Rajaraja I in the Royal Palace to learn about the foundation of Chola power.",
            rewardXP: 100,
            badge: "Royal Visitor"
        },
        {
            id: "quest_temple",
            title: "Marvel of Brihadeeswarar",
            district: "temple",
            objective: "Inspect the grand 216-foot granite vimana and speak with the Chief Priest.",
            rewardXP: 100,
            badge: "Temple Discoverer"
        },
        {
            id: "quest_construction",
            title: "Engineering the Giants",
            district: "construction",
            objective: "Meet the Royal Sthapati (Architect) and observe how 80-ton granite capstones were moved.",
            rewardXP: 100,
            badge: "Master Builder"
        },
        {
            id: "quest_irrigation",
            title: "Lifeline of the Kaveri",
            district: "agriculture",
            objective: "Follow the water flow from the Eri reservoir to the paddy fields and inspect the sluice gate.",
            rewardXP: 100,
            badge: "Irrigation Expert"
        },
        {
            id: "quest_bronze",
            title: "The Cosmic Dancer",
            district: "art_culture",
            objective: "Visit the bronze casting foundry and participate in the lost-wax Nataraja casting process.",
            rewardXP: 120,
            badge: "Master Sculptor"
        },
        {
            id: "quest_military",
            title: "Shield of the South",
            district: "military",
            objective: "Enter the Senai military camp and examine the strategic battle map.",
            rewardXP: 100,
            badge: "Battle Historian"
        },
        {
            id: "quest_harbour",
            title: "Masters of the Ocean",
            district: "harbour",
            objective: "Visit the naval docks, inspect a merchant warship, and study the Srivijaya maritime trade route.",
            rewardXP: 120,
            badge: "Chola Navigator"
        },
        {
            id: "quest_education",
            title: "Wisdom on Palm Leaves",
            district: "education",
            objective: "Read an ancient palm-leaf manuscript preserved in the Ghatika scriptorium.",
            rewardXP: 80,
            badge: "Chola Scholar"
        }
    ],

    // 5. Knowledge Journal Database (0-100% Civilization Mastery)
    knowledgeTopics: [
        {
            category: "Rulers",
            icon: "fa-crown",
            items: [
                { id: "k_vijayalaya", title: "Vijayalaya's Revival", summary: "Recaptured Thanjavur around 848 CE, establishing the imperial Chola lineage." },
                { id: "k_rajaraja", title: "Rajaraja The Great", summary: "Built Brihadeeswarar Temple, surveyed lands, and created the Chola navy." },
                { id: "k_rajendra", title: "Rajendra & The Ganges", summary: "Marched to Bengal, built Gangaikonda Cholapuram, and conquered Srivijaya." },
                { id: "k_kulothunga", title: "Sungam Thavirtha Cholan", summary: "Abolished toll taxes, fostered international trade with Song China." }
            ]
        },
        {
            category: "Architecture",
            icon: "fa-landmark-dome",
            items: [
                { id: "k_vimana", title: "Dravidian Granite Vimana", summary: "Pyramidal stepped tower rising 13 storeys, crowned by an 80-tonne granite octagonal shikhara." },
                { id: "k_interlocking", title: "Dry-Stone Mortarless Joinery", summary: "Precision interlocking granite blocks built without binding mortar, resilient against seismic tremors." },
                { id: "k_inscriptions", title: "Stone Inscription Archives", summary: "Temple walls acted as legal registers documenting royal decrees, village boundaries, and accountant signatures." }
            ]
        },
        {
            category: "Military",
            icon: "fa-shield-halved",
            items: [
                { id: "k_velaikkarar", title: "Elite Velaikkarar Guards", summary: "Fierce oath-bound royal protectors who pledged their lives to defend the sovereign." },
                { id: "k_elephants", title: "Armoured War Elephants", summary: "Formidable frontline battle tanks carrying archers and spearmen into enemy ranks." },
                { id: "k_navy", title: "Imperial Chola Navy", summary: "Multi-deck ocean-going fleets that secured sea trade routes across the Bay of Bengal." }
            ]
        },
        {
            category: "Agriculture",
            icon: "fa-wheat-awn",
            items: [
                { id: "k_eri", title: "Eri Reservoir Network", summary: "Artificial lakes storing Kaveri monsoon rains for multi-season rice harvesting." },
                { id: "k_kalingu", title: "Stone Sluice Gates (Kalingu)", summary: "Adjustable hydraulic stone vents regulating water discharge into sub-canals without soil erosion." },
                { id: "k_kudavolai", title: "Uttiramerur Kudavolai System", summary: "Democratic election of village irrigation committees via lottery palm leaves placed in pots." }
            ]
        },
        {
            category: "Maritime",
            icon: "fa-anchor",
            items: [
                { id: "k_srivijaya", title: "Srivijaya Expedition (1025 CE)", summary: "Trans-oceanic campaign against Sumatra and Malacca to ensure unhindered Indian Ocean commerce." },
                { id: "k_guilds", title: "Ayyavole 500 & Manigramam", summary: "Powerful merchant guilds operating international caravans from West Asia to China." },
                { id: "k_ships", title: "Wood-Stitched Dhows", summary: "Flexible coconut-coir stitched teak hulls designed to withstand tropical ocean waves." }
            ]
        },
        {
            category: "Art",
            icon: "fa-palette",
            items: [
                { id: "k_nataraja", title: "Nataraja & The Cosmic Dance", summary: "Ananda Tandava bronze symbolizing creation (drum), destruction (fire), and liberation (raised foot)." },
                { id: "k_lostwax", title: "Lost-Wax (Cire-Perdue) Casting", summary: "Beeswax model encased in clay, melted away, and filled with five-metal sacred alloy (Panchaloha)." },
                { id: "k_paintings", title: "Thanjavur Fresco Murals", summary: "Vibrant mineral pigment murals depicting Shiva as Tripurantaka on the circumambulatory corridor." }
            ]
        }
    ],

    // 6. Dynamic Quiz Bank
    quizQuestions: [
        {
            id: "q1",
            type: "MCQ",
            question: "Who built the magnificent Brihadeeswarar Temple in Thanjavur, completed in 1010 CE?",
            options: ["Rajaraja I", "Rajendra I", "Aditya I", "Vijayalaya"],
            correctAnswer: 0,
            explanation: "Rajaraja I (Arulmozhi Varman) commissioned and completed the Brihadeeswarar Temple (Rajarajeswaram) in 1010 CE."
        },
        {
            id: "q2",
            type: "MCQ",
            question: "What historic name was given to the 16-mile artificial reservoir built by Rajendra I at his new capital?",
            options: ["Chola Gangam (Solaganga)", "Sudarshana Lake", "Anuradhapura Tank", "Vembanad Reservoir"],
            correctAnswer: 0,
            explanation: "Rajendra I built 'Chola Gangam' (Solaganga), hailing it as a liquid pillar of victory after his northern expedition to the Ganges."
        },
        {
            id: "q3",
            type: "TrueFalse",
            question: "The famous Uttiramerur Inscription documents a democratic lottery election system called 'Kudavolai' for village self-governance.",
            options: ["True", "False"],
            correctAnswer: 0,
            explanation: "True. The Uttiramerur inscriptions of Parantaka I describe the Kudavolai system where eligible candidates' names were placed in pots and drawn by a child."
        },
        {
            id: "q4",
            type: "MCQ",
            question: "Which Southeast Asian maritime empire was famously raided by Rajendra Chola's naval armada in 1025 CE?",
            options: ["Srivijaya", "Khmer Empire", "Majapahit", "Ayutthaya"],
            correctAnswer: 0,
            explanation: "Rajendra I launched an unprecedented trans-oceanic naval raid against the Srivijaya Empire in Sumatra and the Malacca Strait in 1025 CE."
        },
        {
            id: "q5",
            type: "MCQ",
            question: "What ancient casting technique was used by Chola artisans to create sacred bronze sculptures such as the Nataraja?",
            options: ["Lost-Wax (Cire-Perdue) Casting", "Sandstone Carving", "Iron Forging", "Cold-Hammered Sheet Metal"],
            correctAnswer: 0,
            explanation: "The lost-wax (cire-perdue) technique allowed Chola master sthapatis to craft intricately detailed, hollow or solid Panchaloha bronze masterpieces."
        },
        {
            id: "q6",
            type: "TrueFalse",
            question: "The granite blocks of the Brihadeeswarar Temple vimana are held together primarily by modern lime cement mortar.",
            options: ["True", "False"],
            correctAnswer: 1,
            explanation: "False! The temple was engineered using mortarless interlocking dry-granite joinery, relying on precise gravity and stone puzzle fitting."
        },
        {
            id: "q7",
            type: "MCQ",
            question: "Why was King Kulothunga I affectionately nicknamed 'Sungam Thavirtha Cholan' by his subjects?",
            options: ["He abolished toll and customs taxes to promote trade", "He defeated five kings in a single day", "He crossed the ocean with 500 ships", "He composed epic devotional poetry"],
            correctAnswer: 0,
            explanation: "'Sungam Thavirtha Cholan' literally translates to 'The Chola who abolished tolls', honoring Kulothunga I's deregulatory economic reforms."
        },
        {
            id: "q8",
            type: "MCQ",
            question: "In the Chola agrarian system, how did water travel from source to crop?",
            options: ["Tank (Eri) → Canal (Vaykal) → Paddy Field", "River → Well → Palace Garden", "Ocean → Rain cloud → Meadow", "Canal → Sluice → Underground Cave"],
            correctAnswer: 0,
            explanation: "Chola hydraulic engineering stored seasonal monsoon water in large tanks (Eri), released it via sluice gates into channels (Vaykal), which nourished the rice fields."
        }
    ],

    // 7. Rotating Educational Facts for Loading Screen
    loadingFacts: [
        "Did you know? The granite vimana of the Brihadeeswarar Temple reaches 216 feet and is crowned by a monolithic 80-tonne stone cupola.",
        "Did you know? Rajaraja I completed a comprehensive nationwide cadastral land survey in 1001 CE to establish equitable taxation.",
        "Did you know? Chola inscriptions served as legal public records, registering tax rates, temple donations, and village council verdicts on stone walls.",
        "Did you know? The Bay of Bengal was historically nicknamed the 'Chola Lake' due to the dominance of the Chola imperial naval fleet.",
        "Did you know? At Uttiramerur, candidates for village administration had to own taxable land, know Vedic law, and could not run if family members were caught in corruption.",
        "Did you know? Chola lost-wax bronze sculptures of Shiva Nataraja are celebrated globally in art museums as the pinnacle of metal statuary."
    ]
};

// Expose globally for both browser and Node environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CholaData;
} else {
    window.CholaData = CholaData;
}
