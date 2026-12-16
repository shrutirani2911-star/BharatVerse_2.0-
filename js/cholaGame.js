/**
 * ============================================================================
 * CHRONICLES OF BHARAT: CHOLA POWER 3D GAME ENGINE
 * Full-Featured Interactive 3D Historical Simulation & Educational Gameplay
 * Includes Solid Object Physics Collision, Human Character Avatar, and Bilingual Guider
 * ============================================================================
 */

const CholaGuiderKnowledge = {
    persona: {
        en: {
            name: "Acharya Margdarshak",
            title: "3D Historical Guide • Chola Empire",
            intro: "Vanakkam, Explorer! I am your historical guide to the Chola Empire (c. 1010 CE). As you explore Thanjavur and the Kaveri delta, I will narrate the architectural marvels, naval supremacy, and royal legacy of this glorious civilization.",
            nearPrompt: "Press [E] or click to hear the guide explain this landmark.",
            playVoice: "Listen Narration",
            pauseVoice: "Pause Narration",
            replayVoice: "Replay Narration",
            switchLang: "भाषा बदलें (Hindi)",
            callBtn: "Guide"
        },
        hi: {
            name: "आचार्य मार्गदर्शक",
            title: "3D इतिहास मार्गदर्शक • चोल साम्राज्य",
            intro: "வணக்கம் (वणक्कम), अन्वेषक! मैं चोल साम्राज्य (लगभग 1010 ईस्वी) का आपका ऐतिहासिक मार्गदर्शक हूँ। तंजावुर और कावेरी डेल्टा में विचरण करते हुए मैं आपको यहाँ के अद्वितीय मंदिरों, नौसैनिक विजयों और चोल इतिहास के रहस्यों से परिचित कराऊँगा।",
            nearPrompt: "[E] दबाएं या इस ऐतिहासिक स्थल का विवरण सुनने के लिए क्लिक करें।",
            playVoice: "विवरण सुनें",
            pauseVoice: "रोकें",
            replayVoice: "पुनः सुनें",
            switchLang: "Switch to English",
            callBtn: "मार्गदर्शक"
        }
    },
    landmarks: {
        "temple": {
            title_en: "Peruvudaiyar Kovil (Brihadeeswarar Vimana)",
            title_hi: "बृहदीश्वर मंदिर (पेरुवुदैयार कोविल विमान)",
            district_en: "Great Temple Complex • Consecrated 1010 CE",
            district_hi: "महान मंदिर परिसर • प्रतिष्ठापन 1010 ईस्वी",
            summary_en: "A monumental 216-foot pyramidal granite vimana constructed without mortar, capped by an 80-tonne monolithic stone dome.",
            summary_hi: "द्रविड़ स्थापत्यकला का सर्वोच्च शिखर: 216 फीट ऊंचा ग्रेनाइट का पिरामिडनुमा विमान, जिसके शीर्ष पर बिना गारे के 80 टन का एकाश्म पत्थर स्थापित है।",
            history_en: "Consecrated by Emperor Rajaraja Chola I in 1010 CE, the Brihadeeswarar Temple in Thanjavur is a UNESCO World Heritage marvel. Over 130,000 tonnes of granite were transported across the alluvial Kaveri delta where no stone quarries existed naturally. An inclined earthen ramp stretching over 6 kilometers from Sarapallam was used by elephants and rollers to haul the 80-tonne Kumbam capstone to the tower summit.",
            history_hi: "सम्राट राजराज चोल प्रथम द्वारा 1010 ईस्वी में निर्मित यह मंदिर वास्तुकला का अनुपम चमत्कार है। कावेरी डेल्टा में प्राकृतिक पत्थर न होने के बावजूद 60 किमी दूर से 1.3 लाख टन ग्रेनाइट लाया गया। इसके 80 टन वजनी गुंबद (कुंभम) को 66 मीटर ऊंचे शिखर पर चढ़ाने के लिए सारापल्लम गांव से 6 किलोमीटर लंबा मिट्टी का ढलानदार रैंप बनाया गया था।",
            fact_en: "Detailed Tamil inscriptions on the plinths record the exact names, wages, and land grants of 400 temple dancers, 212 musicians, and every accountant!",
            fact_hi: "मंदिर की दीवारों पर तमिल अभिलेखों में 400 नर्तकियों, संगीतकारों और वास्तुकारों के नाम और वेतन का पूरा ब्यौरा आज भी पत्थर पर सुरक्षित है!"
        },
        "palace": {
            title_en: "Royal Palace & Simhasana Durbar Hall",
            title_hi: "शाही चोल राजदरबार एवं सिंघासन",
            district_en: "Imperial Palace Quarter",
            district_hi: "शाही राजमहल परिसर",
            summary_en: "The imperial administrative epicenter where Emperor Rajaraja I convened his ministers and issued royal edicts across South India.",
            summary_hi: "चोल प्रशासन का सर्वोच्च केंद्र, जहाँ सम्राट राजराज प्रथम अपने मंत्रियों के साथ बैठक कर सम्पूर्ण दक्षिण भारत पर शासन के आदेश जारी करते थे।",
            history_en: "The Chola Durbar was structured around an efficient civil bureaucracy divided into Perundanam (senior nobility) and Sirudanam (junior officers). In 1001 CE, Rajaraja carried out a massive empire-wide revenue and land survey down to fractions of a coin. Decrees were drafted on palm-leaf scrolls (Olai) before being inscribed on stone.",
            history_hi: "चोल राजदरबार में 'पेरुंदनम' (वरिष्ठ अधिकारी) और 'सिरुंदनम' (कनिष्ठ अधिकारी) का सुव्यवस्थित प्रशासनिक ढाँचा था। वर्ष 1001 ईस्वी में राजराज ने पूरे साम्राज्य में भूमि और राजस्व का विस्तृत सर्वेक्षण करवाया था। सभी शाही आदेश पहले ताड़पत्रों पर लिखे जाते थे, फिर उन्हें शिलालेखों के रूप में पत्थरों पर उकेरा जाता था।",
            fact_en: "Every imperial decree began with the 'Meikeerthi' — an authentic poetic eulogy detailing all historical victories of the reign.",
            fact_hi: "प्रत्येक शाही आदेश की शुरुआत 'मेय्कीर्ति' नामक एक प्रामाणिक काव्य से होती थी, जिसमें सम्राट की ऐतिहासिक विजयों का कालानुक्रमिक विवरण होता था।"
        },
        "fortified": {
            title_en: "Citadel Bastion & Fortified Gate",
            title_hi: "नगर दुर्ग, परकोटा एवं मुख्य द्वार",
            district_en: "Fortified Citadel District",
            district_hi: "सैन्य दुर्ग एवं सुरक्षा प्राचीर",
            summary_en: "Double-walled stone fortifications with octagonal watchtowers, protecting the capital from western Chalukya and Pandya raids.",
            summary_hi: "दोहरी पत्थर की प्राचीर और अष्टकोणीय बुर्ज, जो पश्चिमी चालुक्य और पांड्य आक्रमणों से राजधानी की रक्षा करते थे।",
            history_en: "Chola imperial capitals were heavily fortified with inner brick-and-stone walls (Mathil) and broad defensive moats (Agazhi). Sentinels manned the watchtowers day and night, checking incoming trade caravans, pilgrim groups, and diplomatic envoys carrying royal seals.",
            history_hi: "चोल राजधानियों के चारों ओर पत्थर की विशाल प्राचीरें और गहरी खाइयाँ (अगड़ी) बनाई जाती थीं। सुरक्षा प्रहरी दिन-रात बुर्जों से निगरानी रखते थे और व्यापारिक कारवां एवं विदेशी दूतों के प्रवेश की जांच करते थे।",
            fact_en: "Signal fires and bronze gong relays along the Kaveri river banks could alert the capital of enemy troop movements within hours!",
            fact_hi: "कावेरी नदी के किनारे बने बुर्जों पर जलने वाली मशालों और कांस्य घंटों की मदद से शत्रु के आगमन की सूचना कुछ ही घंटों में राजधानी तक पहुँच जाती थी!"
        },
        "military": {
            title_en: "Imperial Army Encampment (Senai Mukam)",
            title_hi: "चोल सैन्य छावनी (सेनइ मुकम)",
            district_en: "Military Camp District",
            district_hi: "सैन्य शिविर एवं युद्धाभ्यास केंद्र",
            summary_en: "The barracks of the Chola armed forces, housing infantry, cavalry, elephant corps, and the sovereign's elite Velaikkara guards.",
            summary_hi: "चोल सेना की प्रमुख छावनी, जिसमें पदाति (पैदल सेना), अश्वारोही (घुड़सवार), गजसेना (हाथी) और सम्राट के अंगरक्षक तैनात रहते थे।",
            history_en: "Under Commander Senapathi Krishnan Raman, the Chola army maintained over 70 regiment divisions (Padai). The most feared division was the Velaikkarar — elite royal sworn bodyguards who pledged an oath of supreme fidelity to sacrifice their lives whenever the sovereign was threatened.",
            history_hi: "सेनापति कृष्णन रामन के नेतृत्व में चोल सेना में 70 से अधिक सैन्य रेजीमेंट (पडई) थीं। इनमें सबसे निष्ठावान 'वेलेइक्कारर' अंगरक्षक थे, जो राजा के प्राणों की रक्षा हेतु अपने जीवन का बलिदान देने की शपथ लेते थे।",
            fact_en: "Armoured war elephants were fitted with steel tusks and chainmail headplates, leading spearhead charges in battle!",
            fact_hi: "युद्ध हाथियों के दांतों पर नुकीले लोहे के खंजर और सिर पर लोहे की जिरहबख्तर बांधी जाती थी!"
        },
        "construction": {
            title_en: "Brihadeeswarar Quarry & Construction Zone",
            title_hi: "मंदिर निर्माण स्थल एवं उत्खनन क्षेत्र",
            district_en: "Temple Construction Zone",
            district_hi: "निर्माण कार्यशाला एवं पाषाण तकनीक",
            summary_en: "The historic staging site where master architect Kunjaramallan oversaw the mortarless interlocking granite masonry.",
            summary_hi: "ऐतिहासिक निर्माण स्थल जहाँ मुख्य वास्तुकार कुंजरमल्लन ने बिना सीमेंट-गारे के इंटरलॉकिंग पत्थरों से मंदिर का निर्माण करवाया।",
            history_en: "Master Sthapati Kunjaramallan Rajaraja Perunthachan utilized ancient Vastu Shastra and Dravidian stonecutting principles. Blocks were quarried using wooden wedges soaked in water: as the wood expanded in rock crevices, it split granite blocks with mirror-like flat surfaces.",
            history_hi: "मुख्य वास्तुकार कुंजरमल्लन ने प्राचीन वास्तुशास्त्र के अनुसार कार्य किया। पत्थरों को काटने के लिए दरारों में सूखी लकड़ी की खूंटियां ठोककर पानी डाला जाता था; लकड़ी के फूलने से पत्थर सीधी रेखा में टूट जाते थे।",
            fact_en: "Not a single drop of mortar or lime was used; the entire 66-meter temple is held together by pure gravity and tongue-and-groove joints!",
            fact_hi: "मंदिर के निर्माण में गारे या चूने का बिल्कुल प्रयोग नहीं हुआ; पूरा ढाँचा केवल इंटरलॉकिंग जोड़ों और गुरुत्वाकर्षण पर टिका है!"
        },
        "agriculture": {
            title_en: "Agricultural Village & Kudavolai Democratic Council",
            title_hi: "कृषि ग्राम एवं कुदावोलाई निर्वाचन प्रणाली",
            district_en: "Agricultural Delta District",
            district_hi: "कृषि एवं ग्रामीण स्वायत्तता",
            summary_en: "The birthplace of local democracy in India: village councils (Sabhas) elected by secret ballot through clay pots.",
            summary_hi: "भारत में स्थानीय लोकतंत्र का स्वर्णिम उदाहरण: मिट्टी के घड़े में ताड़पत्र डालकर गुप्त मतदान द्वारा चुनी जाने वाली ग्राम सभाएँ।",
            history_en: "The historic Uttiramerur Inscriptions of 920 CE detail how Chola villages functioned autonomously. Under the Kudavolai system, eligible citizens' names were inscribed on palm leaves and dropped into an earthen pot (Kudam). A young child was invited to draw the winning leaves to elect members of the Tank Committee (Eri-variyam) and Garden Committee.",
            history_hi: "920 ईस्वी के उत्तरमेरुर शिलालेख में कुदावोलाई चुनाव प्रणाली का विस्तृत वर्णन है। उम्मीदवारों के नाम ताड़पत्रों पर लिखकर घड़े में डाले जाते थे और एक अबोध बालक द्वारा पर्चियां निकलवाकर ग्राम समितियों (एरि-वारियम) का निष्पक्ष चुनाव होता था।",
            fact_en: "Strict eligibility criteria required candidates to own tax-paying land, have knowledge of the Vedas, and possess impeccable moral honesty!",
            fact_hi: "चुनाव लड़ने के लिए कर-मुक्त भूमि का स्वामित्व, वेदों का ज्ञान और पूर्णतः ईमानदार चरित्र होना अनिवार्य था!"
        },
        "market": {
            title_en: "Angadi Marketplace & Merchant Guilds",
            title_hi: "अंगाड़ी व्यापारिक बाज़ार एवं मणिकग्रामम",
            district_en: "Market & Commerce District",
            district_hi: "व्यापारिक केंद्र एवं श्रेणी संगठन",
            summary_en: "A bustling commerce avenue operated by the Nanadesi and Ayyavole 500 merchant guilds connecting India, China, and Arabia.",
            summary_hi: "नानादेशी और अय्यावोले 500 व्यापारिक श्रेणियों द्वारा संचालित जीवंत बाज़ार, जिसने भारत को चीन और अरब से जोड़ा।",
            history_en: "Chola markets featured day markets (Nangadi) and night markets (Allangadi). Tamil traders exported cardamom, pepper, pearls from the Gulf of Mannar, and fine Kanchipuram silks while importing Arabian horses, camphor from Sumatra, and porcelain from China.",
            history_hi: "चोल काल में दिन के बाज़ार (नांगड़ी) और रात्रि बाज़ार (अल्लांगड़ी) लगते थे। मन्नार की खाड़ी के मोती, इलायची, काली मिर्च और कांचीपुरम के रेशम का निर्यात अरब, सुमात्रा और चीन तक होता था।",
            fact_en: "Merchant guilds had their own armed escorts and issued corporate charters recognized across international maritime ports!",
            fact_hi: "चोल व्यापारिक श्रेणियों के पास अपनी निजी सुरक्षा सेना होती थी और उनके द्वारा जारी मुद्राएँ विदेशों में मान्य थीं!"
        },
        "harbour": {
            title_en: "Nagapattinam Naval Harbour & Bluewater Fleet",
            title_hi: "नागपट्टिनम नौसैनिक बंदरगाह एवं चोल नौसेना",
            district_en: "Naval Harbour District",
            district_hi: "नौसैनिक बंदरगाह एवं जहाजरानी",
            summary_en: "The trans-oceanic port from which Rajendra Chola's armada sailed to Kedah and Srivijaya, transforming the Bay of Bengal into a 'Chola Lake'.",
            summary_hi: "वह ऐतिहासिक बंदरगाह जहाँ से राजेंद्र चोल के समुद्री जहाजी बेड़े ने श्रीविजय (इंडोनेशिया-मलेशिया) पर विजय प्राप्त कर बंगाल की खाड़ी को 'चोल झील' बना दिया।",
            history_en: "In 1025 CE, Emperor Rajendra Chola I launched an unprecedented 1,500-nautical-mile naval expedition across the Bay of Bengal. Chola warships featured coconut-coir stitched timber hulls, multi-tier oars, flamethrowers, and magnetic mariner compasses (Macha Yantra).",
            history_hi: "1025 ईस्वी में सम्राट राजेंद्र चोल प्रथम ने 1,500 समुद्री मील दूर श्रीविजय साम्राज्य पर ऐतिहासिक नौसैनिक आक्रमण किया। चोल युद्धपोतों में नारियल की रस्सियों से सिली मजबूत लकड़ी की पट्टियां, कई स्तरों के पतवार और दिशासूचक यंत्र (मत्स्य यंत्र) होते थे।",
            fact_en: "Chola diplomatic and trade embassies visited the Song dynasty imperial court in China multiple times between 1015 and 1077 CE!",
            fact_hi: "1015 से 1077 ईस्वी के बीच चोल साम्राज्य के व्यापारिक शिष्टमंडलों ने चीन के सोंग राजवंश के राजदरबार में कई बार भेंट की थी!"
        },
        "art_culture": {
            title_en: "Bronze Foundry & Lost-Wax Nataraja Altar",
            title_hi: "कांस्य ढलाई कार्यशाला एवं नटराज मूर्ति",
            district_en: "Art & Bronze Quarter",
            district_hi: "शिल्पकला एवं कांस्य ढलाई केंद्र",
            summary_en: "The pinnacle of metallurgical sculpture: lost-wax (Cire-Perdue) casting of the sacred Panchaloha Ananda Tandava Nataraja.",
            summary_hi: "धातु मूर्तिकला का विश्व विख्यात शिखर: मधुच्छिष्ट विधान (लॉस्ट-वैक्स) तकनीक द्वारा पंचधातु की आनंद तांडव नटराज मूर्ति का निर्माण।",
            history_en: "Sthapatis sculpted an exquisite model in pure bee's wax, layered it with clay from the Kaveri river, melted the wax out, and poured molten Panchaloha (copper, zinc, tin, gold, and silver). The resulting hollow or solid bronze depicts Lord Shiva performing the cosmic dance of creation and liberation.",
            history_hi: "शिल्पकार पहले मधुमक्खी के मोम से मूर्ति बनाते थे, फिर उस पर कावेरी की चिकनी मिट्टी की परतें चढ़ाकर सुखाते थे। भट्टी में तपाकर मोम निकाल दिया जाता और पिघला हुआ पंचधातु (तांबा, जस्ता, रांगा, सोना, चांदी) भरा जाता था।",
            fact_en: "The famous physicist Fritjof Capra noted that the cosmic dance of Nataraja mirrors the modern physics of subatomic particle movement!",
            fact_hi: "प्रसिद्ध भौतिक विज्ञानी फ्रिटजॉफ काप्रा ने लिखा कि नटराज का नृत्य आधुनिक उप-परमाण्विक कणों (सबएटॉमिक पार्टिकल्स) की गति का प्रतीक है!"
        },
        "education": {
            title_en: "Ghatika Scriptorium & Higher Academy",
            title_hi: "घटिका विद्यापीठ एवं ताड़पत्र ग्रंथागार",
            district_en: "Knowledge & Education District",
            district_hi: "ज्ञान केंद्र एवं प्राचीन विश्वविद्यालय",
            summary_en: "A collegiate institution preserving thousands of palm-leaf manuscripts (Olai Chuvadi) in mathematics, astronomy, and literature.",
            summary_hi: "हजारों ताड़पत्र पांडुलिपियों को संजोने वाला उच्च शिक्षण संस्थान, जहाँ गणित, खगोलशास्त्र और साहित्य का निःशुल्क अध्ययन होता था।",
            history_en: "Chola inscriptions at Ennayiram and Tirumukkudal record that collegiate Ghatikas provided free lodging, meals, and stipends for over 300 residential scholars. Scribes used sharp iron styluses (Ezhuthani) to engrave characters onto cured palm leaves, rubbing charcoal powder and oil to preserve them for centuries.",
            history_hi: "एन्नयिरम के शिलालेख बताते हैं कि घटिका में 340 से अधिक विद्यार्थियों और शिक्षकों को राजा की ओर से मुफ्त भोजन, आवास और छात्रवृत्ति दी जाती थी। विद्वान लोहे की नुकीली कलम (एझुथानी) से ताड़पत्रों पर लिखते थे।",
            fact_en: "The Tirumukkudal inscription of 1067 CE describes an attached 15-bed Vedic hospital (Atula-salai) with listed medicinal herbs!",
            fact_hi: "1067 ईस्वी के तिरुमुक्कुडल शिलालेख में इस संस्थान से जुड़े 15 बिस्तरों वाले एक आयुर्वेदिक अस्पताल और जड़ी-बूटियों का पूरा विवरण मिलता है!"
        },
        "residential": {
            title_en: "Civic Residential Settlement & Stone Well",
            title_hi: "नागरिक आवासीय बस्ती एवं पाषाण कूप",
            district_en: "Residential District",
            district_hi: "नागरिक जीवन एवं जल व्यवस्था",
            summary_en: "Courtyard homes with terracotta tiled roofs and central open-sky muttams capturing refreshing breezes and rainwater.",
            summary_hi: "पारंपरिक आँगन वाले घर, जिनकी ढलवां लाल खपरैल छतें और 'मुत्तम' वर्षा जल संचयन और प्राकृतिक शीतलता प्रदान करते थे।",
            history_en: "Daily life in Thanjavur blended domestic simplicity and spiritual devotion. Every morning, housewives drew water from the communal stone well and sketched intricate powdered rice kolams at their threshold to bless their home and feed tiny birds and ants.",
            history_hi: "तंजावुर में दैनिक जीवन अत्यंत सात्विक और व्यवस्थित था। प्रातःकाल महिलाएं कुएं से शीतल जल लाकर घर के प्रवेश द्वार पर चावल के आटे से सुंदर कोलम (रंगोली) बनाती थीं, जो चींटियों और पक्षियों के लिए भोजन भी बनता था।",
            fact_en: "Rainwater harvesting channels from home rooftops drained into interconnected village ponds, preventing flooding during monsoons!",
            fact_hi: "घरों की छतों से गिरने वाले वर्षा जल को भूमिगत नालियों द्वारा सीधे गांव के तालाबों में पहुँचाया जाता था!"
        }
    }
};

