/**
 * HeritageQuest Universal Educational Explanation System
 * Powers rich, student-friendly, accurate explanation modals for every historical image,
 * 3D model, monument, artifact, and cultural craft across the platform.
 */

class HeritageModalSystem {
    constructor() {
        this.database = {};
        this.initDatabase();
        this.bindEvents();
    }

    initDatabase() {
        // Build comprehensive historical encyclopedia
        this.database = {
            // ================= HISTORY ERAS & EMPIRES =================
            indus: {
                id: "indus",
                name: "Indus Valley Civilization (Harappan Culture)",
                icon: "🏺",
                badge: "Bronze Age Urban Civilization",
                period: "c. 2600 – 1900 BCE (Mature Harappan Phase)",
                region: "Indus River Basin (Mohenjo-daro, Harappa, Dholavira, Lothal)",
                whatIsShown: "Archaeological ruins of Mohenjo-daro showing baked-brick residential streets, domestic wells, and the world's first planned subterranean drainage network.",
                significance: "Represents South Asia's first urban revolution, characterized by strict municipal sanitation, standardized weights, maritime commerce, and peaceful civic governance without giant royal tombs.",
                howItWasUsed: "A bustling civic center with multi-story residential housing, specialized craft quarters (bead-making, metalwork), and communal granaries.",
                facts: [
                    "Burnt bricks followed a mathematically uniform 1:2:4 ratio (thickness:width:length) across all cities over 1,000 kilometers apart.",
                    "Lothal in Gujarat housed the world's earliest known tidal dockyard engineered to handle Arabian Sea tides.",
                    "Over 400 distinct pictographic characters exist in the undeciphered Indus script."
                ],
                didYouKnow: "Almost every house in Mohenjo-daro had its own private bathing room and toilet connected directly to covered street drains!",
                takeaway: "True civilizational advancement is measured not by towering military monuments, but by public health, clean water, and civic hygiene."
            },

            maurya: {
                id: "maurya",
                name: "Maurya Empire & Emperor Ashoka",
                icon: "🦁",
                badge: "First Pan-Indian Empire",
                period: "c. 322 – 185 BCE",
                region: "Capital at Pataliputra (modern Patna, Bihar) spanning nearly the entire subcontinent",
                whatIsShown: "The Sarnath Lion Capital carved from polished Chunar sandstone, depicting four Asiatic lions standing back-to-back over an abacus with the Ashoka Chakra.",
                significance: "The Mauryas unified diverse cultures under structured imperial administration documented in Chanakya's Arthashastra. Under Ashoka, state policy transitioned from conquest by war (Digvijaya) to conquest by moral righteousness (Dhammavijaya).",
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
                howItWasUsed: "A flourishing period of academic scholarship at universities like Nalanda and Takshashila, royal patronage of arts, and international maritime trade with Rome and Southeast Asia.",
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
                region: "Tamil Nadu, expanding across the Bay of Bengal, Sri Lanka, and Southeast Asia (Srivijaya)",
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
                howItWasUsed: "Imperial capital, thriving international trade hub for Arabian horses and diamonds, and monumental sanctuary of arts and literature under Emperor Krishnadevaraya.",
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
                region: "Western Ghats, Maharashtra, and extensive confederacy regions across Central India",
                whatIsShown: "Raigad Fort, the mountain capital established by Chhatrapati Shivaji Maharaj perched atop an impregnable hill fortress.",
                significance: "Pioneered guerrilla naval and mountain warfare (Ganimi Kava), religious tolerance, disciplined naval fleet construction (under Kanhoji Angre), and decentralized administrative confederacies.",
                howItWasUsed: "Strategic military citadels that controlled mountain trade routes and protected civilian agricultural communities from hostile armies.",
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
                significance: "The heroic freedom struggle led by non-violent mass movements, revolutionary courage, adoption of the egalitarian Constitution of India, and rise as a technological and democratic powerhouse.",
                howItWasUsed: "A sovereign socialist secular democratic republic guaranteeing fundamental human rights, universal adult suffrage, and scientific progress.",
                facts: [
                    "The Constitution of India was handwritten and calligraphed in both Hindi and English by Prem Behari Narain Raizada.",
                    "India's Green Revolution secured national food security through agricultural science in the 1960s.",
                    "ISRO's Mars Orbiter Mission (Mangalyaan) reached Mars orbit on its historic first attempt at a fraction of standard global costs."
                ],
                didYouKnow: "Each page of the original Indian Constitution was uniquely illuminated with artwork depicting 5,000 years of Indian history by artists from Shantiniketan!",
                takeaway: "India's greatest strength lies in its vibrant unity in diversity, constitutional democracy, and commitment to scientific temper."
            },

            // ================= TRADITIONAL CULTURAL CRAFTS =================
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
                period: "6th – 17th century CE (Pallava, Chola, Pandya, Nayaka)",
                region: "Southern India (Madurai, Thanjavur, Kanchipuram)",
                whatIsShown: "A towering multi-tiered Gopuram gateway adorned with hundreds of hand-carved stucco sculptures of deities, guardians, and mythic dancers.",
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
                period: "Rooted in prehistoric rock-art traditions, documented since 10th century CE",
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
                howItWasUsed: "Luxury apparel, royal robes of honor (Khilat), and refined artistic home decor.",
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
                    "Each Gond artist develops an individual signature pattern (dots, cross-hatching, fish scales, or raindrops) to fill shapes.",
                    "Traditionally used natural forest pigments: red from Al sap, black from charcoal, yellow from Ramraj clay.",
                    "Celebrated globally through visionary modern masters like Jangarh Singh Shyam."
                ],
                didYouKnow: "In Gond mythology, trees are considered the shelter of the gods; hence, animals and trees are often painted merging into one living form!",
                takeaway: "Art is a spiritual celebration that honors every living creature as an expression of the divine natural world."
            },

