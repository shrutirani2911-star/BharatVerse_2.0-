/**
 * ============================================================================
 * CHRONICLES: MASTER HUB & MULTI-ERA NAVIGATION ARCHITECTURE
 * "Explore History. Experience Civilization."
 * ============================================================================
 * Coordinates:
 * - Navbar 3D Dropdown with 3 Core Sections (Ancient, Medieval, Modern)
 * - 11 Historical Chronicles Selection & Instant 3D Launch
 * - Strict Preservation of Preexisting Indus Valley 3D Game
 * - Integration of Chola Power 12-District 3D Simulation
 * - Multi-Era 3D Engine Launcher (Maurya, Gupta, Delhi, Mughal, Vijayanagara, Maratha, Foreign, 1857, Gandhi)
 * - Bilingual Guider ("Margdarshak") synchronization (English & Hindi)
 * - Cinematic Fullscreen Hub Modal & State Management
 */

class ChroniclesAudioSystem {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.masterVolume = 0.8;
        this.sfxVolume = 0.8;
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

    playTone(freq, type = 'sine', duration = 0.3, volume = 0.4, delay = 0) {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx) return;

        try {
            const startTime = this.ctx.currentTime + delay;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, startTime);

            gain.gain.setValueAtTime(volume * this.sfxVolume * this.masterVolume, startTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(startTime);
            osc.stop(startTime + duration);
        } catch (e) { }
    }

    playTempleBell() {
        if (this.isMuted) return;
        const fundamentals = [440, 880, 1320, 1760];
        fundamentals.forEach((freq, idx) => {
            const duration = 2.5 - idx * 0.4;
            const vol = (0.3 / (idx + 1)) * this.sfxVolume * this.masterVolume;
            this.playTone(freq, 'sine', duration, vol);
        });
    }

    playClick() {
        this.playTone(600, 'sine', 0.06, 0.2);
    }

    playDiscovery() {
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
            this.playTone(freq, 'triangle', 0.35, 0.25, i * 0.08);
        });
    }
}

class ChroniclesSaveSystem {
    constructor() {
        this.storageKey = 'chronicles_bharat_v2';
        this.data = this.load();
    }

    getDefaults() {
        return {
            exploredDistricts: {},
            discoveredKnowledge: {},
            completedQuests: {},
            lastPlayedEra: 'indus',
            lang: 'en'
        };
    }

    load() {
        try {
            const raw = localStorage.getItem(this.storageKey);
            return raw ? { ...this.getDefaults(), ...JSON.parse(raw) } : this.getDefaults();
        } catch (e) {
            return this.getDefaults();
        }
    }

    save() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.data));
        } catch (e) { }
    }

    unlockAchievement(achieveId) {
        if (!this.data.achievements) this.data.achievements = {};
        if (!this.data.achievements[achieveId]) {
            this.data.achievements[achieveId] = Date.now();
            this.save();
            return true;
        }
        return false;
    }

    markDistrictExplored(districtId) {
        if (!this.data.exploredDistricts) this.data.exploredDistricts = {};
        if (!this.data.exploredDistricts[districtId]) {
            this.data.exploredDistricts[districtId] = Date.now();
            this.save();
            return true;
        }
        return false;
    }

    markKnowledgeUnlocked(knowledgeId) {
        if (!this.data.discoveredKnowledge) this.data.discoveredKnowledge = {};
        if (!this.data.discoveredKnowledge[knowledgeId]) {
            this.data.discoveredKnowledge[knowledgeId] = Date.now();
            this.save();
            return true;
        }
        return false;
    }

    getExplorationPercent() {
        const total = 12;
        const explored = Object.keys(this.data.exploredDistricts || {}).length;
        return Math.min(100, Math.round((explored / total) * 100));
    }
}

class ChroniclesHub {
    constructor() {
        this.audio = new ChroniclesAudioSystem();
        this.save = new ChroniclesSaveSystem();
        this.currentActiveModule = null; // 'indus' | 'chola' | 'era3d' | null
        this.isInitialized = false;
        this.currentDropdownTab = 'ancient'; // 'ancient' | 'medieval' | 'modern'
        this.selectedLang = this.save.data.lang || 'en';
    }

    init() {
        if (this.isInitialized) return;
        this.isInitialized = true;

        this.bindNavbarDropdown();
        this.bindGlobalTriggers();
        this.injectBackButtonsToIndusValley();
        this.injectBilingualGuiderToIndusValley();
    }