class CholaGameEngine {
    constructor() {
        this.isActive = false;
        this.isPaused = false;
        this.container = null;
        this.canvas = null;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.clock = new THREE.Clock();
        this.animationId = null;

        // Player & Historical Chola Explorer Character (Person's Body Structure)
        this.player = null;
        this.playerSpeed = 8.5;
        this.playerVelocity = new THREE.Vector3();
        this.isGrounded = true;
        this.gravity = -26;
        this.jumpForce = 10.5;
        this.keys = { forward: false, backward: false, left: false, right: false, jump: false, run: false };
        this.walkCycle = 0;
        this.playerLimbs = null;

        // Bilingual Historical Guider ("Acharya Margdarshak")
        this.lang = 'en';
        this.isSpeaking = false;
        this.activeGuiderTarget = null;
        this.activeNarrationText = '';
        this.synth = window.speechSynthesis || null;
        this.currentUtterance = null;

        // Camera Orbit Controls
        this.cameraDistance = 8.5;
        this.cameraMinDist = 3.5;
        this.cameraMaxDist = 22.0;
        this.cameraAngleH = 0;
        this.cameraAngleV = 0.32;
        this.isMouseDown = false;
        this.previousMousePosition = { x: 0, y: 0 };

        // Raycasting & Proximity Interaction
        this.raycaster = new THREE.Raycaster();
        this.mousePos = new THREE.Vector2();
        this.interactiveObjects = [];
        this.colliders = [];
        this.animatedNPCs = [];
        this.nearbyInteractable = null;
        this.activeDistrict = 'temple';

        // Quest & Progress State
        this.completedQuests = new Set();
        this.discoveredKnowledge = new Set();
        this.currentQuestIndex = 0;

        // Audio & TTS Narration
        this.synth = window.speechSynthesis || null;
        this.currentUtterance = null;

        // Mobile Touch Virtual Joystick
        this.touchJoystick = {
            active: false,
            startX: 0,
            startY: 0,
            currentX: 0,
            currentY: 0,
            vector: new THREE.Vector2(0, 0)
        };
        this.touchCamera = {
            active: false,
            lastX: 0,
            lastY: 0
        };

        // Bound Event Handlers
        this._onKeyDown = this.onKeyDown.bind(this);
        this._onKeyUp = this.onKeyUp.bind(this);
        this._onMouseDown = this.onMouseDown.bind(this);
        this._onMouseMove = this.onMouseMove.bind(this);
        this._onMouseUp = this.onMouseUp.bind(this);
        this._onWheel = this.onWheel.bind(this);
        this._onResize = this.onResize.bind(this);
        this._onTouchStart = this.onTouchStart.bind(this);
        this._onTouchMove = this.onTouchMove.bind(this);
        this._onTouchEnd = this.onTouchEnd.bind(this);
    }