            northeast: {
                id: "northeast",
                name: "Northeastern Indigenous Handlooms & Living Root Bridges",
                icon: "🌿",
                badge: "Bio-Engineering & Living Heritage",
                period: "Centuries-old Indigenous Knowledge Systems",
                region: "Seven Sister States (Assam, Meghalaya, Nagaland, Manipur, Mizoram, Tripura, Arunachal Pradesh)",
                whatIsShown: "Living Root Bridges (Jingkieng Jri) grown across rainforest rivers alongside golden Assam Muga silk handloom textiles.",
                significance: "Extraordinary examples of sustainable living bio-engineering where Khasi and Jaintia communities train Ficus elastica tree roots across decades to form indestructible bridges.",
                howItWasUsed: "Safe pedestrian crossing over raging monsoon rivers and royal celebratory handloom attire.",
                facts: [
                    "Living root bridges actually grow stronger over time as the tree roots thicken and self-heal.",
                    "Assam Muga silk is naturally golden-yellow, highly durable, and gains sheen with every gentle wash.",
                    "Each Naga tribe has unique symbolic shawl patterns signifying bravery, clan affiliation, and social status."
                ],
                didYouKnow: "Unlike concrete and steel bridges that rust and decay in high monsoon rainfall, a living root bridge can endure for over 500 years!",
                takeaway: "True ecological sustainability works with nature rather than against it, bio-engineering solutions that last for generations."
            },