    // 1. NAVBAR DROPDOWN BINDINGS & INTERACTIONS
    bindNavbarDropdown() {
        const navBtn = document.getElementById('openChroniclesNavBtn');
        const dropdown = document.getElementById('chroniclesNavDropdown');
        const container = document.getElementById('chroniclesNavContainer');

        if (!navBtn || !dropdown) return;

        // Toggle dropdown on button click
        navBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.audio.init();
            this.audio.playClick();
            const isOpen = dropdown.classList.contains('active');
            this.toggleNavbarDropdown(!isOpen);
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (container && !container.contains(e.target)) {
                this.toggleNavbarDropdown(false);
            }
        });

        // Prevent clicks inside dropdown from closing it prematurely
        dropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        // Era Tab Switchers in Dropdown (Ancient, Medieval, Modern)
        const tabs = dropdown.querySelectorAll('.chronicles-drop-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const targetEra = tab.getAttribute('data-era');
                this.switchDropdownTab(targetEra);
            });
        });

        // Option Cards inside Dropdown (The 11 chronicles)
        const optionBtns = dropdown.querySelectorAll('.chronicles-drop-option');
        optionBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const eraKey = btn.getAttribute('data-era-key');
                const subKey = btn.getAttribute('data-sub-key');
                this.toggleNavbarDropdown(false);
                this.launchChronicle(eraKey, subKey);
            });
        });

        // Language Toggle in Dropdown
        const langBtn = document.getElementById('chroniclesDropLangBtn');
        if (langBtn) {
            langBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleGlobalLanguage();
            });
        }

        // Hub Portal Trigger from Dropdown
        const openHubBtn = document.getElementById('chroniclesDropOpenHubBtn');
        if (openHubBtn) {
            openHubBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleNavbarDropdown(false);
                this.openMainMenu();
            });
        }

        // 3D Toy Runner from Dropdown Banner
        const toyBannerBtn = document.getElementById('chroniclesDropToyBannerBtn');
        if (toyBannerBtn) {
            toyBannerBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleNavbarDropdown(false);
                if (window.bharatRunnerGame) {
                    window.bharatRunnerGame.start();
                }
            });
        }
    }

    toggleNavbarDropdown(open) {
        const dropdown = document.getElementById('chroniclesNavDropdown');
        const navBtn = document.getElementById('openChroniclesNavBtn');
        if (!dropdown) return;

        if (open) {
            dropdown.classList.add('active');
            if (navBtn) navBtn.classList.add('active');
        } else {
            dropdown.classList.remove('active');
            if (navBtn) navBtn.classList.remove('active');
        }
    }

    switchDropdownTab(eraName) {
        this.currentDropdownTab = eraName;
        this.audio.playClick();

        const dropdown = document.getElementById('chroniclesNavDropdown');
        if (!dropdown) return;

        // Update active tab buttons
        dropdown.querySelectorAll('.chronicles-drop-tab').forEach(tab => {
            tab.classList.toggle('active', tab.getAttribute('data-era') === eraName);
        });

        // Update active content panels
        dropdown.querySelectorAll('.chronicles-drop-panel').forEach(panel => {
            panel.classList.toggle('active', panel.getAttribute('data-panel') === eraName);
        });
    }

    toggleGlobalLanguage() {
        this.selectedLang = this.selectedLang === 'en' ? 'hi' : 'en';
        this.save.data.lang = this.selectedLang;
        this.save.save();
        try {
            localStorage.setItem('chronicles_lang_pref', this.selectedLang);
        } catch (e) { }

        this.updateGlobalLanguageUI();
        if (window.chroniclesEra3D && window.chroniclesEra3D.isActive) {
            window.chroniclesEra3D.lang = this.selectedLang;
            window.chroniclesEra3D.updateLanguageUI();
            if (window.chroniclesEra3D.currentActiveVisual) {
                window.chroniclesEra3D.openGuiderForVisual(window.chroniclesEra3D.currentActiveVisual);
            }
        }
        if (window.chroniclesOfBharat && window.chroniclesOfBharat.isActive) {
            window.chroniclesOfBharat.setLanguage(this.selectedLang);
        }
        if (window.cholaGame && window.cholaGame.isActive) {
            window.cholaGame.setLanguage(this.selectedLang);
        }
    }

    updateGlobalLanguageUI() {
        const isHi = this.selectedLang === 'hi';
        const langBtn = document.getElementById('chroniclesDropLangBtn');
        if (langBtn) {
            langBtn.innerHTML = `<i class="fa-solid fa-language"></i> ${isHi ? 'English' : 'हिन्दी'}`;
        }

        // Update bilingual labels inside dropdown
        document.querySelectorAll('[data-en][data-hi]').forEach(el => {
            el.textContent = isHi ? el.getAttribute('data-hi') : el.getAttribute('data-en');
        });
    }

    // 2. MASTER CHRONICLE LAUNCH ROUTER
    launchChronicle(eraKey, subKey) {
        this.audio.playTempleBell();
        this.closeAllModals();

        // Save last played
        this.save.data.lastPlayedEra = `${eraKey}_${subKey}`;
        this.save.save();

        if (eraKey === 'ancient') {
            if (subKey === 'indus') {
                // Strictly preexisting Indus Valley 3D Game without alterations
                this.launchAncientIndus();
            } else if (subKey === 'maurya') {
                this.launchEra3D('maurya');
            } else if (subKey === 'gupta') {
                this.launchEra3D('gupta');
            }
        } else if (eraKey === 'medieval') {
            if (subKey === 'chola') {
                this.launchCholaPower();
            } else if (subKey === 'delhi_sultanate') {
                this.launchEra3D('delhi_sultanate');
            } else if (subKey === 'mughal') {
                this.launchEra3D('mughal');
            } else if (subKey === 'vijayanagara') {
                this.launchEra3D('vijayanagara');
            } else if (subKey === 'maratha') {
                this.launchEra3D('maratha');
            }
        } else if (eraKey === 'modern') {
            if (subKey === 'foreign_companies') {
                this.launchEra3D('foreign_companies');
            } else if (subKey === 'revolt_1857') {
                this.launchEra3D('revolt_1857');
            } else if (subKey === 'gandhi') {
                this.launchEra3D('gandhi');
            }
        }
    }

    // Launch Preexisting Indus Valley 3D Game
    launchAncientIndus() {
        this.currentActiveModule = 'indus';
        if (window.chroniclesOfBharat) {
            window.chroniclesOfBharat.start(this.selectedLang);
        } else if (window.indusGame) {
            window.indusGame.start();
        } else {
            if (window.showToast) window.showToast('Launching Indus Valley 3D Game...');
        }
    }

    // Launch Chola Power 3D Game (12 districts)
    launchCholaPower() {
        this.currentActiveModule = 'chola';
        if (window.cholaGame) {
            window.cholaGame.start();
        } else {
            console.error('CholaGame engine not loaded.');
            if (window.showToast) window.showToast('Loading Chola Power 3D World...');
        }
    }

    // Launch Multi-Era 3D Interactive World with Controllable Character & Guider
    launchEra3D(eraId) {
        this.currentActiveModule = 'era3d';
        if (window.chroniclesEra3D) {
            window.chroniclesEra3D.launchEra(eraId, this.selectedLang);
        } else {
            console.error('ChroniclesEra3D engine not loaded.');
        }
    }

    // Inject "Back to Eras" button into Indus Valley Game topbar
    injectBackButtonsToIndusValley() {
        const indusTopbar = document.querySelector('.chronicles-topbar .chronicles-actions');
        if (indusTopbar && !document.getElementById('indusBackToErasBtn')) {
            const backBtn = document.createElement('button');
            backBtn.id = 'indusBackToErasBtn';
            backBtn.className = 'chronicles-btn-back-eras';
            backBtn.innerHTML = '<i class="fa-solid fa-compass"></i> Eras Menu';
            backBtn.title = 'Return to Chronicles Era Selection';
            backBtn.onclick = () => {
                this.audio.playClick();
                if (window.chroniclesOfBharat && window.chroniclesOfBharat.isActive) {
                    window.chroniclesOfBharat.stop();
                }
                this.currentActiveModule = null;
                this.openMainMenu();
            };
            indusTopbar.insertBefore(backBtn, indusTopbar.firstChild);
        }
    }

    // Clean up any legacy guider overlay
    injectBilingualGuiderToIndusValley() {
        const existing = document.getElementById('indusBilingualGuiderOverlay');
        if (existing) existing.remove();
    }

    // Bind triggers on existing website (Hero button, World button, Grid card)
    bindGlobalTriggers() {
        const openMainHub = (e) => {
            if (e) e.preventDefault();
            this.audio.init();
            this.audio.playClick();
            this.openMainMenu();
        };

        const heroBtn = document.getElementById('heroChroniclesBtn');
        if (heroBtn) heroBtn.onclick = openMainHub;

        const worldBtn = document.getElementById('openChroniclesWorldBtn');
        if (worldBtn) worldBtn.onclick = openMainHub;

        const gridBtn = document.getElementById('gridChroniclesBtn');
        if (gridBtn) gridBtn.onclick = openMainHub;
    }

    // 3. CINEMATIC FULLSCREEN MODAL HUB
    openMainMenu() {
        this.closeAllModals();
        this.toggleNavbarDropdown(false);
        const menu = document.getElementById('chroniclesMainMenuModal');
        if (menu) {
            menu.classList.add('active');
        }
    }

    closeMainMenu() {
        const menu = document.getElementById('chroniclesMainMenuModal');
        if (menu) menu.classList.remove('active');
    }

    openEraModal(eraType) {
        this.closeAllModals();
        const modal = document.getElementById('chroniclesEraModal');
        if (modal) {
            modal.classList.add('active');
            // Filter cards inside era modal based on eraType
            this.renderEraModalCards(eraType);
        }
    }

    renderEraModalCards(eraType) {
        const container = document.getElementById('chroniclesEraModalCards');
        if (!container) return;

        const isHi = this.selectedLang === 'hi';
        let cards = [];

        if (eraType === 'ancient') {
            cards = [
                {
                    key: 'ancient', sub: 'indus',
                    badge: 'c. 2600 – 1900 BCE',
                    title: isHi ? 'सिंधु घाटी सभ्यता' : 'Indus Valley Civilization',
                    desc: isHi ? 'मोहनजोदड़ो, लोथल डॉकयार्ड और महान स्नानागार की 3D खुली दुनिया।' : 'Preexisting 3D open-world: Mohenjo-daro citadel, Lothal tidal port, Great Bath, artisans & relics.',
                    action: isHi ? '3D खेलें (मूल रूप में)' : 'Play 3D (Preexisting)'
                },
                {
                    key: 'ancient', sub: 'maurya',
                    badge: 'c. 322 – 185 BCE',
                    title: isHi ? 'मौर्य साम्राज्य' : 'Maurya Empire',
                    desc: isHi ? 'अशोक सिंह स्तंभ, सांची का महान स्तूप, पाटलिपुत्र राजसभा और धम्म शिलालेख।' : 'Monolithic Ashoka Lion Capital, Great Sanchi Stupa, 80-pillar Pataliputra durbar & rock edicts.',
                    action: isHi ? '3D अन्वेषण करें' : 'Explore 3D'
                },
                {
                    key: 'ancient', sub: 'gupta',
                    badge: 'c. 320 – 550 CE',
                    title: isHi ? 'गुप्त काल एवं स्वर्ण युग' : 'Gupta Period & Golden Age',
                    desc: isHi ? 'नालंदा विश्वविद्यालय, जंग-रोधी लौह स्तंभ और आर्यभट की वेधशाला।' : 'Nalanda Mahavihara University, Rustless Iron Pillar, and Aryabhata celestial observatory.',
                    action: isHi ? '3D अन्वेषण करें' : 'Explore 3D'
                }
            ];
        } else if (eraType === 'medieval') {
            cards = [
                {
                    key: 'medieval', sub: 'chola',
                    badge: 'c. 850 – 1279 CE',
                    title: isHi ? 'चोल साम्राज्य' : 'Chola Power',
                    desc: isHi ? 'तंजावुर बृहदीश्वर मंदिर, 12 जिले, राजराज चोल दरबार, नौसेना और कांस्य शिल्प।' : 'Living 12-district civilization, 216-ft Brihadisvara Vimana, bluewater navy, and bronze casting.',
                    action: isHi ? '3D खेलें' : 'Enter 3D World'
                },
                {
                    key: 'medieval', sub: 'delhi_sultanate',
                    badge: 'c. 1206 – 1526 CE',
                    title: isHi ? 'दिल्ली सल्तनत' : 'Delhi Sultanate',
                    desc: isHi ? 'क़ुतुब मीनार की नक्काशीदार प्राचीर, अलाई दरवाज़ा और इंडो-इस्लामिक मेहराब।' : '72.5m Qutb Minar, Alai Darwaza scientific horseshoe arch, and sultanate court.',
                    action: isHi ? '3D अन्वेषण करें' : 'Explore 3D'
                },
                {
                    key: 'medieval', sub: 'mughal',
                    badge: 'c. 1526 – 1857 CE',
                    title: isHi ? 'मुगल साम्राज्य' : 'Mughal Empire',
                    desc: isHi ? 'दीवान-ए-ख़ास संगमरमर मंडप, चारबाग़ जल नहरें और मयूर सिंहासन।' : 'Diwan-i-Khas marble pavilion, symmetrical Charbagh water canals, and Peacock throne.',
                    action: isHi ? '3D अन्वेषण करें' : 'Explore 3D'
                },
                {
                    key: 'medieval', sub: 'vijayanagara',
                    badge: 'c. 1336 – 1646 CE',
                    title: isHi ? 'विजयनगर साम्राज्य' : 'Vijayanagara Empire',
                    desc: isHi ? 'हम्पी का एकाश्म रथ मंदिर, विरूपाक्ष गोपुरम और रत्न बाज़ार।' : 'Monolithic Hampi Stone Chariot, 50m Virupaksha Gopuram, and legendary diamond bazaar.',
                    action: isHi ? '3D अन्वेषण करें' : 'Explore 3D'
                },
                {
                    key: 'medieval', sub: 'maratha',
                    badge: 'c. 1674 – 1818 CE',
                    title: isHi ? 'मराठा साम्राज्य' : 'Maratha Power',
                    desc: isHi ? 'रायगढ़ दुर्ग की प्राचीर, केसरिया भगवा ध्वज, छत्रपति शिवाजी महाराज की राजमुद्रा।' : 'Impregnable Raigad Hill Fort, saffron Bhagwa Jhanda banner, Rajmudra, and hill cannons.',
                    action: isHi ? '3D अन्वेषण करें' : 'Explore 3D'
                }
            ];
        } else if (eraType === 'modern') {
            cards = [
                {
                    key: 'modern', sub: 'foreign_companies',
                    badge: 'c. 1600 – 1757 CE',
                    title: isHi ? 'यूरोपीय कंपनियों का आगमन' : 'Arrival of Foreign Companies',
                    desc: isHi ? 'यूरोपीय 3-मस्तूलों वाला व्यापारिक जहाज, सूरत बंदरगाह और मसाला व्यापार गोदाम।' : 'European 3-masted ocean galleon, Surat port quay, spice warehouses, and silk trade.',
                    action: isHi ? '3D अन्वेषण करें' : 'Explore 3D'
                },
                {
                    key: 'modern', sub: 'revolt_1857',
                    badge: '1857 – 1858 CE',
                    title: isHi ? '1857 का प्रथम स्वतंत्रता संग्राम' : '1857 Revolt',
                    desc: isHi ? 'ऐतिहासिक प्राचीर, चर्बी वाले कारतूस, वीरांगना रानी लक्ष्मीबाई और स्वतंत्रता घोषणा।' : 'Historic city barricades, Enfield cartridges, Rani Lakshmibai of Jhansi, and freedom struggle.',
                    action: isHi ? '3D अन्वेषण करें' : 'Explore 3D'
                },
                {
                    key: 'modern', sub: 'gandhi',
                    badge: '1915 – 1947 CE',
                    title: isHi ? 'गांधी युग एवं स्वतंत्रता संग्राम' : "Gandhi's Era",
                    desc: isHi ? 'साबरमती आश्रम, घूमता हुआ लकड़ी का चरखा, दांडी नमक सत्याग्रह और अहिंसक आंदोलन।' : 'Sabarmati Ashram, working 3D rotating wooden Charkha, and Dandi salt march milestones.',
                    action: isHi ? '3D अन्वेषण करें' : 'Explore 3D'
                }
            ];
        }

        container.innerHTML = cards.map(c => `
            <div class="chronicles-era-card" data-era-key="${c.key}" data-sub-key="${c.sub}">
                <span class="era-badge-pill">${c.badge}</span>
                <h3>${c.title}</h3>
                <p>${c.desc}</p>
                <div class="era-card-cta">
                    <span>${c.action}</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.chronicles-era-card').forEach(card => {
            card.onclick = () => {
                const eraKey = card.getAttribute('data-era-key');
                const subKey = card.getAttribute('data-sub-key');
                this.launchChronicle(eraKey, subKey);
            };
        });
    }

    closeAllModals() {
        if (window.chroniclesEra3D && window.chroniclesEra3D.isActive) {
            window.chroniclesEra3D.exit();
        }
        if (window.cholaGame && window.cholaGame.isActive) {
            window.cholaGame.stop();
        }
        if (window.chroniclesOfBharat && window.chroniclesOfBharat.isActive) {
            window.chroniclesOfBharat.stop();
        }
        const modals = document.querySelectorAll(
            '#chroniclesMainMenuModal, #chroniclesEraModal, #chroniclesMedievalModal, #chroniclesEraViewerModal, #cholaGameModal, #chroniclesGameModal'
        );
        modals.forEach(m => m.classList.remove('active'));
    }
}

// Global Singleton Instance
if (typeof window !== 'undefined') {
    window.chroniclesHub = new ChroniclesHub();
    document.addEventListener('DOMContentLoaded', () => {
        window.chroniclesHub.init();
    });
}