    /* ------------------------------------------------------------------------
       1. INITIALIZATION & LIFECYCLE
       ------------------------------------------------------------------------ */
    start() {
        this.container = document.getElementById('cholaGameModal');
        this.canvas = document.getElementById('cholaCanvas');
        if (!this.container || !this.canvas) {
            console.error('CholaGameEngine: Canvas or Modal container not found in DOM.');
            return;
        }

        this.container.classList.add('active');
        this.isActive = true;
        this.isPaused = false;

        // Setup Three.js Scene, Camera, Lighting
        this.setupScene();
        this.setupRenderer();
        this.setupLighting();

        // Build 12 Historical Districts
        this.worldBuilder = new CholaWorldBuilder();
        this.worldBuilder.buildAllDistricts(this.scene, this.interactiveObjects, this.colliders, this.animatedNPCs);

        // Load saved language preference (English or Hindi)
        try {
            const savedLang = localStorage.getItem('chronicles_lang_pref');
            if (savedLang === 'hi' || savedLang === 'en') {
                this.lang = savedLang;
            }
        } catch (e) {
            this.lang = 'en';
        }

        // Spawn Historical Chola Explorer Character (Person's Body Structure)
        this.spawnExplorerCharacter();

        // Setup Controls & Event Listeners
        this.bindEvents();
        this.onResize();

        // Initialize HUD & Language UI
        this.initHUD();
        this.updateLanguageUI();
        this.updateQuestHUD();

        // Apply saved graphics settings
        if (window.chroniclesHub && window.chroniclesHub.save) {
            this.applyGraphicsSettings(window.chroniclesHub.save.data.graphicsQuality || 'medium');
        }

        // Start 60fps Animation Loop
        this.clock.start();
        this.animate();

        // Achievement: First Explorer
        if (window.chroniclesHub && window.chroniclesHub.save) {
            window.chroniclesHub.save.unlockAchievement('First Explorer');
            window.chroniclesHub.audio.playDiscovery();
        }

        if (window.showToast) {
            const isHi = this.lang === 'hi';
            window.showToast(isHi ? 'चोल साम्राज्य (लगभग 1010 ई.) में आपका स्वागत है। 12 ऐतिहासिक क्षेत्रों का अन्वेषण करें!' : 'Entered Chola Empire (c. 1010 CE). Explore the 12 districts!');
        }
    }

    stop() {
        this.isActive = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }

        this.closeGuider();
        this.stopGuiderSpeech();
        this.stopNarration();
        this.unbindEvents();

        if (window.chroniclesHub && window.chroniclesHub.audio) {
            window.chroniclesHub.audio.stopAmbience();
        }