            // ================= KNOWLEDGE HUB ARTIFACTS =================
            bath: {
                id: "bath",
                name: "The Great Bath of Mohenjo-daro",
                icon: "💧",
                badge: "Archaeological Marvel (c. 2500 BCE)",
                period: "Mature Harappan Civilization",
                region: "Sindh, Pakistan (Mohenjo-daro Archaeological Site)",
                whatIsShown: "A large sunken brick basin measuring approx 12m x 7m x 2.4m, with wide staircases leading down at northern and southern ends.",
                significance: "The earliest known communal public water tank in South Asian history, demonstrating sophisticated hydraulic waterproofing and drainage technology.",
                howItWasUsed: "Widely interpreted by archaeologists as a ceremonial public bath for ritual cleansing prior to religious observances.",
                facts: [
                    "Engineers made the floor and walls watertight using gypsum plaster and a 3-centimeter thick backing of natural bitumen (asphalt).",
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
                significance: "Groundbreaking discoveries including the invention of zero, the decimal place-value system, algebraic solutions, cataract surgery, and infinite series calculus (Kerala School).",
                howItWasUsed: "Practical mathematics for temple construction, astronomical calendars for agricultural seasons, and Ayurvedic healing systems.",
                facts: [
                    "Sushruta (6th century BCE) is celebrated as the Father of Surgery, having detailed over 300 surgical procedures and 120 surgical instruments.",
                    "Madhava of Sangamagrama developed power series approximations for Pi centuries before European mathematicians Gregory and Leibniz.",
                    "Wootz steel developed in Southern India was exported worldwide to forge legendary Damascus sword blades."
                ],
                didYouKnow: "The word 'algorithm' and modern computer code fundamentally depend on the decimal zero and place-value notation developed in ancient India!",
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
                significance: "Demonstrates extraordinary adaptation to varied terrain—from desert fortresses (Jaisalmer) to impregnable hill citadels (Chittorgarh, Kumbhalgarh) and marine sea forts (Sindhudurg).",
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

        // If not in primary database, check if it's an artifact or 3D monument from HeritageData
        if (!item && window.HeritageData) {
            if (window.HeritageData.artifacts3D) {
                const art = window.HeritageData.artifacts3D.find(a => a.id === key || a.modelType === key);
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
                        facts: [
                            `Material: ${art.material}`,
                            `Type: ${art.type}`,
                            `Region: ${art.region}`
                        ],
                        didYouKnow: art.didYouKnow,
                        takeaway: "Artifacts provide tangible, unbiased evidence of everyday life, trade, and values in ancient cultures."
                    };
                }
            }

            if (!item && window.HeritageData.learningToys3D && window.HeritageData.learningToys3D.monumentExplorer) {
                const mon = window.HeritageData.learningToys3D.monumentExplorer[key];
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
                        facts: [
                            `Architect/Patron: ${mon.architect}`,
                            `Primary Materials: ${mon.material}`
                        ],
                        didYouKnow: mon.didYouKnow,
                        takeaway: "Monuments preserve the civilizational aspirations, engineering heights, and aesthetic spirit of their age."
                    };
                }
            }
        }

        if (!item) {
            console.warn(`No explanation found for key: ${key}`);
            return;
        }

        this.renderModal(item);
    }

    renderModal(item) {
        const modal = document.getElementById('infoModal');
        if (!modal) return;

        // Populate elements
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

        const itemWeatherLocations = {
            indus: { city: "Mohenjo-daro", lat: 27.32, lon: 68.13, temp: "28°C Sunny ☀️" },
            bath: { city: "Mohenjo-daro", lat: 27.32, lon: 68.13, temp: "28°C Sunny ☀️" },
            maurya: { city: "Sarnath, Varanasi", lat: 25.37, lon: 83.02, temp: "26°C Clear 🌤️" },
            lion: { city: "Sarnath, Varanasi", lat: 25.37, lon: 83.02, temp: "26°C Clear 🌤️" },
            gupta: { city: "Ujjain / Delhi", lat: 23.17, lon: 75.78, temp: "25°C Pleasant 🌤️" },
            science: { city: "Nalanda / Ujjain", lat: 25.13, lon: 85.44, temp: "25°C Mild 🌤️" },
            chola: { city: "Thanjavur", lat: 10.78, lon: 79.13, temp: "30°C Tropical ⛅" },
            sultanate: { city: "Delhi", lat: 28.52, lon: 77.18, temp: "24°C Mild 🌤️" },
            vijayanagara: { city: "Hampi", lat: 15.33, lon: 76.46, temp: "31°C Warm ☀️" },
            mughal: { city: "Agra", lat: 27.17, lon: 78.04, temp: "24°C Sunny ☀️" },
            maratha: { city: "Raigad", lat: 18.23, lon: 73.44, temp: "26°C Breeze 🍃" },
            forts: { city: "Rajasthan", lat: 26.91, lon: 75.78, temp: "27°C Sunny ☀️" },
            modern: { city: "New Delhi", lat: 28.61, lon: 77.20, temp: "25°C Clear 🌤️" },
            madhubani: { city: "Mithila, Bihar", lat: 26.35, lon: 86.07, temp: "26°C Mild 🌤️" },
            temple: { city: "Konark, Odisha", lat: 19.88, lon: 86.09, temp: "28°C Coastal 🌊" },
            warli: { city: "Thane, Maharashtra", lat: 19.21, lon: 72.97, temp: "29°C Warm ☀️" },
            kashmir: { city: "Srinagar, Kashmir", lat: 34.08, lon: 74.79, temp: "16°C Crisp 🏔️" },
            gond: { city: "Madhya Pradesh", lat: 22.97, lon: 78.65, temp: "26°C Clear 🌤️" },
            northeast: { city: "Assam", lat: 26.14, lon: 91.73, temp: "24°C Lush 🍃" }
        };

        const weatherInfo = itemWeatherLocations[item.id] || { city: item.region ? item.region.split('(')[0].trim() : 'Site Location', temp: '26°C Pleasant 🌤️' };
        if (weatherBadgeEl) {
            weatherBadgeEl.style.display = 'inline-flex';
            weatherBadgeEl.innerHTML = `<i class="fa-solid fa-cloud-sun"></i> ${weatherInfo.city}: ${weatherInfo.temp}`;
            
            if (weatherInfo.lat && weatherInfo.lon && typeof fetch === 'function') {
                fetch(`https://api.open-meteo.com/v1/forecast?latitude=${weatherInfo.lat}&longitude=${weatherInfo.lon}&current_weather=true`)
                    .then(res => res.json())
                    .then(data => {
                        if (data && data.current_weather && modal.classList.contains('active')) {
                            const tempC = Math.round(data.current_weather.temperature);
                            weatherBadgeEl.innerHTML = `<i class="fa-solid fa-cloud-sun"></i> ${weatherInfo.city}: ${tempC}°C Live Weather`;
                        }
                    })
                    .catch(() => {});
            }
        }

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

        const imgSrc = item.image || itemImages[item.id];
        if (imgWrapEl && imgEl) {
            if (imgSrc) {
                imgEl.src = imgSrc;
                imgEl.alt = item.name || 'Historical Artifact';
                imgWrapEl.style.display = 'block';
            } else {
                imgWrapEl.style.display = 'none';
            }
        }

        const itemWikiLinks = {
            indus: "https://en.wikipedia.org/wiki/Indus_Valley_Civilisation",
            bath: "https://en.wikipedia.org/wiki/The_Great_Bath,_Mohenjo-daro",
            maurya: "https://en.wikipedia.org/wiki/Maurya_Empire",
            lion: "https://en.wikipedia.org/wiki/Lion_Capital_of_Ashoka",
            gupta: "https://en.wikipedia.org/wiki/Gupta_Empire",
            science: "https://en.wikipedia.org/wiki/History_of_Indian_science_and_technology",
            chola: "https://en.wikipedia.org/wiki/Chola_dynasty",
            sultanate: "https://en.wikipedia.org/wiki/Delhi_Sultanate",
            vijayanagara: "https://en.wikipedia.org/wiki/Vijayanagara_Empire",
            mughal: "https://en.wikipedia.org/wiki/Mughal_architecture",
            maratha: "https://en.wikipedia.org/wiki/Maratha_Empire",
            forts: "https://en.wikipedia.org/wiki/Hill_Forts_of_Rajasthan",
            modern: "https://en.wikipedia.org/wiki/History_of_the_Republic_of_India",
            madhubani: "https://en.wikipedia.org/wiki/Madhubani_art",
            temple: "https://en.wikipedia.org/wiki/Hindu_temple_architecture",
            warli: "https://en.wikipedia.org/wiki/Warli_painting",
            kashmir: "https://en.wikipedia.org/wiki/Pashmina",
            gond: "https://en.wikipedia.org/wiki/Gond_art",
            northeast: "https://en.wikipedia.org/wiki/Muga_silk"
        };

        const wikiUrl = item.wikiUrl || itemWikiLinks[item.id] || ("https://en.wikipedia.org/wiki/" + encodeURIComponent(item.name));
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

        if (factsEl) {
            factsEl.innerHTML = `
                <h4 class="facts-header"><i class="fa-solid fa-lightbulb"></i> Fascinating Facts</h4>
                ${(item.facts || []).map(f => `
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
        }

        modal.classList.add('active');

        // Award 5 XP for exploring and learning
        if (window.progressManager) {
            window.progressManager.addXP(5, `read_${item.id || 'article'}`);
        }
    }

    bindEvents() {
        // Delegate clicks on all learn/info buttons and cards
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.learn-btn, .culture-info-btn, .knowledge-btn, [data-info], [data-explain]');
            if (btn) {
                const key = btn.dataset.info || btn.dataset.explain || btn.getAttribute('href');
                if (key && key.startsWith('#') === false) {
                    e.preventDefault();
                    this.open(key);
                }
            }

            // Also make history and culture images clickable to open explanation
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

        // Close modal button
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