        // Dispose Three.js objects
        if (this.scene) {
            while (this.scene.children.length > 0) {
                const obj = this.scene.children[0];
                this.scene.remove(obj);
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) {
                    if (Array.isArray(obj.material)) {
                        obj.material.forEach(m => m.dispose());
                    } else {
                        obj.material.dispose();
                    }
                }
            }
        }

        if (this.renderer) {
            this.renderer.dispose();
            this.renderer = null;
        }

        if (this.container) {
            this.container.classList.remove('active');
        }

        const prompt = document.getElementById('cholaActionPrompt');
        if (prompt) prompt.classList.remove('show');
    }

    pauseGame() {
        this.isPaused = true;
        const pauseModal = document.getElementById('cholaPauseModal');
        if (pauseModal) pauseModal.classList.add('active');
    }

    resumeGame() {
        this.isPaused = false;
        const pauseModal = document.getElementById('cholaPauseModal');
        if (pauseModal) pauseModal.classList.remove('active');
    }

    /* ------------------------------------------------------------------------
       2. THREE.JS CORE SETUP
       ------------------------------------------------------------------------ */
    setupScene() {
        this.scene = new THREE.Scene();
        // Warm tropical South Indian sunlight atmosphere & horizon fog
        this.scene.background = new THREE.Color(0xdce7e8);
        this.scene.fog = new THREE.FogExp2(0xdce7e8, 0.0045);

        this.interactiveObjects = [];
        this.colliders = [];
        this.animatedNPCs = [];
    }

    setupRenderer() {
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;

        this.camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 900);
        this.camera.position.set(0, 6, 12);

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.15;
    }

    setupLighting() {
        // Ambient skylight
        const ambient = new THREE.AmbientLight(0xfff6ea, 1.25);
        this.scene.add(ambient);

        // Sun Directional Light
        const sun = new THREE.DirectionalLight(0xfff0d4, 1.9);
        sun.position.set(65, 95, 55);
        sun.castShadow = true;
        sun.shadow.mapSize.width = 2048;
        sun.shadow.mapSize.height = 2048;
        sun.shadow.camera.near = 5;
        sun.shadow.camera.far = 350;
        const d = 110;
        sun.shadow.camera.left = -d;
        sun.shadow.camera.right = d;
        sun.shadow.camera.top = d;
        sun.shadow.camera.bottom = -d;
        sun.shadow.bias = -0.0003;
        this.scene.add(sun);

        // Hemisphere Light for warm ground bounce
        const hemi = new THREE.HemisphereLight(0xfff2de, 0x4a5d3f, 0.65);
        this.scene.add(hemi);
    }

    applyGraphicsSettings(quality) {
        if (!this.renderer) return;
        switch (quality) {
            case 'low':
                this.renderer.setPixelRatio(1);
                this.renderer.shadowMap.enabled = false;
                break;
            case 'medium':
                this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
                this.renderer.shadowMap.enabled = true;
                this.renderer.shadowMap.type = THREE.BasicShadowMap;
                break;
            case 'high':
            default:
                this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
                this.renderer.shadowMap.enabled = true;
                this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
                break;
        }
    }

    /* ------------------------------------------------------------------------
       3. HISTORICAL CHOLA EXPLORER HUMAN AVATAR (PERSON'S BODY STRUCTURE)
       ------------------------------------------------------------------------ */
    spawnExplorerRobot() {
        this.spawnExplorerCharacter();
    }

    spawnExplorerCharacter() {
        this.player = new THREE.Group();
        this.playerLimbs = {};

        // Materials with rich South Indian historical palette
        const skinMat = new THREE.MeshStandardMaterial({
            color: 0x8a532d, // Rich South Indian complexion
            roughness: 0.75,
            metalness: 0.05
        });
        const tunicMat = new THREE.MeshStandardMaterial({
            color: 0x1f4e5b, // Deep royal oceanic teal/indigo tunic
            roughness: 0.8,
            metalness: 0.1
        });
        const dhotiMat = new THREE.MeshStandardMaterial({
            color: 0xdfd3be, // Fine woven ivory cotton dhoti
            roughness: 0.85
        });
        const pagdiMat = new THREE.MeshStandardMaterial({
            color: 0x9e2a2b, // Imperial crimson red turban
            roughness: 0.75
        });
        const goldZariMat = new THREE.MeshStandardMaterial({
            color: 0xf5c342, // Golden embroidery and jewel ornaments
            roughness: 0.25,
            metalness: 0.85
        });
        const sandalMat = new THREE.MeshStandardMaterial({
            color: 0x4a2c11, // Traditional leather Padukas / sandals
            roughness: 0.9
        });

        // 1. Torso (Chest & Upper Body in Royal Tunic)
        const torso = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.82, 0.42), tunicMat);
        torso.position.set(0, 1.35, 0);
        torso.castShadow = true;
        this.player.add(torso);
        this.playerLimbs.torso = torso;

        // Draped Silk Angavastram (diagonal sash across chest)
        const sash = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.46), goldZariMat);
        sash.rotation.z = Math.PI / 6;
        sash.position.set(0, 0.04, 0);
        torso.add(sash);

        // Golden Waistband / Belt (Katisutra)
        const belt = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, 0.45), goldZariMat);
        belt.position.set(0, -0.34, 0);
        torso.add(belt);

        // Lower Pelvis / Hip
        const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.28, 0.4), dhotiMat);
        pelvis.position.set(0, 0.88, 0);
        pelvis.castShadow = true;
        this.player.add(pelvis);

        // 2. Neck & Head
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.2, 8), skinMat);
        neck.position.set(0, 1.82, 0);
        this.player.add(neck);

        const headGroup = new THREE.Group();
        headGroup.position.set(0, 2.05, 0);

        const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 10), skinMat);
        head.castShadow = true;
        headGroup.add(head);

        // Expressive Eyes
        [-0.08, 0.08].forEach(ex => {
            const eye = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.02), new THREE.MeshBasicMaterial({ color: 0x111111 }));
            eye.position.set(ex, 0.03, 0.24);
            headGroup.add(eye);
        });

        // Sacred Forehead Tilak / Vibhuti
        const tilak = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.02), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        tilak.position.set(0, 0.1, 0.245);
        headGroup.add(tilak);

        const tilakRed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.022), new THREE.MeshBasicMaterial({ color: 0xcc2222 }));
        tilakRed.position.set(0, 0.1, 0.248);
        headGroup.add(tilakRed);

        // Royal Chola Turban (Pattabandha / Pagdi)
        const turban = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.11, 8, 16), pagdiMat);
        turban.rotation.x = Math.PI / 2;
        turban.position.set(0, 0.12, 0);
        turban.castShadow = true;
        headGroup.add(turban);

        const turbanTop = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), pagdiMat);
        turbanTop.position.set(0, 0.22, -0.02);
        headGroup.add(turbanTop);

        // Golden Jewel Crest (Sirapech) on front of turban
        const jewel = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 8), goldZariMat);
        jewel.position.set(0, 0.24, 0.22);
        jewel.rotation.x = 0.2;
        headGroup.add(jewel);

        this.player.add(headGroup);
        this.playerLimbs.head = headGroup;

        // 3. Articulated Left Arm (Shoulder Pivot)
        const armLPivot = new THREE.Group();
        armLPivot.position.set(-0.46, 1.7, 0);
        const upperArmL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.42, 8), tunicMat);
        upperArmL.position.set(0, -0.21, 0);
        upperArmL.castShadow = true;
        armLPivot.add(upperArmL);

        const forearmL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.38, 8), skinMat);
        forearmL.position.set(0, -0.58, 0);
        forearmL.castShadow = true;
        armLPivot.add(forearmL);

        const handL = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), skinMat);
        handL.position.set(0, -0.78, 0);
        armLPivot.add(handL);

        this.player.add(armLPivot);
        this.playerLimbs.armL = armLPivot;

        // 4. Articulated Right Arm (Shoulder Pivot)
        const armRPivot = new THREE.Group();
        armRPivot.position.set(0.46, 1.7, 0);
        const upperArmR = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.42, 8), tunicMat);
        upperArmR.position.set(0, -0.21, 0);
        upperArmR.castShadow = true;
        armRPivot.add(upperArmR);

        const forearmR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.38, 8), skinMat);
        forearmR.position.set(0, -0.58, 0);
        forearmR.castShadow = true;
        armRPivot.add(forearmR);

        const handR = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), skinMat);
        handR.position.set(0, -0.78, 0);
        armRPivot.add(handR);

        this.player.add(armRPivot);
        this.playerLimbs.armR = armRPivot;

        // 5. Articulated Left Leg (Hip Pivot)
        const legLPivot = new THREE.Group();
        legLPivot.position.set(-0.2, 0.78, 0);
        const thighL = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.45, 8), dhotiMat);
        thighL.position.set(0, -0.22, 0);
        thighL.castShadow = true;
        legLPivot.add(thighL);

        const calfL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.42, 8), skinMat);
        calfL.position.set(0, -0.62, 0);
        calfL.castShadow = true;
        legLPivot.add(calfL);

        const footL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.26), sandalMat);
        footL.position.set(0, -0.83, 0.05);
        footL.castShadow = true;
        legLPivot.add(footL);

        this.player.add(legLPivot);
        this.playerLimbs.legL = legLPivot;

        // 6. Articulated Right Leg (Hip Pivot)
        const legRPivot = new THREE.Group();
        legRPivot.position.set(0.2, 0.78, 0);
        const thighR = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.45, 8), dhotiMat);
        thighR.position.set(0, -0.22, 0);
        thighR.castShadow = true;
        legRPivot.add(thighR);

        const calfR = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.42, 8), skinMat);
        calfR.position.set(0, -0.62, 0);
        calfR.castShadow = true;
        legRPivot.add(calfR);

        const footR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.26), sandalMat);
        footR.position.set(0, -0.83, 0.05);
        footR.castShadow = true;
        legRPivot.add(footR);

        this.player.add(legRPivot);
        this.playerLimbs.legR = legRPivot;

        // Spawn location: Main Temple Royal Road intersection
        this.player.position.set(0, 0, 48);
        this.scene.add(this.player);
    }

    /* ------------------------------------------------------------------------
       4. CONTROLS, EVENTS & VIRTUAL JOYSTICK
       ------------------------------------------------------------------------ */
    bindEvents() {
        window.addEventListener('keydown', this._onKeyDown);
        window.addEventListener('keyup', this._onKeyUp);
        window.addEventListener('resize', this._onResize);

        if (this.canvas) {
            this.canvas.addEventListener('mousedown', this._onMouseDown);
            this.canvas.addEventListener('mousemove', this._onMouseMove);
            this.canvas.addEventListener('mouseup', this._onMouseUp);
            this.canvas.addEventListener('wheel', this._onWheel, { passive: false });

            // Mobile Touch Events
            this.canvas.addEventListener('touchstart', this._onTouchStart, { passive: false });
            this.canvas.addEventListener('touchmove', this._onTouchMove, { passive: false });
            this.canvas.addEventListener('touchend', this._onTouchEnd, { passive: false });
        }

        // Exit / Back Buttons
        const exitBtn = document.getElementById('cholaExitBtn');
        if (exitBtn) {
            exitBtn.onclick = () => {
                this.stop();
                if (window.chroniclesHub) window.chroniclesHub.openEraSelection();
            };
        }

        const pauseBtn = document.getElementById('cholaPauseBtn');
        if (pauseBtn) pauseBtn.onclick = () => this.pauseGame();

        const resumeBtn = document.getElementById('cholaResumeBtn');
        if (resumeBtn) resumeBtn.onclick = () => this.resumeGame();

        // Bilingual Language Switcher Button
        const langToggleBtn = document.getElementById('cholaLangToggleBtn');
        if (langToggleBtn) langToggleBtn.onclick = () => this.toggleLanguage();

        // Call Historical Guider Button
        const callGuiderBtn = document.getElementById('cholaCallGuiderBtn');
        if (callGuiderBtn) callGuiderBtn.onclick = () => this.openGuider();

        // Guider Card Close Button
        const closeGuiderBtn = document.getElementById('cholaCloseGuiderCard');
        if (closeGuiderBtn) closeGuiderBtn.onclick = () => this.closeGuider();

        // Guider Voice Controls
        const guiderVoiceBtn = document.getElementById('cholaGuiderVoiceBtn');
        if (guiderVoiceBtn) guiderVoiceBtn.onclick = () => this.toggleGuiderSpeech();

        const guiderReplayBtn = document.getElementById('cholaGuiderReplayBtn');
        if (guiderReplayBtn) guiderReplayBtn.onclick = () => this.replayGuiderSpeech();

        const guiderSwitchLangBtn = document.getElementById('cholaGuiderSwitchLangBtn');
        if (guiderSwitchLangBtn) guiderSwitchLangBtn.onclick = () => this.toggleLanguage();

        // On-screen Mobile D-Pad, Jump & Interact Buttons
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

        bindBtn('cholaBtnUp', () => { this.keys.forward = true; }, () => { this.keys.forward = false; });
        bindBtn('cholaBtnDown', () => { this.keys.backward = true; }, () => { this.keys.backward = false; });
        bindBtn('cholaBtnLeft', () => { this.keys.left = true; }, () => { this.keys.left = false; });
        bindBtn('cholaBtnRight', () => { this.keys.right = true; }, () => { this.keys.right = false; });
        bindBtn('cholaMobileJumpBtn', () => {
            if (this.isGrounded) {
                this.playerVelocity.y = this.jumpForce;
                this.isGrounded = false;
            }
        });
        bindBtn('cholaMobileInteractBtn', () => {
            if (this.nearbyInteractable) {
                this.interactWithTarget(this.nearbyInteractable.userData?.data);
            } else {
                this.openGuider();
            }
        });

        const actionPrompt = document.getElementById('cholaActionPrompt');
        if (actionPrompt) {
            actionPrompt.onclick = () => {
                if (this.nearbyInteractable) {
                    this.interactWithTarget(this.nearbyInteractable.userData?.data);
                } else {
                    this.openGuider();
                }
            };
        }
    }

    unbindEvents() {
        window.removeEventListener('keydown', this._onKeyDown);
        window.removeEventListener('keyup', this._onKeyUp);
        window.removeEventListener('resize', this._onResize);

        if (this.canvas) {
            this.canvas.removeEventListener('mousedown', this._onMouseDown);
            this.canvas.removeEventListener('mousemove', this._onMouseMove);
            this.canvas.removeEventListener('mouseup', this._onMouseUp);
            this.canvas.removeEventListener('wheel', this._onWheel);
            this.canvas.removeEventListener('touchstart', this._onTouchStart);
            this.canvas.removeEventListener('touchmove', this._onTouchMove);
            this.canvas.removeEventListener('touchend', this._onTouchEnd);
        }
    }

    onKeyDown(e) {
        if (!this.isActive || this.isPaused) return;
        switch (e.code) {
            case 'KeyW':
            case 'ArrowUp':
                this.keys.forward = true;
                break;
            case 'KeyS':
            case 'ArrowDown':
                this.keys.backward = true;
                break;
            case 'KeyA':
            case 'ArrowLeft':
                this.keys.left = true;
                break;
            case 'KeyD':
            case 'ArrowRight':
                this.keys.right = true;
                break;
            case 'Space':
                if (this.isGrounded) {
                    this.playerVelocity.y = this.jumpForce;
                    this.isGrounded = false;
                }
                e.preventDefault();
                break;
            case 'ShiftLeft':
            case 'ShiftRight':
                this.keys.run = true;
                break;
            case 'KeyE':
                if (this.nearbyInteractable) {
                    this.interactWithTarget(this.nearbyInteractable.userData?.data);
                } else {
                    this.openGuider();
                }
                break;
            case 'Escape':
                const guiderCard = document.getElementById('cholaGuiderCard');
                if (guiderCard && guiderCard.classList.contains('active')) {
                    this.closeGuider();
                } else if (this.isModalOpen()) {
                    this.closeActiveModals();
                } else {
                    this.pauseGame();
                }
                break;
        }
    }

    onKeyUp(e) {
        if (!this.isActive) return;
        switch (e.code) {
            case 'KeyW':
            case 'ArrowUp':
                this.keys.forward = false;
                break;
            case 'KeyS':
            case 'ArrowDown':
                this.keys.backward = false;
                break;
            case 'KeyA':
            case 'ArrowLeft':
                this.keys.left = false;
                break;
            case 'KeyD':
            case 'ArrowRight':
                this.keys.right = false;
                break;
            case 'ShiftLeft':
            case 'ShiftRight':
                this.keys.run = false;
                break;
        }
    }

    onMouseDown(e) {
        if (e.target !== this.canvas) return;
        this.isMouseDown = true;
        this.previousMousePosition = { x: e.clientX, y: e.clientY };
    }

    onMouseMove(e) {
        if (!this.isMouseDown) return;
        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;

        this.cameraAngleH -= deltaX * 0.005;
        this.cameraAngleV += deltaY * 0.004;
        this.cameraAngleV = Math.max(0.08, Math.min(Math.PI / 2.2, this.cameraAngleV));

        this.previousMousePosition = { x: e.clientX, y: e.clientY };
    }

    onMouseUp() {
        this.isMouseDown = false;
    }

    onWheel(e) {
        e.preventDefault();
        this.cameraDistance += e.deltaY * 0.01;
        this.cameraDistance = Math.max(this.cameraMinDist, Math.min(this.cameraMaxDist, this.cameraDistance));
    }

    onTouchStart(e) {
        for (let i = 0; i < e.touches.length; i++) {
            const touch = e.touches[i];
            // Left half of screen: Virtual Joystick
            if (touch.clientX < window.innerWidth / 2 && !this.touchJoystick.active) {
                this.touchJoystick.active = true;
                this.touchJoystick.startX = touch.clientX;
                this.touchJoystick.startY = touch.clientY;
                this.touchJoystick.currentX = touch.clientX;
                this.touchJoystick.currentY = touch.clientY;
            }
            // Right half of screen: Camera Orbit
            else if (touch.clientX >= window.innerWidth / 2 && !this.touchCamera.active) {
                this.touchCamera.active = true;
                this.touchCamera.lastX = touch.clientX;
                this.touchCamera.lastY = touch.clientY;
            }
        }
    }

    onTouchMove(e) {
        e.preventDefault();
        for (let i = 0; i < e.touches.length; i++) {
            const touch = e.touches[i];
            if (this.touchJoystick.active && touch.clientX < window.innerWidth / 2) {
                this.touchJoystick.currentX = touch.clientX;
                this.touchJoystick.currentY = touch.clientY;

                const dx = touch.clientX - this.touchJoystick.startX;
                const dy = touch.clientY - this.touchJoystick.startY;
                const maxRadius = 45;
                const dist = Math.min(maxRadius, Math.hypot(dx, dy));
                const angle = Math.atan2(dy, dx);

                this.touchJoystick.vector.set(Math.cos(angle) * (dist / maxRadius), Math.sin(angle) * (dist / maxRadius));
            } else if (this.touchCamera.active && touch.clientX >= window.innerWidth / 2) {
                const deltaX = touch.clientX - this.touchCamera.lastX;
                const deltaY = touch.clientY - this.touchCamera.lastY;

                this.cameraAngleH -= deltaX * 0.007;
                this.cameraAngleV += deltaY * 0.005;
                this.cameraAngleV = Math.max(0.08, Math.min(Math.PI / 2.2, this.cameraAngleV));

                this.touchCamera.lastX = touch.clientX;
                this.touchCamera.lastY = touch.clientY;
            }
        }
    }

    onTouchEnd(e) {
        if (e.touches.length === 0) {
            this.touchJoystick.active = false;
            this.touchJoystick.vector.set(0, 0);
            this.touchCamera.active = false;
        }
    }

    onResize() {
        if (!this.container || !this.renderer || !this.camera) return;
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    /* ------------------------------------------------------------------------
       5. 60FPS GAMEPLAY UPDATE & PHYSICS
       ------------------------------------------------------------------------ */
    animate() {
        if (!this.isActive) return;
        this.animationId = requestAnimationFrame(this.animate.bind(this));

        const delta = Math.min(this.clock.getDelta(), 0.1);

        if (!this.isPaused) {
            this.updatePlayer(delta);
            this.updateCamera();
            this.updateNPCs(delta);
            this.checkProximityInteractions();
            this.updateMinimap();
        }

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

    updatePlayer(delta) {
        if (!this.player) return;

        // Calculate move vector relative to camera orientation
        const moveVector = new THREE.Vector3();
        if (this.keys.forward) moveVector.z += 1;
        if (this.keys.backward) moveVector.z -= 1;
        if (this.keys.left) moveVector.x += 1;
        if (this.keys.right) moveVector.x -= 1;

        // Add mobile joystick input
        if (this.touchJoystick.active) {
            moveVector.x -= this.touchJoystick.vector.x;
            moveVector.z -= this.touchJoystick.vector.y;
        }

        const isMoving = moveVector.lengthSq() > 0.001;

        if (isMoving) {
            moveVector.normalize();
            const currentSpeed = (this.keys.run ? this.playerSpeed * 1.4 : this.playerSpeed);

            // Compute camera forward on horizontal XZ plane
            const forward = new THREE.Vector3(
                -Math.sin(this.cameraAngleH),
                0,
                -Math.cos(this.cameraAngleH)
            ).normalize();

            const right = new THREE.Vector3(
                -forward.z,
                0,
                forward.x
            ).normalize();

            const moveDir = new THREE.Vector3()
                .addScaledVector(forward, moveVector.z)
                .addScaledVector(right, -moveVector.x)
                .normalize();

            const newX = this.player.position.x + moveDir.x * currentSpeed * delta;
            const newZ = this.player.position.z + moveDir.z * currentSpeed * delta;

            // Continuous Axis-Sliding Solid Collision Detection
            if (!this.checkCollision(newX, newZ)) {
                this.player.position.x = newX;
                this.player.position.z = newZ;
            } else if (!this.checkCollision(newX, this.player.position.z)) {
                this.player.position.x = newX;
            } else if (!this.checkCollision(this.player.position.x, newZ)) {
                this.player.position.z = newZ;
            }

            // Smoothly rotate character toward movement direction
            const targetRotation = Math.atan2(moveDir.x, moveDir.z);
            let diff = targetRotation - this.player.rotation.y;
            while (diff < -Math.PI) diff += Math.PI * 2;
            while (diff > Math.PI) diff -= Math.PI * 2;
            this.player.rotation.y += diff * Math.min(1, delta * 14);

            // Realistic Human Striding & Arm-Counter-Swing Animation
            this.walkCycle = (this.walkCycle || 0) + delta * (this.keys.run ? 13 : 9);
            const swing = Math.sin(this.walkCycle);
            if (this.playerLimbs) {
                if (this.playerLimbs.legL) this.playerLimbs.legL.rotation.x = swing * 0.65;
                if (this.playerLimbs.legR) this.playerLimbs.legR.rotation.x = -swing * 0.65;
                if (this.playerLimbs.armL) this.playerLimbs.armL.rotation.x = -swing * 0.5;
                if (this.playerLimbs.armR) this.playerLimbs.armR.rotation.x = swing * 0.5;
                if (this.playerLimbs.torso) this.playerLimbs.torso.position.y = 1.35 + Math.abs(swing) * 0.04;
            }
        } else {
            // Natural Resting / Idle Breathing Animation
            this.walkCycle = (this.walkCycle || 0) + delta * 2;
            const breath = Math.sin(this.walkCycle);
            if (this.playerLimbs) {
                if (this.playerLimbs.legL) this.playerLimbs.legL.rotation.x *= 0.85;
                if (this.playerLimbs.legR) this.playerLimbs.legR.rotation.x *= 0.85;
                if (this.playerLimbs.armL) this.playerLimbs.armL.rotation.x *= 0.85;
                if (this.playerLimbs.armR) this.playerLimbs.armR.rotation.x *= 0.85;
                if (this.playerLimbs.torso) this.playerLimbs.torso.position.y = 1.35 + breath * 0.02;
            }
        }

        // Apply Vertical Gravity & Jumping
        if (this.keys.jump && this.isGrounded) {
            this.playerVelocity.y = this.jumpForce;
            this.isGrounded = false;
        }

        this.playerVelocity.y += this.gravity * delta;
        this.player.position.y += this.playerVelocity.y * delta;

        // Ground Height Elevation (Allows smooth stepping onto raised temple courtyard and palace plinths)
        let groundLevel = 0.0;
        const px = this.player.position.x;
        const pz = this.player.position.z;

        // Great Temple Courtyard Plinth (x: -32..32, z: -42..42)
        if (Math.abs(px) < 32.5 && Math.abs(pz) < 42.5) {
            groundLevel = 1.2;
        }
        // Royal Palace Plinth (x: -25..25, z: -132..-88)
        else if (Math.abs(px) < 25 && pz > -132.5 && pz < -87.5) {
            groundLevel = 1.2;
        }
        // Naval Wharf Pier (x: 96..112, z: 92..148)
        else if (px > 96 && px < 112 && pz > 92 && pz < 148) {
            groundLevel = 1.4;
        }

        if (this.player.position.y <= groundLevel) {
            this.player.position.y = groundLevel;
            this.playerVelocity.y = 0;
            this.isGrounded = true;
        }

        // Jump pose
        if (!this.isGrounded && this.playerLimbs) {
            if (this.playerLimbs.legL) this.playerLimbs.legL.rotation.x = -0.35;
            if (this.playerLimbs.legR) this.playerLimbs.legR.rotation.x = -0.25;
            if (this.playerLimbs.armL) this.playerLimbs.armL.rotation.x = 0.4;
            if (this.playerLimbs.armR) this.playerLimbs.armR.rotation.x = 0.4;
        }

        // Boundary Clamp
        this.player.position.x = Math.max(-230, Math.min(230, this.player.position.x));
        this.player.position.z = Math.max(-230, Math.min(230, this.player.position.z));
    }

    checkCollision(x, z) {
        const radius = 0.55;
        for (let i = 0; i < this.colliders.length; i++) {
            const col = this.colliders[i];
            if (col.type === 'box') {
                if (x + radius > col.min.x && x - radius < col.max.x &&
                    z + radius > col.min.z && z - radius < col.max.z) {
                    return true;
                }
            } else if (col.type === 'cylinder') {
                const dx = x - col.center.x;
                const dz = z - col.center.z;
                const distSq = dx * dx + dz * dz;
                const combRad = radius + (col.radius || 1.0);
                if (distSq < combRad * combRad) {
                    return true;
                }
            }
        }
        return false;
    }

    updateCamera() {
        if (!this.player || !this.camera) return;

        // Calculate third-person target position
        const targetX = this.player.position.x;
        const targetY = this.player.position.y + 1.8;
        const targetZ = this.player.position.z;

        const camX = targetX + this.cameraDistance * Math.sin(this.cameraAngleH) * Math.cos(this.cameraAngleV);
        const camY = targetY + this.cameraDistance * Math.sin(this.cameraAngleV);
        const camZ = targetZ + this.cameraDistance * Math.cos(this.cameraAngleH) * Math.cos(this.cameraAngleV);

        this.camera.position.set(camX, camY, camZ);
        this.camera.lookAt(targetX, targetY, targetZ);
    }

    updateNPCs(delta) {
        // Update animated NPC state machines
        for (let i = 0; i < this.animatedNPCs.length; i++) {
            const npc = this.animatedNPCs[i];
            npc.animTimer += delta * 2;

            if (npc.mesh) {
                switch (npc.state) {
                    case 'PRAY':
                        npc.mesh.rotation.y = Math.sin(npc.animTimer * 0.8) * 0.15;
                        break;
                    case 'WORK':
                    case 'BUILD':
                        npc.mesh.position.y = npc.basePos.y + Math.abs(Math.sin(npc.animTimer * 2.5)) * 0.12;
                        break;
                    case 'TRAIN':
                        npc.mesh.rotation.y += delta * 1.5;
                        break;
                    case 'PATROL':
                        const patrolOffset = Math.sin(npc.animTimer * 0.5) * 4;
                        npc.mesh.position.x = npc.basePos.x + patrolOffset;
                        npc.mesh.rotation.y = patrolOffset > 0 ? Math.PI / 2 : -Math.PI / 2;
                        break;
                    default:
                        // Gentle idle breathing
                        npc.mesh.position.y = npc.basePos.y + Math.sin(npc.animTimer) * 0.03;
                        break;
                }
            }
        }
    }

    /* ------------------------------------------------------------------------
       6. PROXIMITY DETECTION & INTERACTION
       ------------------------------------------------------------------------ */
    checkProximityInteractions() {
        if (!this.player) return;

        let nearest = null;
        let minDist = 5.2;

        const playerPos = this.player.position;

        for (let i = 0; i < this.interactiveObjects.length; i++) {
            const obj = this.interactiveObjects[i];
            const dist = playerPos.distanceTo(obj.position);
            if (dist < minDist) {
                minDist = dist;
                nearest = obj;
            }
        }

        const prompt = document.getElementById('cholaActionPrompt');
        const isHi = this.lang === 'hi';

        if (nearest) {
            this.nearbyInteractable = nearest;
            const data = nearest.userData?.data;
            if (prompt && data) {
                const label = data.isNPC
                    ? (isHi ? `${data.name} से संवाद करें` : `Speak with ${data.name}`)
                    : (isHi ? `${data.name} का निरीक्षण करें / मार्गदर्शक से पूछें` : `Inspect ${data.name} / Ask Guide`);
                prompt.innerHTML = `<span class="prompt-key">E</span> ${label}`;
                prompt.classList.add('show');
            }
        } else {
            this.nearbyInteractable = null;
            if (prompt) prompt.classList.remove('show');
        }

        // Determine current district for audio & HUD radar
        this.updateActiveDistrict();
    }

    updateActiveDistrict() {
        if (!this.player) return;
        const px = this.player.position.x;
        const pz = this.player.position.z;

        let current = 'temple';
        if (pz < -80 && Math.abs(px) < 40) current = 'palace';
        else if (px < -60 && pz < -60) current = 'fortified';
        else if (px < -60 && Math.abs(pz) < 40) current = 'military';
        else if (px < -60 && pz > 60) current = 'construction';
        else if (pz > 70 && Math.abs(px) < 50) current = 'agriculture';
        else if (px > 60 && Math.abs(pz) < 50) current = 'market';
        else if (px > 60 && pz > 60) current = 'harbour';
        else if (px > 60 && pz < -60) current = 'art_culture';
        else if (px > 30 && pz < -20) current = 'education';
        else if (px < -30 && pz < -20) current = 'residential';

        const isHi = this.lang === 'hi';
        const districtBadge = document.getElementById('cholaHUDDistrict');
        if (districtBadge) {
            const lData = CholaGuiderKnowledge.landmarks[current];
            if (lData) {
                districtBadge.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${isHi ? lData.district_hi : lData.district_en}`;
            } else {
                districtBadge.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${isHi ? 'राजमार्ग' : 'Imperial Highway'}`;
            }
        }

        if (current !== this.activeDistrict) {
            this.activeDistrict = current;

            // Trigger Save & Ambience
            if (window.chroniclesHub) {
                window.chroniclesHub.save.markDistrictExplored(current);
                window.chroniclesHub.audio.setDistrictAmbience(current);
            }
        }
    }

    /* ------------------------------------------------------------------------
       BILINGUAL HISTORICAL GUIDER & SPEECH (TTS) SYSTEM
       ------------------------------------------------------------------------ */
    toggleLanguage() {
        this.lang = (this.lang === 'en') ? 'hi' : 'en';
        try {
            localStorage.setItem('chronicles_lang_pref', this.lang);
        } catch (e) {}

        this.updateLanguageUI();

        // If Guider card is active, refresh with new language
        const card = document.getElementById('cholaGuiderCard');
        if (card && card.classList.contains('active')) {
            this.openGuider(this.activeGuiderTarget || this.activeDistrict);
        }

        if (window.showToast) {
            window.showToast(this.lang === 'hi' ? 'भाषा: हिन्दी सक्रिय' : 'Language: English Active');
        }
    }

    updateLanguageUI() {
        const isHi = this.lang === 'hi';
        const persona = CholaGuiderKnowledge.persona[this.lang];

        // Language toggle button in topbar
        const langLabel = document.getElementById('cholaLangLabel');
        if (langLabel) {
            langLabel.textContent = isHi ? 'English' : 'हिन्दी';
        }

        // Guider button label in topbar
        const guiderBtnLabel = document.getElementById('cholaGuiderBtnLabel');
        if (guiderBtnLabel) {
            guiderBtnLabel.textContent = isHi ? 'मार्गदर्शक' : 'Guide';
        }

        // Eras menu & exit labels
        const erasMenuLabel = document.getElementById('cholaErasMenuLabel');
        if (erasMenuLabel) erasMenuLabel.textContent = isHi ? 'कालक्रम' : 'Eras Menu';

        const exitLabel = document.getElementById('cholaExitLabel');
        if (exitLabel) exitLabel.textContent = isHi ? 'निकास' : 'Exit (Esc)';

        // Guider card persona headers
        const cardPersonaName = document.getElementById('cholaGuiderPersonaName');
        if (cardPersonaName) cardPersonaName.textContent = persona.name;

        const cardPersonaTitle = document.getElementById('cholaGuiderPersonaTitle');
        if (cardPersonaTitle) cardPersonaTitle.textContent = persona.title;

        const cardSwitchLangLabel = document.getElementById('cholaGuiderSwitchLangLabel');
        if (cardSwitchLangLabel) cardSwitchLangLabel.textContent = persona.switchLang;

        // Update district indicator text
        this.updateActiveDistrict();
    }

    openGuider(targetKey) {
        const key = targetKey || this.activeDistrict || 'temple';
        this.activeGuiderTarget = key;

        const data = CholaGuiderKnowledge.landmarks[key] || CholaGuiderKnowledge.landmarks['temple'];
        const persona = CholaGuiderKnowledge.persona[this.lang];
        const isHi = this.lang === 'hi';

        const card = document.getElementById('cholaGuiderCard');
        const badge = document.getElementById('cholaGuiderDistrictBadge');
        const title = document.getElementById('cholaGuiderMonumentTitle');
        const summary = document.getElementById('cholaGuiderSummary');
        const history = document.getElementById('cholaGuiderHistory');
        const fact = document.getElementById('cholaGuiderFact');

        if (!card) return;

        if (badge) badge.textContent = isHi ? data.district_hi : data.district_en;
        if (title) title.textContent = isHi ? data.title_hi : data.title_en;
        if (summary) summary.textContent = isHi ? data.summary_hi : data.summary_en;
        if (history) history.textContent = isHi ? data.history_hi : data.history_en;
        if (fact) {
            const factPrefix = isHi ? '💡 क्या आप जानते हैं?' : '💡 Did you know?';
            const factText = isHi ? data.fact_hi : data.fact_en;
            fact.innerHTML = `<strong>${factPrefix}</strong> ${factText}`;
        }

        this.activeNarrationText = `${isHi ? data.title_hi : data.title_en}. ${isHi ? data.summary_hi : data.summary_en} ${isHi ? data.history_hi : data.history_en}`;

        this.updateGuiderVoiceButtonUI(false);
        card.classList.add('active');

        // Play discovery sound
        if (window.chroniclesHub && window.chroniclesHub.audio) {
            window.chroniclesHub.audio.playDiscovery();
        }
    }

    closeGuider() {
        const card = document.getElementById('cholaGuiderCard');
        if (card) card.classList.remove('active');
        this.stopGuiderSpeech();
    }

    toggleGuiderSpeech() {
        if (this.isSpeaking) {
            this.stopGuiderSpeech();
        } else {
            this.playGuiderSpeech(this.activeNarrationText);
        }
    }

    playGuiderSpeech(text) {
        if (!this.synth || !text) return;
        this.stopGuiderSpeech();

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
            this.updateGuiderVoiceButtonUI(true);
        };

        this.currentUtterance.onend = () => {
            this.isSpeaking = false;
            this.updateGuiderVoiceButtonUI(false);
        };

        this.currentUtterance.onerror = () => {
            this.isSpeaking = false;
            this.updateGuiderVoiceButtonUI(false);
        };

        this.synth.speak(this.currentUtterance);
    }

    stopGuiderSpeech() {
        if (this.synth) this.synth.cancel();
        this.isSpeaking = false;
        this.updateGuiderVoiceButtonUI(false);
    }

    replayGuiderSpeech() {
        this.stopGuiderSpeech();
        this.playGuiderSpeech(this.activeNarrationText);
    }

    updateGuiderVoiceButtonUI(isPlaying) {
        const voiceLabel = document.getElementById('cholaGuiderVoiceLabel');
        const voiceBtn = document.getElementById('cholaGuiderVoiceBtn');
        if (!voiceLabel || !voiceBtn) return;

        const persona = CholaGuiderKnowledge.persona[this.lang];
        if (isPlaying) {
            voiceBtn.innerHTML = `<i class="fa-solid fa-volume-high fa-beat"></i> <span id="cholaGuiderVoiceLabel">${persona.pauseVoice}</span>`;
            voiceBtn.classList.add('playing');
        } else {
            voiceBtn.innerHTML = `<i class="fa-solid fa-volume-high"></i> <span id="cholaGuiderVoiceLabel">${persona.playVoice}</span>`;
            voiceBtn.classList.remove('playing');
        }
    }

    /* ------------------------------------------------------------------------
       7. INTERACTION HANDLER & MODALS
       ------------------------------------------------------------------------ */
    interactWithTarget(data) {
        if (!data) return;

        if (window.chroniclesHub && window.chroniclesHub.audio) {
            window.chroniclesHub.audio.playClick();
        }

        // Check for specific interactive mini-game actions
        if (data.action === 'OPEN_ROYAL_MAP') {
            this.openRoyalMapModal();
            return;
        }
        if (data.action === 'OPEN_BATTLE_MAP') {
            this.openBattleMapModal();
            return;
        }
        if (data.action === 'OPEN_MARITIME_MAP') {
            this.openMaritimeMapModal();
            return;
        }
        if (data.action === 'OPEN_BRONZE_MINIGAME') {
            this.openBronzeMiniGameModal();
            return;
        }
        if (data.action === 'OPEN_IRRIGATION_PUZZLE') {
            this.openIrrigationMiniGameModal();
            return;
        }
        if (data.action === 'OPEN_TEMPLE_PUZZLE') {
            this.openTemplePuzzleModal();
            return;
        }

        // Default: Open Rich Dialogue & Inspection Modal
        this.openDialogueModal(data);
    }

    openDialogueModal(data) {
        const modal = document.getElementById('cholaDialogueModal');
        const badge = document.getElementById('cholaDialogueBadge');
        const title = document.getElementById('cholaDialogueTitle');
        const text = document.getElementById('cholaDialogueText');

        if (!modal) return;

        if (badge) badge.textContent = data.badge || 'HISTORICALLY VERIFIED';
        if (title) title.textContent = data.title || data.name;

        let bodyHTML = '';
        if (data.dialogue && data.dialogue.length > 0) {
            bodyHTML = data.dialogue.map(d => `<p class="dialogue-bubble"><i class="fa-solid fa-comment-dots"></i> "${d}"</p>`).join('');
        } else if (data.desc) {
            bodyHTML = `<p>${data.desc}</p>`;
        }
        if (text) text.innerHTML = bodyHTML;

        // Auto Narration trigger setup
        const narrateBtn = document.getElementById('cholaDialogueNarrateBtn');
        if (narrateBtn) {
            narrateBtn.onclick = () => {
                const speechText = (data.dialogue ? data.dialogue.join('. ') : data.desc) || '';
                this.speak(speechText);
            };
        }

        modal.classList.add('active');

        // Check quest completion triggers
        this.checkQuestProgress(data);
    }

    closeActiveModals() {
        const modals = document.querySelectorAll(
            '#cholaDialogueModal, #cholaRoyalMapModal, #cholaBattleMapModal, #cholaMaritimeMapModal, #cholaBronzeModal, #cholaIrrigationModal, #cholaTemplePuzzleModal, #cholaQuizModal, #cholaLearningScreenModal, #cholaPauseModal'
        );
        modals.forEach(m => m.classList.remove('active'));
        this.stopNarration();
    }

    isModalOpen() {
        return !!document.querySelector('.modal.active');
    }

    speak(text) {
        if (!this.synth || !text) return;
        this.stopNarration();
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 1.0;
        utter.pitch = 1.0;
        this.currentUtterance = utter;
        this.synth.speak(utter);
    }

    stopNarration() {
        if (this.synth && this.synth.speaking) {
            this.synth.cancel();
        }
        this.currentUtterance = null;
    }

    /* ------------------------------------------------------------------------
       8. INTERACTIVE MINI-GAMES & MAPS
       ------------------------------------------------------------------------ */
    // 1. Royal Expansion Map
    openRoyalMapModal() {
        const modal = document.getElementById('cholaRoyalMapModal');
        const list = document.getElementById('cholaRulerList');
        const details = document.getElementById('cholaRulerDetails');
        if (!modal || !window.CholaData) return;

        modal.classList.add('active');

        if (list) {
            list.innerHTML = '';
            window.CholaData.rulers.forEach((ruler, idx) => {
                const item = document.createElement('div');
                item.className = `ruler-tab-item ${idx === 3 ? 'active' : ''}`;
                item.innerHTML = `<strong>${ruler.name}</strong><small>${ruler.reign}</small>`;
                item.onclick = () => {
                    document.querySelectorAll('.ruler-tab-item').forEach(el => el.classList.remove('active'));
                    item.classList.add('active');
                    this.renderRulerDetails(ruler);
                };
                list.appendChild(item);
            });
        }

        // Default to Rajaraja I
        this.renderRulerDetails(window.CholaData.rulers[3]);
    }

    renderRulerDetails(ruler) {
        const details = document.getElementById('cholaRulerDetails');
        if (!details) return;

        details.innerHTML = `
            <div class="ruler-card-header">
                <span class="card-badge">${ruler.status}</span>
                <h3>${ruler.name}</h3>
                <p class="reign-tag"><i class="fa-solid fa-clock"></i> ${ruler.reign} • Capital: <strong>${ruler.capital}</strong></p>
            </div>
            <div class="ruler-card-body">
                <p><strong><i class="fa-solid fa-trophy"></i> Key Achievements:</strong> ${ruler.achievements}</p>
                <p><strong><i class="fa-solid fa-landmark"></i> Monumental Construction:</strong> ${ruler.construction}</p>
                <p><strong><i class="fa-solid fa-scale-balanced"></i> Administration:</strong> ${ruler.administration}</p>
                <p><strong><i class="fa-solid fa-shield-halved"></i> Major Campaigns:</strong> ${ruler.militaryCampaigns}</p>
                <p><strong><i class="fa-solid fa-palette"></i> Cultural Contribution:</strong> ${ruler.culturalContribution}</p>
            </div>
        `;
    }

    // 2. Military Campaign Battle Map
    openBattleMapModal() {
        const modal = document.getElementById('cholaBattleMapModal');
        const list = document.getElementById('cholaBattleList');
        const details = document.getElementById('cholaBattleDetails');
        if (!modal || !window.CholaData) return;

        modal.classList.add('active');

        if (list) {
            list.innerHTML = '';
            window.CholaData.battles.forEach((battle, idx) => {
                const item = document.createElement('div');
                item.className = `battle-tab-item ${idx === 0 ? 'active' : ''}`;
                const outcomeClass = battle.outcome.toLowerCase().replace(/[^a-z]/g, '_');
                item.innerHTML = `
                    <span class="battle-outcome-pill ${outcomeClass}">${battle.outcome}</span>
                    <strong>${battle.name}</strong>
                    <small>${battle.date}</small>
                `;
                item.onclick = () => {
                    document.querySelectorAll('.battle-tab-item').forEach(el => el.classList.remove('active'));
                    item.classList.add('active');
                    this.renderBattleDetails(battle);
                };
                list.appendChild(item);
            });
        }

        this.renderBattleDetails(window.CholaData.battles[0]);
    }

    renderBattleDetails(battle) {
        const details = document.getElementById('cholaBattleDetails');
        if (!details) return;

        details.innerHTML = `
            <div class="battle-card-header">
                <span class="card-badge">${battle.status}</span>
                <h3>${battle.name}</h3>
                <small><i class="fa-solid fa-calendar"></i> Approximate Date: ${battle.date}</small>
            </div>
            <div class="battle-card-body">
                <p><strong><i class="fa-solid fa-map-pin"></i> Location:</strong> ${battle.location}</p>
                <p><strong><i class="fa-solid fa-crosshairs"></i> Opponent Forces:</strong> ${battle.opponent}</p>
                <p><strong><i class="fa-solid fa-flag-checkered"></i> Outcome:</strong> <span class="battle-badge ${battle.outcome.toLowerCase().replace(/[^a-z]/g, '_')}">${battle.outcome}</span></p>
                <p><strong><i class="fa-solid fa-book-bookmark"></i> Historical Significance:</strong> ${battle.significance}</p>
                <div class="battle-route-box">
                    <strong><i class="fa-solid fa-route"></i> March Route:</strong>
                    <span>${battle.route.join(' ➔ ')}</span>
                </div>
            </div>
        `;
    }

    // 3. Indian Ocean Maritime Map
    openMaritimeMapModal() {
        const modal = document.getElementById('cholaMaritimeMapModal');
        if (modal) modal.classList.add('active');
    }

    // 4. Lost-Wax Bronze Casting Mini-Game
    openBronzeMiniGameModal() {
        const modal = document.getElementById('cholaBronzeModal');
        if (!modal) return;
        modal.classList.add('active');
        this.resetBronzeGame();
    }

    resetBronzeGame() {
        this.bronzeStep = 1;
        this.updateBronzeUI();
    }

    advanceBronzeGame() {
        if (this.bronzeStep < 6) {
            this.bronzeStep++;
            if (window.chroniclesHub) window.chroniclesHub.audio.playChisel();
            this.updateBronzeUI();

            if (this.bronzeStep === 6) {
                if (window.chroniclesHub) {
                    window.chroniclesHub.save.unlockAchievement('Master Sculptor');
                    window.chroniclesHub.audio.playDiscovery();
                }
            }
        }
    }

    updateBronzeUI() {
        const steps = [
            { num: 1, title: 'Step 1: Sculpting Beeswax Model', desc: 'Crafting the detailed figure of Nataraja out of pure beeswax and resin.' },
            { num: 2, title: 'Step 2: Coating with Alluvial Kaveri Clay', desc: 'Applying three fine layers of river clay and drying in the shade to form the mould.' },
            { num: 3, title: 'Step 3: Dewaxing in the Furnace', desc: 'Heating the mould over charcoal to melt and drain the wax, leaving a perfect hollow void.' },
            { num: 4, title: 'Step 4: Pouring Molten Panchaloha', desc: 'Pouring the sacred five-metal alloy (copper, tin, zinc, silver, gold) at 1,100°C.' },
            { num: 5, title: 'Step 5: Cooling & Breaking the Clay Mould', desc: 'Allowing the bronze to solidify, then gently chiseling away the outer burnt clay shell.' },
            { num: 6, title: 'Step 6: Sacred Polish & Finished Nataraja', desc: 'Engraving facial details and polishing the cosmic dancer into an eternal bronze masterpiece!' }
        ];

        const curr = steps[this.bronzeStep - 1];
        const titleEl = document.getElementById('cholaBronzeStepTitle');
        const descEl = document.getElementById('cholaBronzeStepDesc');
        const progressEl = document.getElementById('cholaBronzeProgress');
        const nextBtn = document.getElementById('cholaBronzeNextBtn');

        if (titleEl) titleEl.textContent = curr.title;
        if (descEl) descEl.textContent = curr.desc;
        if (progressEl) progressEl.style.width = `${(this.bronzeStep / 6) * 100}%`;
        if (nextBtn) {
            nextBtn.textContent = this.bronzeStep === 6 ? '✓ Masterpiece Complete!' : 'Proceed to Next Step ➔';
            nextBtn.disabled = this.bronzeStep === 6;
        }
    }

    // 5. Kaveri Irrigation Management Mini-Game
    openIrrigationMiniGameModal() {
        const modal = document.getElementById('cholaIrrigationModal');
        if (!modal) return;
        modal.classList.add('active');
        this.sluiceLevels = [50, 20, 80]; // Gate 1, 2, 3
        this.updateIrrigationUI();
    }

    adjustSluice(gateIdx, delta) {
        this.sluiceLevels[gateIdx] = Math.max(0, Math.min(100, this.sluiceLevels[gateIdx] + delta));
        if (window.chroniclesHub) window.chroniclesHub.audio.playWaterSplash();
        this.updateIrrigationUI();

        // Check win state (all fields balanced between 45% and 65%)
        const isBalanced = this.sluiceLevels.every(lvl => lvl >= 45 && lvl <= 65);
        if (isBalanced) {
            const statusEl = document.getElementById('cholaIrrigationStatus');
            if (statusEl) {
                statusEl.innerHTML = '<span class="status-success"><i class="fa-solid fa-circle-check"></i> Perfect Water Balance! Triple Rice Harvest Ensured!</span>';
            }
            if (window.chroniclesHub) {
                window.chroniclesHub.save.unlockAchievement('Irrigation Expert');
                window.chroniclesHub.audio.playDiscovery();
            }
        }
    }

    updateIrrigationUI() {
        [0, 1, 2].forEach(i => {
            const bar = document.getElementById(`cholaSluiceBar${i + 1}`);
            const text = document.getElementById(`cholaSluiceText${i + 1}`);
            if (bar) bar.style.height = `${this.sluiceLevels[i]}%`;
            if (text) text.textContent = `${this.sluiceLevels[i]}%`;
        });
    }

    // 6. Temple Construction Puzzle
    openTemplePuzzleModal() {
        const modal = document.getElementById('cholaTemplePuzzleModal');
        if (modal) modal.classList.add('active');
    }

    /* ------------------------------------------------------------------------
       9. QUEST TRACKER & KNOWLEDGE INTEGRATION
       ------------------------------------------------------------------------ */
    initHUD() {
        const closeModalsBtns = document.querySelectorAll('.chola-modal-close');
        closeModalsBtns.forEach(btn => {
            btn.onclick = () => this.closeActiveModals();
        });

        const quizTriggerBtn = document.getElementById('cholaOpenQuizBtn');
        if (quizTriggerBtn) {
            quizTriggerBtn.onclick = () => this.openQuizModal();
        }

        const summaryTriggerBtn = document.getElementById('cholaOpenSummaryBtn');
        if (summaryTriggerBtn) {
            summaryTriggerBtn.onclick = () => this.openFinalLearningScreen();
        }

        const bronzeNextBtn = document.getElementById('cholaBronzeNextBtn');
        if (bronzeNextBtn) {
            bronzeNextBtn.onclick = () => this.advanceBronzeGame();
        }
    }

    updateQuestHUD() {
        if (!window.CholaData) return;
        const currentQuest = window.CholaData.quests[this.currentQuestIndex];
        const titleEl = document.getElementById('cholaHUDQuestTitle');
        const objEl = document.getElementById('cholaHUDQuestObj');

        if (titleEl && objEl && currentQuest) {
            titleEl.innerHTML = `<i class="fa-solid fa-scroll"></i> Mission ${this.currentQuestIndex + 1}: ${currentQuest.title}`;
            objEl.textContent = currentQuest.objective;
        }
    }

    checkQuestProgress(targetData) {
        if (!window.CholaData) return;
        const currentQuest = window.CholaData.quests[this.currentQuestIndex];
        if (!currentQuest) return;

        if (targetData.district === currentQuest.district || (currentQuest.district === 'palace' && targetData.meta?.isKing)) {
            if (!this.completedQuests.has(currentQuest.id)) {
                this.completedQuests.add(currentQuest.id);
                if (window.chroniclesHub) {
                    window.chroniclesHub.save.markQuestCompleted(currentQuest.id);
                    window.chroniclesHub.save.unlockAchievement(currentQuest.badge);
                    window.chroniclesHub.audio.playDiscovery();
                }

                if (window.showToast) {
                    window.showToast(`Mission Completed: ${currentQuest.title} (+${currentQuest.rewardXP} XP)!`);
                }

                if (this.currentQuestIndex < window.CholaData.quests.length - 1) {
                    this.currentQuestIndex++;
                    this.updateQuestHUD();
                }
            }
        }
    }

    updateMinimap() {
        const minimap = document.getElementById('cholaMinimapCanvas');
        if (!minimap || !this.player) return;
        const ctx = minimap.getContext('2d');
        if (!ctx) return;

        ctx.clearRect(0, 0, minimap.width, minimap.height);

        // Center on minimap
        const centerX = minimap.width / 2;
        const centerY = minimap.height / 2;
        const scale = 0.28;

        // Draw Player probe indicator (Cyan triangle)
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(-this.cameraAngleH);

        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(-4, 6);
        ctx.lineTo(4, 6);
        ctx.closePath();
        ctx.fillStyle = '#00f0ff';
        ctx.fill();
        ctx.restore();

        // Draw Interactive POIs relative to player
        this.interactiveObjects.forEach(obj => {
            const relX = (obj.position.x - this.player.position.x) * scale;
            const relZ = (obj.position.z - this.player.position.z) * scale;

            if (Math.hypot(relX, relZ) < 55) {
                ctx.beginPath();
                ctx.arc(centerX + relX, centerY + relZ, 3, 0, Math.PI * 2);
                ctx.fillStyle = obj.userData?.data?.isNPC ? '#fca311' : '#ffb703';
                ctx.fill();
            }
        });
    }

    /* ------------------------------------------------------------------------
       10. DYNAMIC CIVILIZATIONS QUIZ SYSTEM
       ------------------------------------------------------------------------ */
    openQuizModal() {
        const modal = document.getElementById('cholaQuizModal');
        if (!modal || !window.CholaData) return;
        modal.classList.add('active');

        this.quizCurrentQuestion = 0;
        this.quizScore = 0;
        this.renderQuizQuestion();
    }

    renderQuizQuestion() {
        const container = document.getElementById('cholaQuizContent');
        if (!container || !window.CholaData) return;

        const questions = window.CholaData.quizQuestions;
        if (this.quizCurrentQuestion >= questions.length) {
            this.renderQuizResult();
            return;
        }

        const q = questions[this.quizCurrentQuestion];
        container.innerHTML = `
            <div class="quiz-question-header">
                <span class="quiz-step-tag">Question ${this.quizCurrentQuestion + 1} of ${questions.length}</span>
                <h3>${q.question}</h3>
            </div>
            <div class="quiz-options-list">
                ${q.options.map((opt, i) => `
                    <button class="quiz-option-btn" onclick="window.cholaGame.answerQuiz(${i})">
                        <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                        <span>${opt}</span>
                    </button>
                `).join('')}
            </div>
        `;
    }

    answerQuiz(selectedIdx) {
        const questions = window.CholaData.quizQuestions;
        const q = questions[this.quizCurrentQuestion];
        const isCorrect = selectedIdx === q.correctAnswer;

        if (isCorrect) {
            this.quizScore++;
            if (window.chroniclesHub) window.chroniclesHub.audio.playDiscovery();
        } else {
            if (window.chroniclesHub) window.chroniclesHub.audio.playClick();
        }

        const container = document.getElementById('cholaQuizContent');
        if (!container) return;

        container.innerHTML = `
            <div class="quiz-feedback-box ${isCorrect ? 'correct' : 'wrong'}">
                <h4><i class="fa-solid ${isCorrect ? 'fa-circle-check' : 'fa-circle-xmark'}"></i> ${isCorrect ? 'Correct!' : 'Incorrect'}</h4>
                <p>${q.explanation}</p>
                <button class="primary-btn" onclick="window.cholaGame.nextQuizQuestion()">Next Question ➔</button>
            </div>
        `;
    }

    nextQuizQuestion() {
        this.quizCurrentQuestion++;
        this.renderQuizQuestion();
    }

    renderQuizResult() {
        const container = document.getElementById('cholaQuizContent');
        if (!container) return;

        const total = window.CholaData.quizQuestions.length;
        const percent = Math.round((this.quizScore / total) * 100);

        if (percent >= 60 && window.chroniclesHub) {
            window.chroniclesHub.save.unlockAchievement('Chola Scholar');
        }

        container.innerHTML = `
            <div class="quiz-final-box">
                <div class="quiz-score-circle">
                    <strong>${percent}%</strong>
                    <small>${this.quizScore} / ${total} Correct</small>
                </div>
                <h3>${percent >= 80 ? 'Master Chola Scholar! 🎓' : 'Historical Explorer Complete!'}</h3>
                <p>You have demonstrated profound knowledge of Chola architecture, hydraulic irrigation, bronze statuary, and international naval warfare.</p>
                <button class="primary-btn" onclick="window.cholaGame.closeActiveModals()">Return to Exploration</button>
            </div>
        `;
    }

    /* ------------------------------------------------------------------------
       11. FINAL LEARNING SUMMARY SCREEN
       ------------------------------------------------------------------------ */
    openFinalLearningScreen() {
        const modal = document.getElementById('cholaLearningScreenModal');
        const container = document.getElementById('cholaLearningSummaryBody');
        if (!modal || !container || !window.CholaData) return;

        const totalDistricts = 12;
        const explored = window.chroniclesHub ? Object.keys(window.chroniclesHub.save.data.exploredDistricts).length : 6;
        const percent = Math.min(100, Math.round((explored / totalDistricts) * 100));

        container.innerHTML = `
            <div class="learning-stat-banner">
                <div class="stat-pill"><strong>${percent}%</strong><span>World Explored</span></div>
                <div class="stat-pill"><strong>${this.completedQuests.size} / 8</strong><span>Missions Completed</span></div>
                <div class="stat-pill"><strong>${window.chroniclesHub ? Object.keys(window.chroniclesHub.save.data.achievements).length : 2}</strong><span>Achievements</span></div>
            </div>

            <div class="learning-section-card">
                <h4><i class="fa-solid fa-graduation-cap"></i> What You Learned</h4>
                <ul>
                    <li>How 130,000 tonnes of granite were assembled without mortar into the 216-foot Brihadeeswarar Vimana.</li>
                    <li>How seasonal monsoon rains in Eri tanks were regulated by stone Kalingu sluices to nourish three annual rice harvests.</li>
                    <li>How the lost-wax (cire-perdue) technique produced the internationally celebrated Nataraja bronzes.</li>
                    <li>How Rajendra Chola's naval fleet crossed 1,500 nautical miles in 1025 CE to safeguard sea routes to China.</li>
                </ul>
            </div>

            <div class="learning-section-card">
                <h4><i class="fa-solid fa-magnifying-glass-location"></i> What You Have Not Explored Yet</h4>
                <p>${percent < 100 ? 'Several historical districts and citizen dialogues remain undiscovered. Continue venturing into the Military Camp, Naval Docks, and Residential Quarters!' : 'Astonishing! You have thoroughly explored all 12 districts of the Chola Empire!'}</p>
            </div>
        `;

        modal.classList.add('active');
    }
}

// Global Singleton Instance
window.cholaGame = new CholaGameEngine();
