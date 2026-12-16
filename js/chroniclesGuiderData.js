/**
 * ============================================================================
 * CHRONICLES OF BHARAT: BILINGUAL HISTORICAL GUIDER DATA ("मार्गदर्शक / MARGDARSHAK")
 * Complete Architectural, Cultural & Historical Knowledge Base (English & Hindi)
 * 100% Coverage for all 36 Landmarks across Ancient, Medieval, and Modern Eras
 * ============================================================================
 */

const ChroniclesGuiderData = {
    // Guider Persona Details
    persona: {
        en: {
            name: "Acharya Margdarshak",
            title: "Chronicles 3D Heritage Guide",
            intro: "Namaste, Explorer! I am your historical guide. As you walk through this reconstructed era, I will reveal the history, architectural wonders, and secrets of every monument and relic you encounter.",
            nearPrompt: "Press [E] or click to hear the guide explain this landmark.",
            playVoice: "Listen Narration",
            pauseVoice: "Pause Narration",
            replayVoice: "Replay Narration",
            switchLang: "भाषा बदलें (Hindi)",
            exitHint: "Press [Esc] to return"
        },
        hi: {
            name: "आचार्य मार्गदर्शक",
            title: "क्रॉनिकल्स 3D इतिहास मार्गदर्शक",
            intro: "नमस्ते, अन्वेषक! मैं आपका ऐतिहासिक मार्गदर्शक हूँ। जैसे-जैसे आप इस युग में विचरण करेंगे, मैं आपके समक्ष यहाँ के प्रत्येक स्मारक, वास्तुकला और अवशेष के ऐतिहासिक रहस्यों को उजागर करूँगा।",
            nearPrompt: "[E] दबाएं या इस ऐतिहासिक स्थल का विवरण सुनने के लिए क्लिक करें।",
            playVoice: "विवरण सुनें",
            pauseVoice: "रोकें",
            replayVoice: "पुनः सुनें",
            switchLang: "Change to English",
            exitHint: "वापस जाने के लिए [Esc] दबाएं"
        }
    },

    // Visuals & Landmarks Database across all Chronicles
    visuals: {
        // ====================================================================
        // ANCIENT HISTORY 1: INDUS VALLEY CIVILIZATION (c. 2600 - 1900 BCE)
        // ====================================================================
        "great_bath": {
            id: "great_bath",
            eraId: "indus",
            title_en: "The Great Bath of Mohenjo-daro",
            title_hi: "मोहनजोदड़ो का महान स्नानागार",
            era_en: "Indus Valley Civilization • c. 2500 BCE",
            era_hi: "सिंधु घाटी सभ्यता • लगभग 2500 ईसा पूर्व",
            summary_en: "A monumental public water basin exhibiting the world's earliest known municipal hydraulic engineering, sealed with natural bitumen tar.",
            summary_hi: "विश्व के प्राचीनतम सार्वजनिक जलकुंडों में से एक, जिसमें प्राकृतिक बिटुमेन (तारकोल) का उपयोग कर जल-अवरोधक तकनीक का बेजोड़ प्रमाण मिलता है।",
            deep_history_en: "Discovered at Mohenjo-daro (Sindh), the Great Bath measures approximately 11.83 meters by 7.01 meters, with a depth of 2.43 meters. Two wide staircases lead down into the tank from north and south. The structure was built with finely fitted burnt bricks laid in gypsum plaster and sealed with a 3-centimeter thick layer of natural bitumen (tar), preventing any water leakage. Historians widely believe it was used for sacred ritual purification rather than daily recreation.",
            deep_history_hi: "मोहनजोदड़ो में खोजा गया यह स्नानागार 11.83 मीटर लंबा, 7.01 मीटर चौड़ा और 2.43 मीटर गहरा है। उत्तर और दक्षिण दिशाओं से पक्की सीढ़ियाँ नीचे उतरती हैं। इसके निर्माण में 1:2:4 अनुपात की पक्की ईंटों को जिप्सम गारे में जोड़कर और 3 सेमी मोटी प्राकृतिक बिटुमेन की परत चढ़ाकर वाटरप्रूफ बनाया गया था। इतिहासकार इसे धार्मिक और सामूहिक शुद्धि स्नान का प्रमुख केंद्र मानते हैं।",
            fact_en: "Standard Harappan burnt bricks strictly maintained a 1:2:4 ratio (thickness : width : length) across thousands of kilometers!",
            fact_hi: "हड़प्पा सभ्यता की पक्की ईंटें हजारों किलोमीटर दूर तक एक समान अनुपात (1:2:4) में बनाई जाती थीं!"
        },
        "lothal_dock": {
            id: "lothal_dock",
            eraId: "indus",
            title_en: "Lothal Tidal Dockyard & Maritime Port",
            title_hi: "लोथल का प्राचीन ज्वारीय गोदी (डॉकयार्ड)",
            era_en: "Indus Valley Civilization • c. 2400 BCE",
            era_hi: "सिंधु घाटी सभ्यता • लगभग 2400 ईसा पूर्व",
            summary_en: "The world's earliest known tidal dock basin connected via the Bhogavo River to the Gulf of Khambhat, facilitating maritime trade with Mesopotamia.",
            summary_hi: "विश्व की प्राचीनतम ज्वारीय गोदी जो भोगावो नदी द्वारा खंभात की खाड़ी से जुड़ी थी, जिससे मेसोपोटामिया तक समुद्री व्यापार संचालित होता था।",
            deep_history_en: "Lothal (Gujarat) possessed a sophisticated trapezoidal brick basin measuring 214 by 36 meters. Harappan marine engineers mastered the tidal flow of the Arabian Sea, designing a lock-gate sluice system that allowed wooden sailing ships to float in during high tide, load carnelian beads and cotton, and depart safely when the tide receded. Seals inscribed with Indus script have been found as far as Ur and Kish in ancient Mesopotamia (called 'Meluhha').",
            deep_history_hi: "लोथल (गुजरात) में 214 मीटर लंबा और 36 मीटर चौड़ा पक्की ईंटों का विशाल जलाशय मिला है। हड़प्पा के इंजीनियरों ने ज्वार-भाटे के विज्ञान का उपयोग कर स्लुइस गेट प्रणाली बनाई थी। उच्च ज्वार में जहाज गोदी में प्रवेश करते, कार्नेलियन मनके, हाथीदांत और सूती वस्त्र लोड करते, और भाटे के साथ मेसोपोटामिया (मेलुहा) की ओर रवाना होते थे।",
            fact_en: "Lothal was the ancient world's foremost bead-manufacturing and gem-polishing center.",
            fact_hi: "लोथल प्राचीन विश्व का सबसे बड़ा मनका निर्माण और रत्न तराशने का केंद्र था।"
        },
        "priest_king": {
            id: "priest_king",
            eraId: "indus",
            title_en: "The Priest-King of Mohenjo-daro",
            title_hi: "मोहनजोदड़ो के पुरोहित राजा की प्रतिमा",
            era_en: "Indus Valley Civilization • c. 2000 BCE",
            era_hi: "सिंधु घाटी सभ्यता • लगभग 2000 ईसा पूर्व",
            summary_en: "A world-renowned steatite sculpture depicting a bearded dignitary draped in an embroidered trefoil-patterned shawl.",
            summary_hi: "सेलखड़ी (स्टीएटाइट) पत्थर से तराशी गई दाढ़ी वाले गणमान्य व्यक्ति की प्रसिद्ध प्रतिमा, जिसने तिपत्तिया (ट्रेफ़ॉइल) अलंकरण वाली शॉल ओढ़ रखी है।",
            deep_history_en: "Unearthed at Mohenjo-daro in 1927, this 17.5 cm steatite statuette portrays an elite citizen with neatly combed hair, a filleted diadem on his forehead, and half-closed contemplative eyes that once held shell inlays. His right arm wears an armband with an amulet. The trefoil motif on his shawl was originally filled with crimson red pigment, indicating advanced textile printing and dyeing techniques.",
            deep_history_hi: "1927 में खोजी गई यह 17.5 सेंटीमीटर की प्रतिमा एक उच्च पदस्थ व्यक्ति को दर्शाती है। माथे पर सोने का पट्टीनुमा मुकुट, करीने से संवारी दाढ़ी और ध्यानमग्न नेत्र इस सभ्यता की मूर्तिकला की उत्कृष्टता दर्शाते हैं। शॉल पर बने तिपत्तिया रूपांकन में लाल रंग भरा हुआ था, जो वस्त्र रंगाई और छपाई के उच्च ज्ञान को प्रमाणित करता है।",
            fact_en: "Steatite (soapstone) was baked at temperatures over 1000°C to achieve a durable white glazed surface.",
            fact_hi: "सेलखड़ी पत्थर को 1000 डिग्री सेल्सियस से अधिक तापमान पर पकाकर कठोर और चमकदार बनाया जाता था।"
        },

        // ====================================================================
        // ANCIENT HISTORY 2: MAURYA EMPIRE (c. 322 – 185 BCE)
        // ====================================================================
        "ashoka_pillar": {
            id: "ashoka_pillar",
            eraId: "maurya",
            title_en: "Ashoka's Lion Capital of Sarnath",
            title_hi: "सारनाथ का अशोक सिंह स्तंभ",
            era_en: "Maurya Empire • c. 250 BCE",
            era_hi: "मौर्य साम्राज्य • लगभग 250 ईसा पूर्व",
            summary_en: "The national emblem of modern India: a single block of polished Chunar sandstone crowned by four Asiatic lions radiating righteous sovereignty.",
            summary_hi: "भारत का राष्ट्रीय प्रतीक: चुनार के बलुआ पत्थर से निर्मित एकाश्म स्तंभ, जिस पर चार दिशाओं में गर्जना करते सिंह और धर्मचक्र सुशोभित हैं।",
            deep_history_en: "Commissioned by Emperor Ashoka the Great at Sarnath, where Gautama Buddha delivered his first sermon (Dharmachakrapravartana). Monolithically carved from buff Chunar sandstone, it features the legendary mirror-like Mauryan polish. Four lions stand back-to-back atop an abacus adorned with an elephant, a galloping horse, a bull, and a lion, separated by 24-spoke Dharma Chakras.",
            deep_history_hi: "सम्राट अशोक द्वारा सारनाथ में स्थापित, जहाँ भगवान बुद्ध ने अपना प्रथम धर्मोपदेश दिया था। यह चुनार के एक ही बलुआ पत्थर से तराशा गया है और इसकी सतह पर शीशे जैसी अद्वितीय 'मौर्य पॉलिश' की गई है। शीर्ष पर चार एशियाई सिंह चारों दिशाओं में धर्म और शांति का संदेश देते हैं। नीचे 24 तीलियों वाला धर्मचक्र, गज, अश्व, बैल और सिंह उत्कीर्ण हैं।",
            fact_en: "The mirror-like Mauryan polish has resisted weathering and oxidation for over 2,250 years without losing its sheen!",
            fact_hi: "मौर्यकालीन पॉलिश इतनी उन्नत थी कि 2,250 वर्षों बाद भी इसकी चमक कांच जैसी बरकरार है!"
        },
        "sanchi_stupa": {
            id: "sanchi_stupa",
            eraId: "maurya",
            title_en: "The Great Stupa at Sanchi",
            title_hi: "सांची का महान बौद्ध स्तूप",
            era_en: "Maurya Empire • c. 3rd Century BCE",
            era_hi: "मौर्य साम्राज्य • तीसरी शताब्दी ईसा पूर्व",
            summary_en: "A monumental hemispherical Buddhist sanctuary surrounded by intricately carved ceremonial Torana gateways.",
            summary_hi: "एक विशाल अर्धगोलाकार बौद्ध स्मारक, जिसके चारों ओर जातक कथाओं से अलंकृत भव्य तोरण द्वार स्थापित हैं।",
            deep_history_en: "Originally founded by Ashoka over the holy relics of the Buddha, the stupa was built in brick and later encased in stone during the Shunga period. At the pinnacle sits the 'chhatra' (umbrella) inside the 'harmika', symbolizing the three jewels of Buddhism: Buddha, Dharma, and Sangha. Pilgrims performed sacred clockwise circumambulation (pradakshina) along the stone balustrades.",
            deep_history_hi: "मूल रूप से सम्राट अशोक द्वारा भगवान बुद्ध के पवित्र अवशेषों पर इस ईंट स्तूप की नींव रखी गई थी। शीर्ष पर बनी 'हर्मिका' और तीन छत्र बौद्ध धर्म के त्रिरत्न (बुद्ध, धम्म, संघ) का प्रतीक हैं। इसके चारों दिशाओं के तोरण द्वारों पर भगवान बुद्ध के पूर्व जन्मों (जातक कथाओं) और अशोक के जीवन की घटनाओं को अद्भुत बारीकी से उकेरा गया है।",
            fact_en: "The intricate stone carvings on Sanchi's Toranas were sponsored not just by kings, but by ivory-carver guilds and common citizens!",
            fact_hi: "सांची के तोरण द्वारों की नक्काशी का खर्च केवल राजाओं ने नहीं, बल्कि विदिशा के हाथीदांत शिल्पकारों और व्यापारियों की श्रेणियों ने उठाया था!"
        },
        "pataliputra_pillars": {
            id: "pataliputra_pillars",
            eraId: "maurya",
            title_en: "Pataliputra Imperial Pillared Durbar",
            title_hi: "पाटलिपुत्र का 80-स्तंभों वाला मौर्य राजदरबार",
            era_en: "Maurya Empire • c. 300 BCE",
            era_hi: "मौर्य साम्राज्य • लगभग 300 ईसा पूर्व",
            summary_en: "The grand 80-pillared audience hall of Chandragupta Maurya and Ashoka described by Greek ambassador Megasthenes as rivaling Susa and Ecbatana.",
            summary_hi: "चंद्रगुप्त मौर्य और अशोक का 80 स्तंभों वाला विशाल राजसभा मंडप, जिसकी भव्यता की प्रशंसा यूनानी राजदूत मेगस्थनीज ने अपनी 'इंडिका' में की थी।",
            deep_history_en: "Excavated at Kumhrar (Patna, Bihar), this imperial hall featured eighty colossal monolithic sandstone pillars arranged in eight parallel rows of ten. Each pillar stood over 9 meters tall with pristine Mauryan polish. Surrounding the city was a massive moat connected to the Son and Ganga rivers, alongside a wooden palisade with 570 towers and 64 gates.",
            deep_history_hi: "पटना के कुम्हरार में उत्खनन से मिले इस राजदरबार में 10-10 की आठ कतारों में 80 विशाल एकाश्म स्तंभ लगे थे। प्रत्येक स्तंभ 9 मीटर से ऊंचा था। मेगस्थनीज ने लिखा था कि पाटलिपुत्र गंगा और सोन नदियों के संगम पर बसा 15 किमी लंबा नगर था, जिसके चारों ओर 570 बुर्ज और 64 प्रवेश द्वारों वाली विशाल प्राचीर थी।",
            fact_en: "Megasthenes wrote that Pataliputra had municipal boards managing trade, sanitation, vital statistics, and foreign travelers!",
            fact_hi: "पाटलिपुत्र में विदेशी नागरिकों की देखभाल, उद्योग, कर और जन्म-मृत्यु पंजीकरण के लिए 6 विशेष प्रशासनिक समितियां कार्यरत थीं!"
        },
        "rock_edicts": {
            id: "rock_edicts",
            eraId: "maurya",
            title_en: "Ashokan Major Rock Edicts & Dhamma Decrees",
            title_hi: "सम्राट अशोक के चतुर्दश बृहद शिलालेख एवं धम्म लिपि",
            era_en: "Maurya Empire • c. 257 BCE",
            era_hi: "मौर्य साम्राज्य • लगभग 257 ईसा पूर्व",
            summary_en: "Massive natural rock boulders engraved across the empire in Brahmi and Kharosthi scripts promulgating tolerance, non-violence, and moral ethics.",
            summary_hi: "साम्राज्य भर में ब्राह्मी और खरोष्ठी लिपि में चट्टानों पर उत्कीर्ण सम्राट अशोक के अमर संदेश, जो सर्वधर्म समभाव, अहिंसा और सदाचार का उपदेश देते हैं।",
            deep_history_en: "Following the devastating Kalinga War (261 BCE), Emperor Ashoka renounced aggressive territorial conquest (Bherighosha) in favor of righteous moral conquest (Dhammaghosha). He inscribed fourteen Major Rock Edicts at Girnar, Kalsi, Dhauli, and Shahbazgarhi. These edicts outlawed animal cruelty, mandated medicinal botanical gardens, granted equal judicial protection to all citizens, and dispatched peace emissaries to Greece, Syria, and Sri Lanka.",
            deep_history_hi: "कलिंग युद्ध (261 ईसा पूर्व) के भीषण संहार के बाद सम्राट अशोक ने भेरीघोष के स्थान पर धम्मघोष अपनाया। उन्होंने गिरनार, कालसी, धौली आदि स्थानों पर प्राकृतिक चट्टानों पर 14 बृहद शिलालेख खुदवाए। इनमें पशुबलि का निषेध, मनुष्यों व पशुओं के लिए औषधालय, माता-पिता की सेवा और पड़ोसी यूनानी व सीरियाई राज्यों तक शांति दूत भेजने का ऐतिहासिक उल्लेख है।",
            fact_en: "James Prinsep successfully deciphered the ancient Brahmi script of Ashokan edicts in 1837, unlocking centuries of lost Indian history!",
            fact_hi: "1837 में जेम्स प्रिंसेप ने अशोक के शिलालेखों की प्राचीन ब्राह्मी लिपि को पढ़ने में पहली बार सफलता प्राप्त की थी!"
        },

        // ====================================================================
        // ANCIENT HISTORY 3: GUPTA PERIOD (c. 320 – 550 CE)
        // ====================================================================
        "nalanda_monastery": {
            id: "nalanda_monastery",
            eraId: "gupta",
            title_en: "Nalanda Mahavihara International University",
            title_hi: "नालंदा महाविहार अंतरराष्ट्रीय विश्वविद्यालय",
            era_en: "Gupta Period & Classical Golden Age • c. 450 CE",
            era_hi: "गुप्त काल एवं शास्त्रीय स्वर्ण युग • लगभग 450 ईस्वी",
            summary_en: "The ancient world's premier residential university, hosting over 10,000 scholars from across Asia in philosophy, astronomy, mathematics, and medicine.",
            summary_hi: "प्राचीन विश्व का सर्वश्रेष्ठ आवासीय विश्वविद्यालय, जहाँ एशिया भर से आए 10,000 से अधिक छात्र दर्शन, खगोल, गणित और आयुर्वेद का अध्ययन करते थे।",
            deep_history_en: "Founded under the patronage of Gupta Emperor Kumaragupta I (Shakraditya), Nalanda was celebrated for its multi-tiered terracotta brick monasteries (viharas) and its legendary 9-storey library, the Dharmaganja, comprising Ratnasagara, Ratnodadhi, and Ratnaranjaka. Chinese pilgrim Xuanzang spent years studying Yogacara philosophy here, praising the stringent oral entrance examinations.",
            deep_history_hi: "गुप्त सम्राट कुमारगुप्त प्रथम के काल में स्थापित नालंदा विश्वविद्यालय में 9 मंजिला विशाल पुस्तकालय 'धर्मगंज' था। चीन के प्रसिद्ध यात्री ह्वेनसांग ने यहाँ रहकर बौद्ध दर्शन का गहरा अध्ययन किया। विश्वविद्यालय में प्रवेश पाने के लिए द्वारपाल द्वारा ली जाने वाली कठिन मौखिक परीक्षा उत्तीर्ण करनी होती थी।",
            fact_en: "Over 200 surrounding villages donated their agricultural revenues to provide free lodging, food, and tuition for all Nalanda students!",
            fact_hi: "200 से अधिक गांवों का राजस्व नालंदा को दान में मिलता था, जिससे सभी छात्रों को निःशुल्क शिक्षा, भोजन और आवास प्राप्त होता था!"
        },
        "iron_pillar": {
            id: "iron_pillar",
            eraId: "gupta",
            title_en: "The Rust-Resistant Iron Pillar of Delhi",
            title_hi: "दिल्ली का जंग-रोधी लौह स्तंभ",
            era_en: "Gupta Period • c. 400 CE",
            era_hi: "गुप्त काल • लगभग 400 ईस्वी",
            summary_en: "A 6-tonne metallurgical marvel that has resisted corrosion for over 1,600 years under open monsoon skies without a single trace of rust.",
            summary_hi: "6 टन वजनी धातु विज्ञान का अद्वितीय चमत्कार, जो 1,600 से अधिक वर्षों से खुले आसमान और मानसून में भी जंग-मुक्त खड़ा है।",
            deep_history_en: "Cast during the reign of Emperor Chandragupta II Vikramaditya, this 7.2-meter forge-welded wrought iron column stands inside the Qutb Complex. Modern metallurgical electron microscopy revealed that ancient Indian blacksmiths created a protective passive film of crystalline iron hydrogen phosphate hydrate (misawite) due to high phosphorus content and the absence of sulfur.",
            deep_history_hi: "सम्राट चंद्रगुप्त द्वितीय विक्रमादित्य के शासनकाल में निर्मित यह 7.2 मीटर ऊंचा स्तंभ प्राचीन भारत के उन्नत धातु विज्ञान का जीवंत प्रमाण है। आधुनिक शोध से पता चला है कि लौह शिल्पकारों ने उच्च फास्फोरस और चारकोल भट्टी का उपयोग किया, जिससे इसके ऊपर 'मिसावाइट' की सुरक्षात्मक परत बन गई जो जंग को कभी लगने नहीं देती।",
            fact_en: "The pillar bears a six-line Sanskrit inscription in Gupta Brahmi script celebrating King Chandra's trans-Indus victories!",
            fact_hi: "इस स्तंभ पर गुप्त ब्राह्मी लिपि में उत्कीर्ण 6 पंक्तियों का संस्कृत शिलालेख राजा चंद्र के शौर्य और सिंधु विजय का गान करता है!"
        },
        "aryabhata_observatory": {
            id: "aryabhata_observatory",
            eraId: "gupta",
            title_en: "Aryabhata's Astronomical Observatory & Armillary Sphere",
            title_hi: "आर्यभट की खगोलीय वेधशाला एवं खगोल-यंत्र",
            era_en: "Gupta Period • 476 – 550 CE",
            era_hi: "गुप्त काल • 476 – 550 ईस्वी",
            summary_en: "The birthplace of modern trigonometry, the concept of zero, and the revolutionary discovery that the Earth rotates on its own axis.",
            summary_hi: "आधुनिक त्रिकोणमिति, शून्य की संकल्पना और यह क्रांतिकारी खोज कि पृथ्वी अपनी धुरी पर घूमती है, इसी वेधशाला में हुई थी।",
            deep_history_en: "Working in Taregana near Kusumapura (Patna), the master astronomer-mathematician Aryabhata composed his masterwork 'Aryabhatiya' at age 23 in 499 CE. He accurately calculated pi to four decimal places (3.1416), determined the solar year to 365.258 days, proved that lunar and solar eclipses are caused by planetary shadows rather than mythical demons, and formulated algorithms for square and cube roots.",
            deep_history_hi: "पाटलिपुत्र के समीप तारेगना में कार्यरत महान गणितज्ञ और खगोलशास्त्री आर्यभट ने 499 ईस्वी में 'आर्यभटीय' ग्रंथ की रचना की। उन्होंने पाई का सटीक मान (3.1416) निकाला, पृथ्वी की परिधि की गणना की, और सिद्ध किया कि चंद्रग्रहण और सूर्यग्रहण केवल छाया के कारण होते हैं न कि किसी पौराणिक राहु-केतु द्वारा।",
            fact_en: "Aryabhata proposed that the Earth rotates daily on its axis nearly 1,000 years before Copernicus in Europe!",
            fact_hi: "आर्यभट ने कोपरनिकस से 1,000 वर्ष पूर्व ही सिद्ध कर दिया था कि पृथ्वी अपनी धुरी पर दैनिक घूर्णन करती है!"
        },
        "ajanta_caves": {
            id: "ajanta_caves",
            eraId: "gupta",
            title_en: "Ajanta Rock-Cut Chaitya Cave Sanctuary",
            title_hi: "अजंता की शैलकृत बौद्ध चैत्य गुफा एवं भित्तिचित्र",
            era_en: "Gupta & Vakataka Classical Era • c. 5th Century CE",
            era_hi: "गुप्त एवं वाकाटक शास्त्रीय युग • लगभग 5वीं शताब्दी",
            summary_en: "Spectacular horseshoe cliff sanctuaries adorned with world-renowned fresco murals of Padmapani and Vajrapani depicting compassionate enlightenment.",
            summary_hi: "सह्याद्रि की घोड़े की नाल जैसी घाटी में तराशी गई 30 गुफाएं, जिनमें पद्मपाणि और वज्रपाणि बोधिसत्व के अद्वितीय भित्तिचित्र विश्व-प्रसिद्ध हैं।",
            deep_history_en: "Carved into the sheer basalt cliffs of the Waghora River gorge under the patronage of the Vakataka dynasty (allied by marriage to the Gupta Empire). The chaitya halls feature ribbed vaulted ceilings mimicking wooden architecture, stupa reliquaries carved with standing Buddha figures, and world-heritage mural tempera paintings executed with natural pigments like lapis lazuli and red ochre.",
            deep_history_hi: "वाघोरा नदी की खड़ी बेसाल्ट चट्टानों को काटकर बनाई गई ये गुफाएं भारतीय चित्रकला का स्वर्ण युग दर्शाती हैं। गुफा संख्या 1 में अंकित 'बोधिसत्व पद्मपाणि' का चित्र अपने त्रिभंग मुद्रामय सौम्य रूप और नीले कमल के लिए विश्व कला इतिहास में अद्वितीय स्थान रखता है। इन रंगों को वनस्पति और प्राकृतिक पत्थरों से तैयार किया गया था।",
            fact_en: "Ajanta caves remained forgotten and hidden beneath dense jungle vines for over a millennium until British officer John Smith rediscovered them while tiger hunting in 1819!",
            fact_hi: "अजंता की गुफाएं 1,000 से अधिक वर्षों तक घने जंगलों में छिपी रहीं, जिन्हें 1819 में ब्रिटिश अधिकारी जॉन स्मिथ ने बाघ के शिकार के दौरान खोजा था!"
        },

        // ====================================================================
        // MEDIEVAL HISTORY 1: CHOLA POWER (c. 848 – 1279 CE)
        // ====================================================================
        "brihadisvara_vimana": {
            id: "brihadisvara_vimana",
            eraId: "chola",
            title_en: "Brihadisvara Temple 216-ft Granite Vimana",
            title_hi: "बृहदीश्वर मंदिर का 216 फीट ऊंचा ग्रेनाइट विमान",
            era_en: "Imperial Chola Dynasty • 1010 CE",
            era_hi: "चोल साम्राज्य • 1010 ईस्वी",
            summary_en: "The apex of Dravidian architecture: a 16-storey granite pyramid crowned by an 80-tonne monolithic stone capstone built completely without mortar.",
            summary_hi: "द्रविड़ स्थापत्य का सर्वोच्च शिखर: 16 मंजिला ग्रेनाइट पिरामिड जिसके शीर्ष पर 80 टन का एकाश्म कुंभम स्थापित है, जो बिना सीमेंट या गारे के निर्मित है।",
            deep_history_en: "Built by Emperor Rajaraja Chola I in Thanjavur (consecrated in 1010 CE), this temple dedicated to Shiva is made entirely of interlocking cut granite transported over 60 km from Tiruchirappalli. The central tower rises 66 meters into the sky. To hoist the massive 80-tonne octagonal granite dome (Kumbam) to the summit, Chola engineers built an inclined earthen ramp extending over 6 kilometers through the village of Sarapallam.",
            deep_history_hi: "सम्राट राजराज चोल प्रथम द्वारा 1010 ईस्वी में निर्मित यह भव्य मंदिर तंजावुर में स्थित है। 66 मीटर ऊंचे इस मंदिर को बनाने में 1.3 लाख टन ग्रेनाइट का उपयोग हुआ, जिसे 60 किमी दूर से लाया गया था। इसके शिखर पर 80 टन वजनी भारी पत्थर चढ़ाने के लिए चोल इंजीनियरों ने 6 किमी लंबा मिट्टी का ढलान बनाया था।",
            fact_en: "Detailed Tamil inscriptions on the temple walls list the names, salaries, and land grants of every architect, dancer, musician, and chef!",
            fact_hi: "मंदिर की दीवारों पर उत्कीर्ण तमिल शिलालेखों में 400 नर्तकियों, संगीतकारों, वास्तुकारों और रसोइयों तक के नाम और वेतन दर्ज हैं!"
        },
        "chola_navy": {
            id: "chola_navy",
            eraId: "chola",
            title_en: "The Imperial Chola Bluewater Navy",
            title_hi: "चोल साम्राज्य का अजेय नौसैनिक बेड़ा",
            era_en: "Imperial Chola Dynasty • c. 1025 CE",
            era_hi: "चोल साम्राज्य • लगभग 1025 ईस्वी",
            summary_en: "The most formidable maritime armada in pre-modern Asia, transforming the Bay of Bengal into a 'Chola Lake' and securing trans-oceanic trade routes to China.",
            summary_hi: "मध्यकालीन एशिया की सबसे शक्तिशाली नौसेना, जिसने बंगाल की खाड़ी को 'चोल झील' में बदल दिया और चीन तक समुद्री व्यापारिक मार्गों को सुरक्षित किया।",
            deep_history_en: "Under Emperor Rajendra Chola I (1014–1044 CE), the Chola navy launched an unprecedented trans-oceanic expedition across 1,500 nautical miles, conquering the maritime kingdom of Srivijaya (modern Indonesia, Malaysia, and the Strait of Malacca). The fleet deployed multi-tiered ocean-going dhows with flame throwers, compasses, and catapults to protect Indian merchant guilds like Manigramam and Ayyavole.",
            deep_history_hi: "राजेंद्र चोल प्रथम के नेतृत्व में 1025 ईस्वी में चोल नौसेना ने 1,500 समुद्री मील दूर श्रीविजय साम्राज्य (मलेशिया, इंडोनेशिया और मलक्का जलडमरूमध्य) पर विजय प्राप्त की। यह भारतीय इतिहास का एकमात्र ऐसा नौसैनिक अभियान था जिसने दक्षिण-पूर्व एशिया में मुक्त समुद्री व्यापार की रक्षा के लिए विदेशी बंदरगाहों पर नियंत्रण स्थापित किया।",
            fact_en: "Chola diplomatic embassies visited the Song dynasty court of China multiple times between 1015 and 1077 CE!",
            fact_hi: "चोल सम्राटों के दूत 1015 से 1077 ईस्वी के बीच चीन के सोंग राजवंश के राजदरबार में उपहारों के साथ पहुंचे थे!"
        },

        // ====================================================================
        // MEDIEVAL HISTORY 2: DELHI SULTANATE (c. 1206 – 1526 CE)
        // ====================================================================
        "qutb_minar": {
            id: "qutb_minar",
            eraId: "delhi_sultanate",
            title_en: "The Fluted Tower of Qutb Minar",
            title_hi: "क़ुतुब मीनार की नक्काशीदार लाल बलुआ प्राचीर",
            era_en: "Delhi Sultanate • c. 1199 – 1368 CE",
            era_hi: "दिल्ली सल्तनत • लगभग 1199 – 1368 ईस्वी",
            summary_en: "A 72.5-meter tapering victory minaret of fluted red sandstone adorned with Quranic calligraphy and intricate stalactite corbeling.",
            summary_hi: "72.5 मीटर ऊंची लाल बलुआ पत्थर की मीनार, जिस पर अरबी नक्काशीदार सुलेख और मुक़रनास (छत्तेदार ब्रैकेट) की अद्भुत कारीगरी है।",
            deep_history_en: "Initiated by Qutb-ud-din Aibak in 1199 CE to commemorate victory and completed by Sultan Iltutmish with later repairs by Firoz Shah Tughlaq. The tower features five distinct storeys, each marked by a projecting balcony supported by delicate stalactite corbels. The alternating angular and semicircular fluting of the lower storeys represents a fusion of Afghan Ghorid architecture with Indian stone masonry traditions.",
            deep_history_hi: "क़ुतुबुद्दीन ऐबक द्वारा 1199 ईस्वी में शुरू की गई और सुल्तान इल्तुतमिश द्वारा पूरी की गई यह मीनार पांच मंजिलों में बंटी है। प्रत्येक मंजिल पर छज्जे बने हैं जो बारीक ब्रैकेटों पर टिके हैं। पहली तीन मंजिलें लाल बलुआ पत्थर से और ऊपरी दो मंजिलें संगमरमर तथा बलुआ पत्थर से बनी हैं। इस पर कुरान की आयतें नक्काशीदार लिपि में उत्कीर्ण हैं।",
            fact_en: "The base of Qutb Minar has a diameter of 14.3 meters, tapering gracefully to just 2.7 meters at the peak!",
            fact_hi: "क़ुतुब मीनार का आधार 14.3 मीटर चौड़ा है, जो शिखर तक पहुंचते-पहुंचते मात्र 2.7 मीटर रह जाता है!"
        },
        "alai_darwaza": {
            id: "alai_darwaza",
            eraId: "delhi_sultanate",
            title_en: "Alai Darwaza & Indo-Islamic Arches",
            title_hi: "अलाई दरवाज़ा एवं वास्तविक मेहराब प्रणाली",
            era_en: "Delhi Sultanate • 1311 CE",
            era_hi: "दिल्ली सल्तनत • 1311 ईस्वी",
            summary_en: "The first building in the Indian subcontinent constructed with true scientific voussoir arches and a genuine hemispherical dome.",
            summary_hi: "भारतीय उपमहाद्वीप की प्रथम इमारत जिसमें वैज्ञानिक रूप से जुड़े पत्थरों (वूसोइर) की वास्तविक मेहराब और सच्चा गुंबद बनाया गया।",
            deep_history_en: "Commissioned by Sultan Alauddin Khalji in 1311 CE as the southern entrance to the Quwwat-ul-Islam mosque. Built in red sandstone with contrasting white marble bands, it showcases exquisite perforated stone lattices (jali screens), horse-shoe shaped arches, and lotus-bud fringes that pioneered the classical Indo-Islamic architectural synthesis.",
            deep_history_hi: "सुल्तान अलाउद्दीन ख़लजी द्वारा 1311 ईस्वी में निर्मित यह भव्य प्रवेश द्वार लाल बलुआ पत्थर और सफेद संगमरमर की पट्टियों से सजा है। इसमें घोड़े की नाल के आकार की मेहराबें और सुंदर जालीदार खिड़कियां हैं। यह भारत में वास्तुकला की इंडो-इस्लामिक शैली का सबसे पहला और सटीक उदाहरण माना जाता है।",
            fact_en: "Alauddin Khalji instituted strict price controls on grain, cloth, and horses, keeping Delhi well-provisioned even during severe Mongol sieges!",
            fact_hi: "अलाउद्दीन ख़लजी ने दिल्ली में अनाज, वस्त्र और घोड़ों के लिए सख्त बाजार मूल्य नियंत्रण प्रणाली लागू की थी!"
        },
        "quwwat_colonnade": {
            id: "quwwat_colonnade",
            eraId: "delhi_sultanate",
            title_en: "Quwwat-ul-Islam Colonnaded Cloister",
            title_hi: "कुव्वत-उल-इस्लाम अलंकृत स्तंभ प्रांगण",
            era_en: "Delhi Sultanate • c. 1192 – 1230 CE",
            era_hi: "दिल्ली सल्तनत • लगभग 1192 – 1230 ईस्वी",
            summary_en: "An expansive cloistered courtyard featuring carved stone pillars with bells, tassels, and intricate arabesque engravings.",
            summary_hi: "पत्थर के अलंकृत खंभों से घिरा विशाल प्रांगण, जिस पर घंटियों, सांकलों और अरबी पुष्प-पत्तियों की नक्काशी का अद्भुत सम्मिश्रण है।",
            deep_history_en: "Constructed at the core of Qila Rai Pithora, the colonnades feature reused monolithic stone pillars assembled by local Indian stone carvers under Sultanate patrons. Over the decades, Sultan Iltutmish expanded the courtyard threefold, erecting an iconic five-arched red sandstone screen richly inscribed with cursive Kufic calligraphy intertwined with Indian lotus medallions.",
            deep_history_hi: "राय पिथौरा के प्राचीन परिसर में निर्मित इस प्रांगण के खंभों पर भारतीय शिल्पकारों द्वारा तराशी गई घंटियां, कलश और लताएं सुशोभित हैं। बाद में सुल्तान इल्तुतमिश ने इस प्रांगण का तीन गुना विस्तार किया और सामने लाल बलुआ पत्थर की विशाल मेहराबी दीवार खड़ी की, जिस पर अरबी लिपि की पवित्र आयतें उकेरी गईं।",
            fact_en: "The ancient Iron Pillar of the Gupta dynasty stands proudly right at the center of this very Sultanate courtyard!",
            fact_hi: "गुप्तकालीन प्रसिद्ध जंग-रोधी लौह स्तंभ इसी सल्तनत कालीन प्रांगण के ठीक मध्य में स्थापित है!"
        },
        "sultanate_pavilion": {
            id: "sultanate_pavilion",
            eraId: "delhi_sultanate",
            title_en: "Sultanate Royal Octagonal War Pavilion",
            title_hi: "दिल्ली सल्तनत का अष्टकोणीय शाही मंडप",
            era_en: "Delhi Sultanate • c. 14th Century CE",
            era_hi: "दिल्ली सल्तनत • 14वीं शताब्दी",
            summary_en: "An eight-sided red sandstone royal pavilion topped with a turquoise dome, designed for royal military reviews and ambassadorial receptions.",
            summary_hi: "आठ स्तंभों पर टिका लाल बलुआ पत्थर का शाही मंडप, जिस पर फ़िरोज़ी गुंबद स्थापित है और जहाँ युद्ध व्यूह-रचना की समीक्षा होती थी।",
            deep_history_en: "Octagonal architecture reached its pinnacle under the Tughlaq and Sayyid dynasties. Designed to provide 360-degree panoramic sightlines across surrounding battlements, these pavilions sheltered commanders and viziers during intense sieges. The turquoise-glazed ceramic tilework atop the dome was imported via trade routes with Central Asia and Persia.",
            deep_history_hi: "तुगलक और सैय्यद काल में अष्टकोणीय इमारतों का विशेष प्रचलन हुआ। यह मंडप चारों दिशाओं में 360-डिग्री दृश्य प्रदान करता था ताकि सुल्तान और उनके सेनापति छावनियों का निरीक्षण कर सकें। गुंबद पर लगी चमकदार फिरोजी टाइलें मध्य एशिया से आने वाले शिल्पकारों द्वारा तैयार की जाती थीं।",
            fact_en: "Sultanate horse armies relied on Damascus steel swords and Turkish composite reflex bows capable of piercing armor at 200 yards!",
            fact_hi: "सल्तनत के घुड़सवार तुर्की कंपोजिट धनुषों का उपयोग करते थे जो 200 गज की दूरी से भी भारी कवच को भेद सकते थे!"
        },

        // ====================================================================
        // MEDIEVAL HISTORY 3: MUGHAL EMPIRE (c. 1526 – 1857 CE)
        // ====================================================================
        "diwan_i_khas": {
            id: "diwan_i_khas",
            eraId: "mughal",
            title_en: "Diwan-i-Khas & The Hall of Private Audience",
            title_hi: "दीवान-ए-ख़ास एवं मयूर सिंहासन मंडप",
            era_en: "Mughal Empire • 1648 CE",
            era_hi: "मुगल साम्राज्य • 1648 ईस्वी",
            summary_en: "The pinnacle of Shahjahani marble opulence: an arched white pavilion inlaid with semiprecious stones where the Peacock Throne once stood.",
            summary_hi: "शाहजहानी वास्तुकला का वैभव: सफेद संगमरमर का अलंकृत मंडप जहाँ कभी बहुमूल्य रत्नों से जड़ा 'तख्त-ए-ताऊस' (मयूर सिंहासन) रखा जाता था।",
            deep_history_en: "Constructed within Delhi's Red Fort by Emperor Shah Jahan, this pavilion hosted confidential state councils and foreign ambassadors. The interior pillars feature delicate Pietra Dura (parchin kari) floral inlays using lapis lazuli, carnelian, jade, and jasper. Above the corner arches is inscribed the famous Persian couplet by Amir Khusrow: 'Agar firdaus bar roo-e zameen ast, Hameen ast-o hameen ast-o hameen ast' (If there is a paradise on earth, it is this, it is this, it is this!).",
            deep_history_hi: "दिल्ली के लाल किले में स्थित इस मंडप में सम्राट शाहजहाँ अपने मंत्रियों और विदेशी राजदूतों से गोपनीय मंत्रणा करते थे। इसके खंभों पर लैपिस लाजुली, अकीक और पन्ना जैसे बहुमूल्य पत्थरों से पच्चीकारी (पिएट्रा ड्यूरा) की गई है। इसकी दीवारों पर अमीर खुसरो का प्रसिद्ध शेर लिखा है: 'अगर फिरदौस बर रू-ए ज़मीं अस्त, हमीं अस्त-ओ हमीं अस्त-ओ हमीं अस्त!' (यदि धरती पर कहीं स्वर्ग है, तो यहीं है!)।",
            fact_en: "The legendary Peacock Throne housed the world's largest diamonds, including the Koh-i-Noor and the Akbar Shah diamond!",
            fact_hi: "मयूर सिंहासन में कोहिनूर और अकबर शाह जैसे विश्व-प्रसिद्ध हीरे जड़े हुए थे!"
        },
        "charbagh_garden": {
            id: "charbagh_garden",
            eraId: "mughal",
            title_en: "The Symmetrical Charbagh Water Gardens",
            title_hi: "चारबाग़ जल प्रणाली एवं फव्वारे",
            era_en: "Mughal Empire • c. 16th – 17th Century CE",
            era_hi: "मुगल साम्राज्य • 16वीं-17वीं शताब्दी",
            summary_en: "A quadrilateral Persian garden layout divided into four quadrants by running water canals, representing the four rivers of paradise.",
            summary_hi: "चार नहरों द्वारा चार भागों में विभाजित फारसी ज्यामितीय उद्यान, जो स्वर्ग की चार पवित्र नदियों का प्रतीक माना जाता है।",
            deep_history_en: "Introduced to India by Emperor Babur at Aram Bagh (Agra) and perfected at Humayun's Tomb, Shalimar Gardens, and the Taj Mahal. The central water channels flow into square reflecting pools, cooled by fountains driven by gravitational water pressure from Persian wheels (rahat). The walkways are shaded by cypress trees symbolizing eternity and fruit-bearing trees symbolizing life.",
            deep_history_hi: "मुगल सम्राट बाबर द्वारा भारत में लाई गई चारबाग़ प्रणाली को हुमायूँ के मकबरे और ताजमहल में चरमोत्कर्ष मिला। इसमें बहते पानी की नहरें, संगमरमर के फव्वारे और ज्यामितीय क्यारियां होती थीं। सरू के पेड़ अमरता का और फलदार वृक्ष जीवन के नवीनीकरण का प्रतीक थे।",
            fact_en: "The water for Mughal gardens was lifted from the Yamuna river using complex multi-stage oxen-driven Persian waterwheels!",
            fact_hi: "मुगल बागों में फव्वारे चलाने के लिए यमुना नदी से बैलों द्वारा रहट के जरिए पानी ऊंचाई पर बने हौजों में चढ़ाया जाता था!"
        },
        "taj_mahal_view": {
            id: "taj_mahal_view",
            eraId: "mughal",
            title_en: "Taj Mahal Vista & Ivory-White Mausoleum",
            title_hi: "ताज महल दृश्य एवं श्वेत संगमरमर स्थापत्य",
            era_en: "Mughal Empire • 1632 – 1653 CE",
            era_hi: "मुगल साम्राज्य • 1632 – 1653 ईस्वी",
            summary_en: "An architectural masterpiece of pure Makrana white marble, renowned worldwide for its flawless bilateral symmetry and bulbous central dome.",
            summary_hi: "मकराना के शुद्ध श्वेत संगमरमर से निर्मित विश्व का अद्वितीय अजूबा, जो अपनी संपूर्ण सममिति और विशाल गुंबद के लिए प्रसिद्ध है।",
            deep_history_en: "Commissioned by Emperor Shah Jahan as the final resting place for his beloved Empress Mumtaz Mahal. Built by over 20,000 artisans under chief architect Ustad Ahmad Lahori, the complex incorporates a raised marble plinth flanked by four freestanding 40-meter minarets deliberately tilted slightly outwards to protect the central dome in case of an earthquake.",
            deep_history_hi: "सम्राट शाहजहाँ द्वारा अपनी बेगम मुमताज़ महल की स्मृति में निर्मित यह स्मारक विश्व धरोहर है। उस्ताद अहमद लाहौरी के मार्गदर्शन में 20,000 कारीगरों ने 22 वर्षों में इसे तैयार किया। इसके चारों कोनों की 40 मीटर ऊंची मीनारों को हल्का सा बाहर की ओर झुकाव दिया गया है ताकि भूकंप आने पर वे मुख्य गुंबद पर न गिरें।",
            fact_en: "The marble of the Taj Mahal changes hues throughout the day—soft pink in the dawn, gleaming white at noon, and golden under the moonlight!",
            fact_hi: "ताजमहल का संगमरमर दिन के समय के साथ रंग बदलता प्रतीत होता है—सुबह हल्का गुलाबी, दोपहर में दूधिया सफेद और पूर्णिमा की रात में सुनहरा!"
        },
        "mughal_cannons": {
            id: "mughal_cannons",
            eraId: "mughal",
            title_en: "Imperial Mughal Bronze Siege Cannons",
            title_hi: "मुगल साम्राज्य का शाही कांस्य तोपखाना",
            era_en: "Mughal Empire • c. 16th – 17th Century CE",
            era_hi: "मुगल साम्राज्य • 16वीं-17वीं शताब्दी",
            summary_en: "Heavy gunpowder siege artillery cast in royal ordnance foundries that cemented Mughal supremacy across fortress warfare.",
            summary_hi: "शाही तोपखानों में ढाली गई विशाल कांस्य तोपें, जिनकी मारक क्षमता ने भारतीय उपमहाद्वीप में बारूदी युद्धकला में क्रांति ला दी।",
            deep_history_en: "Gunpowder was decisive from the very First Battle of Panipat (1526), where Babur's Ottoman artillery master Ustad Ali Quli deployed the Rumi barricade tactic. Emperors Akbar and Shah Jahan established massive cannon foundries at Agra, Lahore, and Jaigarh. Great cannons like the 'Jaivana' and 'Malik-i-Maidan' were cast from bronze alloys with intricate Persian calligraphic inscriptions praising the imperial reign.",
            deep_history_hi: "1526 में पानीपत के प्रथम युद्ध में बाबर ने उस्ताद अली कुली के तोपखाने और 'रुमी व्यूहरचना' से निर्णायक जीत हासिल की थी। बाद में अकबर और शाहजहाँ ने आगरा और लाहौर में उन्नत तोप निर्माण कारखाने स्थापित किए। 'मलिक-ए-मैदान' और 'जयबाण' जैसी तोपें अपने समय की विश्व की सबसे बड़ी कांस्य तोपों में गिनी जाती हैं।",
            fact_en: "Akbar invented an ingenious multi-barrel wheeled cart cannon capable of firing seventeen barrels simultaneously with a single fuse!",
            fact_hi: "अकबर ने 17 नालों वाली ऐसी पहिएदार गाड़ी तोप का आविष्कार करवाया था जो एक ही पलीते से 17 गोले एक साथ दाग सकती थी!"
        },

        // ====================================================================
        // MEDIEVAL HISTORY 4: VIJAYANAGARA EMPIRE (c. 1336 – 1646 CE)
        // ====================================================================
        "stone_chariot": {
            id: "stone_chariot",
            eraId: "vijayanagara",
            title_en: "The Monolithic Stone Chariot of Hampi",
            title_hi: "हम्पी का प्रसिद्ध एकाश्म रथ मंदिर",
            era_en: "Vijayanagara Empire • c. 1500 CE",
            era_hi: "विजयनगर साम्राज्य • लगभग 1500 ईस्वी",
            summary_en: "An iconic shrine dedicated to Garuda inside the Vittala Temple complex, sculpted from giant granite slabs with rotating stone wheels.",
            summary_hi: "विट्ठल मंदिर परिसर में स्थित भगवान गरुड़ को समर्पित विश्व-प्रसिद्ध पाषाण रथ, जिसके विशाल पहिए मूल रूप से घूम सकते थे।",
            deep_history_en: "Built under the patronage of Emperor Krishnadevaraya in the capital of Vijayanagara on the banks of the Tungabhadra River. The chariot is so exquisitely assembled from interlocking granite blocks that the joints are nearly invisible, appearing as a single monolithic sculpture. In front of the chariot stand two stone elephants, added later to replace horses.",
            deep_history_hi: "विजयनगर साम्राज्य के महान सम्राट कृष्णदेवराय के काल में निर्मित यह रथ मंदिर ग्रेनाइट पत्थरों को इस कुशलता से जोड़कर बनाया गया है कि इसके जोड़ दिखाई नहीं देते। इसके सामने दो नक्काशीदार हाथी खड़े हैं। यह विजयनगर की स्थापत्य कला और समृद्धि का अमर प्रतीक है, जिसका चित्र भारतीय 50 रुपये के नोट पर भी अंकित है।",
            fact_en: "The surrounding Ranga Mandapa pillars at Vittala temple produce different musical notes (Sa-Re-Ga-Ma) when tapped gently!",
            fact_hi: "विट्ठल मंदिर के 'संगीत स्तंभों' को हल्के से थपथपाने पर सात सुरों (सा-रे-ग-म) की स्पष्ट ध्वनि निकलती है!"
        },
        "virupaksha_gopuram": {
            id: "virupaksha_gopuram",
            eraId: "vijayanagara",
            title_en: "Virupaksha Raya Gopuram & Temple Complex",
            title_hi: "विरूपाक्ष मंदिर का गगनचुंबी राय गोपुरम",
            era_en: "Vijayanagara Empire • c. 14th – 16th Century CE",
            era_hi: "विजयनगर साम्राज्य • 14वीं-16वीं शताब्दी",
            summary_en: "The 50-meter eastern gateway tower of Hampi leading to a kilometer-long colonnaded diamond market street.",
            summary_hi: "हम्पी का 50 मीटर ऊंचा पूर्वी प्रवेश द्वार जिसके सामने एक किलोमीटर लंबा पत्थर के खंभों वाला प्राचीन बाज़ार था, जहाँ हीरे और पन्ने बेचे जाते थे।",
            deep_history_en: "Dedicated to Lord Shiva as Virupaksha, consort of local goddess Pampa. Portuguese traveler Domingo Paes described the bustling Hampi bazaars where rubies, pearls, diamonds, and emeralds were weighed and sold openly on the street in heaps. The temple's sanctum features an early pinhole camera optical effect where the inverted shadow of the towering gopuram falls upon the inner wall.",
            deep_history_hi: "भगवान विरूपाक्ष और देवी पंपा को समर्पित यह मंदिर हम्पी का सबसे पुराना सक्रिय मंदिर है। पुर्तगाली यात्री डोमिंगो पेस ने लिखा था कि यहाँ की चौड़ी सड़कों पर खुलेआम हीरों, मोतियों और पन्नों की तौल तराजू से की जाती थी। मंदिर के गर्भगृह की दीवार पर गोपुरम की उल्टी छाया का प्राकृतिक पिनहोल कैमरा प्रभाव दिखाई देता है।",
            fact_en: "In the 16th century, Vijayanagara was the second-largest city in the world after Beijing, with over 500,000 residents!",
            fact_hi: "16वीं शताब्दी में विजयनगर बीजिंग के बाद विश्व का दूसरा सबसे बड़ा महानगर था, जहाँ 5 लाख से अधिक लोग रहते थे!"
        },
        "elephant_stables": {
            id: "elephant_stables",
            eraId: "vijayanagara",
            title_en: "Imperial Elephant Stables of Vijayanagara",
            title_hi: "विजयनगर साम्राज्य के शाही गजशाला (हाथी अस्तबल)",
            era_en: "Vijayanagara Empire • c. 15th Century CE",
            era_hi: "विजयनगर साम्राज्य • 15वीं शताब्दी",
            summary_en: "A monumental Indo-Islamic domed arcade constructed to house the eleven royal state elephants of the Emperor.",
            summary_hi: "इंडो-इस्लामिक शैली के गुंबदों वाली भव्य इमारत, जिसे विजयनगर के सम्राट के 11 विशेष राजकीय हाथियों के निवास के लिए बनाया गया था।",
            deep_history_en: "Comprising eleven interconnected chambers with tall arched openings, each crowned by a distinctively shaped dome (alternating fluted, ribbed, and octagonal designs). The central chamber features a second-storey platform where royal drummers and trumpeters performed ceremonial fanfares during imperial processions and religious festivals.",
            deep_history_hi: "11 विशाल मेहराबी कक्षों वाली इस इमारत के प्रत्येक कक्ष पर अलग-अलग प्रकार के गुंबद (गोल, अष्टकोणीय और नक्काशीदार) बने हैं। मध्य कक्ष के ऊपर दूसरी मंजिल पर नगाड़ा खाना था, जहाँ राजकीय जुलूसों और उत्सवों के समय नगाड़े व तुरहियां बजाई जाती थीं। यह हिंदू और इस्लामी स्थापत्य के सुंदर समन्वय का प्रमाण है।",
            fact_en: "Vijayanagara's army maintained over 3,000 war elephants armored with steel tusks and chainmail coats!",
            fact_hi: "विजयनगर की चतुरंगिणी सेना में 3,000 से अधिक प्रशिक्षित युद्ध हाथी थे जिनके दांतों पर तेजधार कटारें बांधी जाती थीं!"
        },
        "mahanavami_dibba": {
            id: "mahanavami_dibba",
            eraId: "vijayanagara",
            title_en: "Mahanavami Dibba Royal Throne Platform",
            title_hi: "महानवमी डिब्बा राज्यारोहण महामंच",
            era_en: "Vijayanagara Empire • c. 1513 CE",
            era_hi: "विजयनगर साम्राज्य • लगभग 1513 ईस्वी",
            summary_en: "A colossal three-tiered granite platform where Emperors celebrated Navaratri and reviewed armies, dancers, and wrestling bouts.",
            summary_hi: "तीन मंजिलों वाला विशाल ग्रेनाइट चबूतरा, जहाँ नवरात्र (दशहरा) के पावन अवसर पर सम्राट सेना, नर्तकियों और मल्ल-युद्ध का अवलोकन करते थे।",
            deep_history_en: "Constructed by Krishnadevaraya to celebrate his military victory over the Gajapati rulers of Odisha. The multi-tiered stone walls are covered with exquisite relief carvings depicting foreign merchants in European and Persian attire, hunting expeditions, royal processions, and dancers performing classical Natya with stick dances (Kolata).",
            deep_history_hi: "उड़ीसा के गजपति शासकों पर विजय के उपलक्ष्य में सम्राट कृष्णदेवराय ने इसका निर्माण करवाया था। इसकी दीवारों पर विदेशी व्यापारियों, शिकारी अभियानों, गज-सेना और पारंपरिक कोलाटा (डांडिया) नृत्य करते कलाकारों की सजीव नक्काशी आज भी स्पष्ट दिखाई देती है। यहाँ 9 दिनों तक महानवमी का भव्य राष्ट्रीय उत्सव मनाया जाता था।",
            fact_en: "Persian ambassador Abdur Razzaq wrote that the gold and jewels worn by court attendees during Mahanavami blinded the eyes of spectators!",
            fact_hi: "फारसी राजदूत अब्दुर रज्जाक ने लिखा था कि महानवमी उत्सव में दरबारियों के रत्नों और स्वर्ण आभूषणों की चमक से आंखें चौंधिया जाती थीं!"
        },

        // ====================================================================
        // MEDIEVAL HISTORY 5: MARATHA POWER (c. 1674 – 1818 CE)
        // ====================================================================
        "shaniwar_wada": {
            id: "shaniwar_wada",
            eraId: "maratha",
            title_en: "Shaniwar Wada & Spiked Dilli Darwaza",
            title_hi: "शनिवार वाड़ा का विशाल दिल्ली दरवाज़ा",
            era_en: "Maratha Empire • 1732 CE",
            era_hi: "मराठा साम्राज्य • 1732 ईस्वी",
            summary_en: "The seven-storey palatial fortress of the Peshwas in Pune, fortified with giant iron-spiked timber gates designed to repel war elephants.",
            summary_hi: "पुणे में पेशवाओं का सात मंजिला ऐतिहासिक महल-दुर्ग, जिसके विशाल लकड़ी के द्वारों पर हाथियों के धक्कों को रोकने के लिए नुकीले लोहे के भाले जड़े हैं।",
            deep_history_en: "Commissioned by Peshwa Baji Rao I in 1730, Shaniwar Wada served as the political nerve center of the Maratha Confederacy across India. Its colossal northern gate, Dilli Darwaza, was faced towards Delhi to symbolize Maratha imperial ambitions. The gate features seventy-two sharp iron spikes placed at elephant forehead height. The palace once housed the famous Thousand-Jet Lotus Fountain (Hazari Karanje).",
            deep_history_hi: "पेशवा बाजीराव प्रथम द्वारा 1732 में निर्मित यह वाड़ा मराठा साम्राज्य की राजधानी का केंद्र था। इसका मुख्य उत्तरमुखी 'दिल्ली दरवाज़ा' दिल्ली की ओर मुंह किए बनाया गया था, जो मराठा विजय की आकांक्षा का प्रतीक था। इस पर हाथी के सिर की ऊंचाई पर 72 नुकीले लोहे के कील लगे हैं। यहाँ का 'हज़ारी कारंजे' (हज़ार फव्वारों वाला कमल कुंड) तत्कालीन जल-इंजीनियरिंग का कमाल था।",
            fact_en: "Peshwa Baji Rao I fought in over 41 battles in his entire military career and never lost a single engagement!",
            fact_hi: "पेशवा बाजीराव प्रथम ने अपने जीवन में 41 से अधिक बड़े युद्ध लड़े और वे एक भी युद्ध में पराजित नहीं हुए!"
        },
        "raigad_fort": {
            id: "raigad_fort",
            eraId: "maratha",
            title_en: "Raigad Fort: The Gibraltar of the East",
            title_hi: "रायगढ़ दुर्ग: हिंदवी स्वराज्य की राजधानी",
            era_en: "Maratha Empire • 1674 CE",
            era_hi: "मराठा साम्राज्य • 1674 ईस्वी",
            summary_en: "The impregnable hill capital of Chhatrapati Shivaji Maharaj perched 2,700 feet high on the Sahyadri mountains where his royal coronation took place.",
            summary_hi: "सह्याद्रि पर्वतमाला पर 2,700 फीट ऊंचाई पर स्थित छत्रपति शिवाजी महाराज की अभेद्य राजधानी, जहाँ 1674 में उनका राज्याभिषेक हुआ था।",
            deep_history_en: "Engineered by Hiroji Indalkar, Raigad was chosen by Shivaji Maharaj for its natural cliff drop of over 1,000 feet on three sides, making it virtually inaccessible to enemy artillery. On 6 June 1674, Shivaji was crowned 'Chhatrapati' (Paramount Sovereign) here by pandit Gaga Bhatt, formally inaugurating 'Hindavi Swarajya' (self-rule). The fort features the Queen's Palaces, public durbar acoustics, and the terrifying Hirkani cliff bastion.",
            deep_history_hi: "हीरोजी इंदुलकर द्वारा निर्मित रायगढ़ दुर्ग चारों ओर से खड़ी चट्टानों से घिरा प्राकृतिक किला है। 6 जून 1674 को इसी दुर्ग में पंडित गागाभट्ट द्वारा छत्रपति शिवाजी महाराज का राज्याभिषेक हुआ और 'हिंदवी स्वराज्य' की स्थापना हुई। यहाँ का नगाड़ा खाना और राजदरबार ऐसे ध्वनिशास्त्र पर बना है कि सिंहासन के पास धीमी फुसफुसाहट भी मुख्य द्वार तक सुनाई देती है।",
            fact_en: "The acoustics in Raigad's Durbar hall allowed the King on his throne to hear footsteps and whispers right at the main entrance 50 meters away!",
            fact_hi: "रायगढ़ के दरबार की ध्वनिक संरचना ऐसी थी कि मुख्य द्वार पर किसी के चलने की आहट भी 50 मीटर दूर सिंहासन तक स्पष्ट सुनाई देती थी!"
        },
        "shivaji_durbar": {
            id: "shivaji_durbar",
            eraId: "maratha",
            title_en: "Chhatrapati Shivaji Maharaj Royal Durbar",
            title_hi: "छत्रपति शिवाजी महाराज का भव्य राजदरबार",
            era_en: "Maratha Empire • c. 1674 CE",
            era_hi: "मराठा साम्राज्य • 1674 ईस्वी",
            summary_en: "The throne room of justice and benevolent governance where the Ashta Pradhan council of ministers advised the Chhatrapati.",
            summary_hi: "न्याय और लोक-कल्याण का पवित्र सिंहासन कक्ष जहाँ अष्टप्रधान मंत्रिपरिषद् छत्रपति को राज्य संचालन में मंत्रणा देती थी।",
            deep_history_en: "Shivaji Maharaj instituted an enlightened administrative system free of hereditary corruption. His Ashta Pradhan (Council of Eight Ministers) oversaw finance, defense, diplomacy, intelligence, and justice. The golden throne (Suvarna Simhasana) weighed 32 maunds (over 1,000 kg) of pure gold studded with diamonds and rubies, crowned by the royal white umbrella (Chhatra).",
            deep_history_hi: "शिवाजी महाराज ने वंशानुगत जागीरदारी समाप्त कर एक आधुनिक व निष्पक्ष प्रशासनिक व्यवस्था स्थापित की। उनके अष्टप्रधान मंडल में पेशवा, अमात्य, सेनापति और न्यायाधीश शामिल थे। 32 मन शुद्ध सोने से बना उनका 'सुवर्ण सिंहासन' नवरत्नों से जड़ित था, जिसके ऊपर छत्र सुशोभित था।",
            fact_en: "Shivaji Maharaj issued strict orders forbidding any harm to women, children, farmers, or religious books of enemy populations during wartime!",
            fact_hi: "शिवाजी महाराज का सख्त आदेश था कि युद्ध के दौरान भी महिलाओं, बच्चों, किसानों और धार्मिक ग्रंथों को कभी कोई क्षति न पहुंचाई जाए!"
        },
        "maratha_artillery": {
            id: "maratha_artillery",
            eraId: "maratha",
            title_en: "Maratha Sahyadri Mountain Artillery Battery",
            title_hi: "मराठा सह्याद्रि पर्वतीय तोपखाना",
            era_en: "Maratha Empire • c. 17th – 18th Century CE",
            era_hi: "मराठा साम्राज्य • 17वीं-18वीं शताब्दी",
            summary_en: "Compact bronze cannons and swivel guns (Jezails & Zamburaks) engineered for rapid mobility across rugged Sahyadri hill passes.",
            summary_hi: "पहाड़ी रास्तों पर आसानी से ले जाने योग्य हल्की कांस्य तोपें और जंबूरक (ऊंट तोपें) जिन्होंने गुरिल्ला युद्ध (गनीमी कावा) में क्रांति ला दी।",
            deep_history_en: "While defending mountain fortresses, the Marathas placed strategic artillery bastions covering narrow mountain defiles and sheer valley ascents. They combined long-range cannons with 'Ganimi Kava' ambush tactics, drawing heavy Mughal armies into rocky ravines where cavalry was useless, before decimating them with coordinated hill artillery barrages.",
            deep_history_hi: "सह्याद्रि के संकरे घाटों और दुर्गों की रक्षा के लिए मराठा सेना ने हल्की तोपों और बंदूकों का अद्वितीय उपयोग किया। वे भारी दुश्मन सेना को संकरी घाटियों में फंसा लेते थे जहाँ उनकी घुड़सवार सेना व्यर्थ हो जाती थी, और फिर ऊंची पहाड़ियों से तोपों की मार कर उन्हें परास्त कर देते थे।",
            fact_en: "Maratha light cavalry could cover over 60 miles in a single 24-hour march, carrying only parched rice and jaggery in their saddlebags!",
            fact_hi: "मराठा घुड़सवार केवल सत्तू और गुड़ की पोटली लेकर 24 घंटे में 60 मील (लगभग 100 किमी) तक का तूफानी सफर तय कर लेते थे!"
        },
        "bhagwa_jhanda_shivaji": {
            id: "bhagwa_jhanda_shivaji",
            eraId: "maratha",
            title_en: "The Saffron Bhagwa Jhanda & Rajmudra",
            title_hi: "भगवा ध्वज एवं शिवकालीन राजमुद्रा",
            era_en: "Maratha Empire • c. 17th Century CE",
            era_hi: "मराठा साम्राज्य • 17वीं शताब्दी",
            summary_en: "The sacred double-tailed saffron standard and the Sanskrit royal seal symbolizing righteousness, valor, and sovereign self-governance.",
            summary_hi: "मराठा साम्राज्य का दोमुंहा केसरिया भगवा ध्वज और संस्कृत में उत्कीर्ण अष्टकोणीय राजमुद्रा जो न्यायप्रिय स्वराज्य का प्रतीक थी।",
            deep_history_en: "The Sanskrit inscription on Shivaji's personal octagonal seal reads: 'Pratipaccandra-lekheva vardhiṣṇur-viśvavanditā, Śāhasūnoḥ Śivasyaiṣā mudrā bhadrāya rājate' (Growing like the crescent moon of the first day and praised by the entire universe, this seal of Shivaji, son of Shahaji, shines solely for the welfare of all).",
            deep_history_hi: "छत्रपति शिवाजी महाराज की अष्टकोणीय संस्कृत राजमुद्रा पर लिखा है: 'प्रतिपच्चंद्रलेखेव वर्धिष्णुर्विश्ववंदिता शाहसूनोः शिवस्यैषा मुद्रा भद्राय राजते।' इसका अर्थ है- प्रतिपदा के चंद्रमा की भांति निरंतर बढ़ने वाली और विश्व द्वारा पूजित यह शाहजी के पुत्र शिवाजी की मुद्रा लोक-कल्याण के लिए सुशोभित है।",
            fact_en: "Shivaji Maharaj built India's first indigenous modern naval fleet with sea forts like Sindhudurg and Vijaydurg to thwart European pirates!",
            fact_hi: "छत्रपति शिवाजी महाराज ने विदेशी शक्तियों और समुद्री लुटेरों से रक्षा के लिए सिंधुदुर्ग और विजयदुर्ग जैसे जलदुर्गों के साथ भारत की पहली आधुनिक नौसेना बनाई!"
        },

        // ====================================================================
        // MODERN HISTORY 1: ARRIVAL OF FOREIGN COMPANIES (c. 1600 – 1757 CE)
        // ====================================================================
        "coinage_mint": {
            id: "coinage_mint",
            eraId: "foreign_companies",
            title_en: "European Company Mint & Commercial Scales",
            title_hi: "कंपनी टकसाल एवं व्यापारिक स्वर्ण-तौल तराजू",
            era_en: "Colonial Commercial Era • c. 17th Century CE",
            era_hi: "औपनिवेशिक व्यापारिक काल • 17वीं शताब्दी",
            summary_en: "Precision bullion balances and coin presses where silver Spanish dollars were melted and minted into East India Company Pagodas and Murshidabad rupees.",
            summary_hi: "सटीक सोने-चांदी की तौल तराजू और टकसाल जहाँ यूरोपीय चांदी के सिक्कों को पिघलाकर कंपनी के सिक्कों और रुपयों में ढाला जाता था।",
            deep_history_en: "Foreign trading companies (British East India Company, Dutch VOC, and French Compagnie des Indes) could not sell European manufactured goods in India because Indian textiles, spices, and steel were far superior. Consequently, European merchants had to pay for Indian goods in pure silver bullion. Once companies obtained minting rights from Mughal provincial governors (Nawabs), they established private mints at Madras, Bombay, and Calcutta.",
            deep_history_hi: "शुरुआती दौर में यूरोपीय देशों के पास भारत को बेचने के लिए कुछ नहीं था क्योंकि भारत के सूती वस्त्र, मसाले और इस्पात दुनिया में सर्वश्रेष्ठ थे। इसलिए उन्हें भारतीय सामान खरीदने के लिए शुद्ध चांदी और सोने के सिक्के लाने पड़ते थे। बाद में फरमान प्राप्त कर कंपनियों ने मद्रास, बंबई और कलकत्ता में अपनी निजी टकसालें स्थापित कर लीं।",
            fact_en: "The term 'Rupee' originates from the Sanskrit word 'Rupya', meaning wrought silver, standardized by Sher Shah Suri in 1540!",
            fact_hi: "'रुपया' शब्द की उत्पत्ति संस्कृत के 'रूप्य' शब्द से हुई है, जिसका अर्थ है ढली हुई चांदी। इसे 1540 में शेरशाह सूरी ने 178 ग्रेन का मानक सिक्का बनाया था!"
        },
        "factory_fort": {
            id: "factory_fort",
            eraId: "foreign_companies",
            title_en: "Fort St. George & Colonial Trading Factories",
            title_hi: "फोर्ट सेंट जॉर्ज एवं यूरोपीय व्यापारिक कोठियां",
            era_en: "Early Modern Era • 1644 CE",
            era_hi: "प्रारंभिक आधुनिक काल • 1644 ईस्वी",
            summary_en: "Fortified coastal strongholds with classical portico architecture, combining counting houses, warehouses, and military garrisons.",
            summary_hi: "समुद्र तट पर बने मजबूत किलेनुमा परकोटे, जिनमें लेखा कार्यालय, माल के विशाल गोदाम और तोपखाने एक साथ स्थित होते थे।",
            deep_history_en: "Founded in 1644 on the Coromandel coast at Madraspatnam (modern Chennai), Fort St. George was the first fortified English settlement in India. These European 'factories' were named after the Company 'factors' (commercial agents). Under the guise of protecting their valuable warehouses of chintz and silk from local raiders, the companies armed these forts with ramparts and European mercenary garrisons, which eventually became bases for political conquest.",
            deep_history_hi: "1644 में मद्रास में स्थापित फोर्ट सेंट जॉर्ज अंग्रेजों की भारत में पहली किलेबंद बस्ती थी। यूरोपीय भाषा में 'फैक्टर' का अर्थ व्यापारिक एजेंट होता था, इसीलिए इन केंद्रों को 'फैक्ट्री' कहा गया। धीरे-धीरे रेशम और मसालों की सुरक्षा के नाम पर इन गोदामों को प्राचीरों और तोपों से लैस सैन्य दुर्गों में बदल दिया गया।",
            fact_en: "Robert Clive began his career inside Fort St. George as an obscure 18-year-old Company clerk earning just £5 a year!",
            fact_hi: "रॉबर्ट क्लाइव ने फोर्ट सेंट जॉर्ज में मात्र 18 वर्ष की आयु में 5 पाउंड वार्षिक वेतन पर एक साधारण क्लर्क के रूप में काम शुरू किया था!"
        },
        "galleon_ship": {
            id: "galleon_ship",
            eraId: "foreign_companies",
            title_en: "Three-Masted Armed Merchant Galleon",
            title_hi: "तीन मस्तूलों वाला सशस्त्र व्यापारिक जलपोत (गैलियन)",
            era_en: "Colonial Maritime Era • c. 1600 – 1750 CE",
            era_hi: "औपनिवेशिक समुद्री काल • 1600 – 1750 ईस्वी",
            summary_en: "Massive multi-decked square-rigged sailing ships with broadside cannon decks carrying Indian calicos, indigo, and spices across the Cape of Good Hope.",
            summary_hi: "तीन ऊंचे मस्तूलों और तोपों से लैस विशाल पालदार समुद्री जहाज, जो भारतीय सूती कपड़े, नील और मसाले भरकर यूरोप ले जाते थे।",
            deep_history_en: "Armed East Indiaman vessels displacement between 800 and 1,500 tons. Navigating using sextants, marine astrolabes, and tradewinds, they took six to eight months to sail from London, Amsterdam, or Lisbon to the ports of Surat, Calicut, and Hooghly. Though registered as commercial merchantmen, they carried up to 36 naval cannons to combat pirate raids and rival European fleets.",
            deep_history_hi: "ईस्ट इंडिया कंपनी के ये विशाल पोत 800 से 1,500 टन वजनी होते थे। लंदन या लिस्बन से केप ऑफ गुड होप होकर भारत पहुंचने में इन्हें 6 से 8 महीने का समय लगता था। यद्यपि ये व्यापारिक जहाज थे, फिर भी समुद्री लुटेरों और प्रतिद्वंद्वी फ्रांसीसी व डच जहाजों से लड़ने के लिए इन पर 36 तोपें तैनात रहती थीं।",
            fact_en: "Indian teakwood ships built in Bombay shipyards were so durable that they lasted over 100 years, outlasting British oak ships by four times!",
            fact_hi: "बॉम्बे की गोदियों में भारतीय सागौन की लकड़ी से बने जहाज 100 साल से अधिक चलते थे, जो ब्रिटिश ओक के जहाजों से चार गुना अधिक टिकाऊ थे!"
        },
        "trade_warehouse": {
            id: "trade_warehouse",
            eraId: "foreign_companies",
            title_en: "Surat Maritime Warehouse & Harbor Docks",
            title_hi: "सूरत समुद्री गोदाम एवं मसाला बंदरगाह गोदी",
            era_en: "Early Modern Era • c. 17th Century CE",
            era_hi: "प्रारंभिक आधुनिक काल • 17वीं शताब्दी",
            summary_en: "The bustling western emporium of Mughal India where millions of yards of handloom textiles, saltpetre, and spices were packed into wooden sea chests.",
            summary_hi: "मुगल भारत का सबसे बड़ा पश्चिमी व्यापारिक केंद्र, जहाँ लाखों मीटर हथकरघा वस्त्र, शोरा और काली मिर्च लकड़ी के बक्सों में पैक की जाती थी।",
            deep_history_en: "Surat on the Tapti River was known as the 'Gate of Mecca' (Bab-ul-Makkah). Caravans from Agra, Kashmir, and Bengal converged here laden with silk, muslin, cashmere shawls, and Malabar pepper. The massive timber warehouses accommodated thousands of international merchants including Armenians, Persians, Turks, Portuguese, Dutch, and English.",
            deep_history_hi: "ताप्ती नदी के तट पर बसा सूरत अंतरराष्ट्रीय व्यापार का सिरमौर था। इसे 'मक्का का द्वार' भी कहा जाता था। यहाँ आगरा, कश्मीर और बंगाल से आने वाले रेशमी वस्त्रों, मलमल और मसालों के विशाल गोदाम थे। आर्मेनियाई, फारसी, डच और अंग्रेज व्यापारी यहाँ बड़े पैमाने पर व्यापारिक अनुबंध करते थे।",
            fact_en: "In the late 17th century, India manufactured over 25% of all industrial textiles on planet Earth!",
            fact_hi: "17वीं शताब्दी के अंत में पूरे विश्व में उत्पादित होने वाले कुल वस्त्रों का 25% से अधिक हिस्सा अकेले भारत में बनता था!"
        },

        // ====================================================================
        // MODERN HISTORY 2: 1857 REVOLT (c. 1857 – 1858 CE)
        // ====================================================================
        "freedom_memorial": {
            id: "freedom_memorial",
            eraId: "revolt_1857",
            title_en: "1857 Freedom Struggle Memorial Brazier",
            title_hi: "1857 स्वतंत्रता संग्राम की अमर ज्योति",
            era_en: "First War of Independence • 1857 CE",
            era_hi: "प्रथम स्वतंत्रता संग्राम • 1857 ईस्वी",
            summary_en: "An eternal sacred bronze flame honoring the supreme sacrifices of sepoys, peasants, and regional leaders who rose in India's first united war of independence.",
            summary_hi: "प्रथम स्वतंत्रता संग्राम में अपने प्राण न्योछावर करने वाले अमर सिपाहियों, किसानों और क्रांतिकारियों की स्मृति में प्रज्वलित अमर ज्योति।",
            deep_history_en: "The uprising of 1857 was not a mere mutiny but a nationwide popular revolution against British economic plundering, heavy land taxation, racial discrimination, and the Doctrine of Lapse. From Meerut to Delhi, Lucknow, Kanpur, and Arrah, ordinary peasants, zamindars, and sepoys took up arms side by side, tearing down British colonial courts, telegraph wires, and tax offices.",
            deep_history_hi: "1857 का संग्राम केवल सैनिकों का विद्रोह नहीं, बल्कि अंग्रेजी शासन के आर्थिक शोषण, भारी लगान और हड़प नीति के विरुद्ध देशव्यापी जनक्रांति थी। मेरठ से शुरू होकर दिल्ली, लखनऊ, झाँसी और बिहार के जगदीशपुर तक किसानों, जमींदारों और आम नागरिकों ने मिलकर ब्रिटिश औपनिवेशिक तंत्र की नींव हिला दी थी।",
            fact_en: "Mangal Pandey's defiance at Barrackpore on 29 March 1857 sparked a revolution that ended the 250-year rule of the East India Company!",
            fact_hi: "29 मार्च 1857 को बैरकपुर में मंगल पांडे के साहसिक विद्रोह ने 250 वर्ष पुरानी ईस्ट इंडिया कंपनी के शासन का अंत कर दिया!"
        },
        "red_fort_breach": {
            id: "red_fort_breach",
            eraId: "revolt_1857",
            title_en: "Delhi Red Fort & Breached Kashmere Gate Ramparts",
            title_hi: "दिल्ली लाल किला एवं विजित कश्मीरी गेट प्राचीर",
            era_en: "First War of Independence • 1857 CE",
            era_hi: "प्रथम स्वतंत्रता संग्राम • 1857 ईस्वी",
            summary_en: "The historic sandstone battlements where Indian freedom fighters rallied under Emperor Bahadur Shah Zafar during the 4-month siege of Delhi.",
            summary_hi: "दिल्ली के लाल किले और कश्मीरी गेट की ऐतिहासिक प्राचीरें, जहाँ क्रांतिकारियों ने बहादुर शाह जफर के नेतृत्व में 4 महीने तक ब्रिटिश सेना को रोके रखा।",
            deep_history_en: "On 11 May 1857, sepoys riding from Meerut crossed the Yamuna bridge of boats and entered the Red Fort, declaring the 82-year-old Mughal poet-emperor Bahadur Shah Zafar as the symbolic Shahenshah-e-Hindustan. For four months through intense summer heat and artillery bombardments, rebel forces under General Bakht Khan held Delhi against superior British siege batteries positioned on the Northern Ridge.",
            deep_history_hi: "11 मई 1857 को मेरठ के विद्रोही सिपाहियों ने दिल्ली पहुंचकर 82 वर्षीय मुगल सम्राट बहादुर शाह जफर को 'शहंशाह-ए-हिंदुस्तान' घोषित किया। जनरल बख्त खान के नेतृत्व में क्रांतिकारी सेना ने भयंकर गर्मी और तोपों की बौछार के बीच चार महीने तक अंग्रेजों से लोहा लिया और दिल्ली की प्राचीरों की डटकर रक्षा की।",
            fact_en: "During the siege of Delhi, a joint Court of Administration comprising six military and four civilian members was established to run city governance!",
            fact_hi: "दिल्ली के घेराबंदी के दौरान शहर का शासन चलाने के लिए 6 सैन्य और 4 नागरिक प्रतिनिधियों की एक लोकतांत्रिक प्रशासनिक परिषद बनाई गई थी!"
        },
        "meerut_barracks": {
            id: "meerut_barracks",
            eraId: "revolt_1857",
            title_en: "Meerut Sepoy Mutiny Cantonment Barracks",
            title_hi: "मेरठ छावनी सिपाही बैरक एवं क्रांति का उद्गम",
            era_en: "First War of Independence • 10 May 1857",
            era_hi: "प्रथम स्वतंत्रता संग्राम • 10 मई 1857",
            summary_en: "The British East India Company cavalry barracks where eighty-five Indian sowars refused the greased cartridges and triggered the national revolution.",
            summary_hi: "मेरठ छावनी की वे ऐतिहासिक बैरकें जहाँ 85 भारतीय घुड़सवारों ने चर्बी वाले कारतूसों को छूने से इनकार कर क्रांति की पहली चिंगारी सुलगाई।",
            deep_history_en: "On 24 April 1857, eighty-five troopers of the 3rd Bengal Light Cavalry refused to bite the newly issued Enfield P-53 rifle cartridges, greased with beef and pig fat offensive to both Hindus and Muslims. On 9 May, they were publicly stripped of their uniforms and chained in iron fetters. On Sunday evening, 10 May 1857, their comrades rose in revolt, broke open the jail, liberated their brothers, and rode through the night to Delhi shouting 'Dilli Chalo!'.",
            deep_history_hi: "24 अप्रैल 1857 को तीसरी बंगाल लाइट कैवलरी के 85 सैनिकों ने गाय और सुअर की चर्बी लगे नए एनफील्ड कारतूसों का उपयोग करने से साफ मना कर दिया। 9 मई को उन्हें बेड़ियों में जकड़कर जेल भेज दिया गया। 10 मई की शाम को उनके साथी सैनिकों ने छावनी में विद्रोह कर जेल के ताले तोड़े और 'दिल्ली चलो!' के गगनभेदी नारों के साथ दिल्ली की ओर कूच किया।",
            fact_en: "'Dilli Chalo!' (March to Delhi!) became the immortal battle cry born in Meerut on 10 May 1857 that resonated throughout the Indian freedom movement!",
            fact_hi: "'दिल्ली चलो!' का अमर नारा 10 मई 1857 को मेरठ की धरती पर ही गूंजा था, जो भारतीय स्वतंत्रता संग्राम का सबसे बड़ा प्रेरणास्रोत बना!"
        },
        "revolt_artillery": {
            id: "revolt_artillery",
            eraId: "revolt_1857",
            title_en: "1857 Indian Freedom Fighters Artillery Battery",
            title_hi: "1857 क्रांतिकारियों का क्रांतिकारी तोपखाना",
            era_en: "First War of Independence • 1857 – 1858 CE",
            era_hi: "प्रथम स्वतंत्रता संग्राम • 1857 – 1858 ईस्वी",
            summary_en: "Heavy brass cannons manned by Rani Lakshmibai of Jhansi, Tatya Tope, and Kunwar Singh that defended fortress ramparts across central India.",
            summary_hi: "वीरांगना रानी लक्ष्मीबाई, तात्या टोपे और बाबू कुंवर सिंह के जांबाज तोपचियों द्वारा संचालित तोपखाना जिसने ब्रिटिश सेना के दांत खट्टे किए।",
            deep_history_en: "In the epic defense of Jhansi Fort (March 1858), Rani Lakshmibai personally directed artillery fire from her fort cannons named 'Kadak Bijli', 'Ghan-Garjan', and 'Bhavani Shankar' with master gunner Ghulam Ghaus Khan. Across the plains of Gwalior and Kanpur, Tatya Tope's mobile artillery formations waged fierce guerrilla campaigns, refusing surrender for nearly two years.",
            deep_history_hi: "झाँसी के किले की रक्षा में रानी लक्ष्मीबाई ने अपने प्रसिद्ध तोपची गुलाम गौस खान के साथ 'कड़क बिजली' और 'घन-गर्जन' तोपों से अंग्रेजों पर आग बरसाई। कानपुर में नाना साहेब और तात्या टोपे ने तथा बिहार के जगदीशपुर में 80 वर्षीय बाबू कुंवर सिंह ने अपनी तोपों और गुरिल्ला युद्ध से ब्रिटिश सेना को बार-बार पराजित किया।",
            fact_en: "British General Sir Hugh Rose wrote of Rani Lakshmibai: 'She was the most dangerous of all rebel leaders—a remarkable woman of indomitable spirit!'",
            fact_hi: "ब्रिटिश जनरल ह्यूरोज ने रानी लक्ष्मीबाई के बारे में लिखा: 'वह विद्रोहियों में सबसे चतुर और बहादुर सैन्य नेता थीं—अदम्य साहस की मूरत!'"
        },

        // ====================================================================
        // MODERN HISTORY 3: GANDHI'S ERA (c. 1915 – 1947 CE)
        // ====================================================================
        "charkha_monument": {
            id: "charkha_monument",
            eraId: "gandhi",
            title_en: "The Monumental Wooden Charkha & Swadeshi Movement",
            title_hi: "लकड़ी का चरखा एवं स्वदेशी स्वावलंबन आंदोलन",
            era_en: "Indian Freedom Struggle • c. 1920 – 1947 CE",
            era_hi: "भारतीय स्वतंत्रता संग्राम • 1920 – 1947 ईस्वी",
            summary_en: "The humble spinning wheel transformed into a revolutionary symbol of self-reliance, rural empowerment, and peaceful economic resistance.",
            summary_hi: "साधारण सूत कातने वाला चरखा, जो आर्थिक स्वावलंबन, ग्रामीण सशक्तिकरण और शांतिपूर्ण स्वदेशी आंदोलन का सबसे बड़ा प्रतीक बना।",
            deep_history_en: "Mahatma Gandhi adopted the Charkha as a central weapon of the Indian National Movement to counter the exploitative drain of Indian raw cotton to Manchester textile mills. Spinning Khadi (hand-spun cotton) daily became a spiritual and political practice uniting rich and poor, breaking caste barriers, and striking at the economic foundation of colonial rule. It was incorporated into the center of the first national flag of India.",
            deep_history_hi: "महात्मा गांधी ने मैनचेस्टर की कपड़ा मिलों के शोषण के विरुद्ध चरखे को स्वाधीनता संग्राम का सबसे बड़ा अस्त्र बनाया। खादी कातने का यह अभियान केवल वस्त्र निर्माण नहीं, बल्कि विदेशी वस्त्रों के बहिष्कार, स्वावलंबन और सामाजिक समानता का प्रतीक था। चरखे को 1931 में कांग्रेस के राष्ट्रीय ध्वज के केंद्र में भी स्थान दिया गया था।",
            fact_en: "Gandhiji spent at least 30 minutes every single day spinning yarn on his wooden portable box charkha!",
            fact_hi: "गांधीजी अपने दैनिक जीवन में प्रतिदिन कम से कम 30 मिनट पेटी वाले पोर्टेबल चरखे पर सूत अवश्य कातते थे!"
        },
        "sabarmati_ashram": {
            id: "sabarmati_ashram",
            eraId: "gandhi",
            title_en: "Hriday Kunj & Sabarmati Ashram",
            title_hi: "हृदय कुंज एवं साबरमती आश्रम",
            era_en: "Indian Freedom Struggle • 1917 – 1930 CE",
            era_hi: "भारतीय स्वतंत्रता संग्राम • 1917 – 1930 ईस्वी",
            summary_en: "The epicenter of India's non-violent freedom struggle on the banks of the Sabarmati River where truth, simplicity, and Satyagraha were practiced.",
            summary_hi: "साबरमती नदी के तट पर स्थित भारतीय स्वतंत्रता संग्राम का प्रमुख केंद्र, जहाँ सत्य, सादगी और अहिंसा के सिद्धांतों का अभ्यास किया जाता था।",
            deep_history_en: "Established by Gandhiji in 1917 between a prison and a crematorium, declaring that a satyagrahi invariably ends up in one or the other. His modest cottage, 'Hriday Kunj' (named by Kakasaheb Kalelkar), contains his writing desk, round spectacles, walking stick, and simple sandals. From this serene courtyard, nationwide campaigns for untouchability eradication, basic education (Nai Talim), and Swadeshi were directed.",
            deep_history_hi: "1917 में स्थापित साबरमती आश्रम में गांधीजी का निवास स्थान 'हृदय कुंज' था। यहाँ उनकी सादगी भरी मेज, प्रसिद्ध गोल चश्मा, लाठी और खड़ाऊं सुरक्षित हैं। इसी पवित्र प्रांगण से उन्होंने अस्पृश्यता निवारण, ग्रामोद्योग और सविनय अवज्ञा आंदोलनों का सफल संचालन किया।",
            fact_en: "When leaving for the Dandi March in 1930, Gandhi vowed never to return to Sabarmati Ashram until India won complete independence!",
            fact_hi: "1930 में दांडी यात्रा पर निकलते समय गांधीजी ने प्रण लिया था कि वे भारत को स्वतंत्र कराए बिना इस आश्रम में वापस नहीं लौटेंगे!"
        },
        "dandi_march": {
            id: "dandi_march",
            eraId: "gandhi",
            title_en: "The Dandi Salt March & The Handful of Salt",
            title_hi: "दांडी नमक सत्याग्रह एवं सविनय अवज्ञा",
            era_en: "Civil Disobedience Movement • 1930 CE",
            era_hi: "सविनय अवज्ञा आंदोलन • 1930 ईस्वी",
            summary_en: "A 240-mile non-violent march from Sabarmati to the Arabian Sea coast, where picking up a handful of untaxed salt shook the British Empire.",
            summary_hi: "साबरमती से दांडी तक 240 मील की ऐतिहासिक पदयात्रा, जहाँ मुट्ठी भर नमक उठाकर ब्रिटिश साम्राज्य के एकाधिकार कानून को तोड़ा गया।",
            deep_history_en: "On 12 March 1930, Mahatma Gandhi and 78 chosen satyagrahis embarked on foot from Sabarmati Ashram to the coastal village of Dandi (Navsari, Gujarat). Arriving on 5 April 1930, Gandhi picked up a lump of natural sea salt on the morning of 6 April, formally defying the British Salt Acts which taxed the basic human necessity of every poor citizen. The event catalyzed nationwide civil disobedience, resulting in the peaceful arrest of over 60,000 freedom fighters.",
            deep_history_hi: "12 मार्च 1930 को गांधीजी ने 78 आश्रमवासियों के साथ साबरमती से दांडी तक 24 दिन में 385 किलोमीटर की पदयात्रा की। 6 अप्रैल 1930 की सुबह उन्होंने समुद्र तट पर प्राकृतिक नमक उठाकर औपनिवेशिक नमक कानून तोड़ा। इस अहिंसक आंदोलन ने पूरे देश को जगाया और 60,000 से अधिक सत्याग्रहियों ने हंसते-हंसते जेल यात्रा की।",
            fact_en: "Time Magazine named Mahatma Gandhi 'Man of the Year' in 1930 following global coverage of the Salt March!",
            fact_hi: "दांडी मार्च के विश्वव्यापी प्रभाव के कारण अमेरिकी टाइम मैगज़ीन ने 1930 में गांधीजी को 'मैन ऑफ द ईयर' चुना था!"
        },
        "peace_garden": {
            id: "peace_garden",
            eraId: "gandhi",
            title_en: "Satyagraha Peace Grove & Banyan Sanctuary",
            title_hi: "सत्याग्रह शांति कुंज एवं वटवृक्ष छाया",
            era_en: "Indian Freedom Struggle • c. 1915 – 1948 CE",
            era_hi: "भारतीय स्वतंत्रता संग्राम • 1915 – 1948 ईस्वी",
            summary_en: "A tranquil meditative grove under the sprawling canopy of an ancient banyan tree where daily multi-faith prayers and peace councils took place.",
            summary_hi: "विशाल वटवृक्ष की शीतल छाया में स्थित शांति स्थल, जहाँ सर्वधर्म प्रार्थना सभाएं और अहिंसात्मक सत्याग्रह की योजनाएं बनती थीं।",
            deep_history_en: "Daily ashram life began and ended with community prayer meetings under the open sky. Under the serene banyan trees, satyagrahis recited passages from the Bhagavad Gita, the Holy Quran, the Bible, the Zend Avesta, and Buddhist sutras. Gandhi's favorite bhajan 'Raghupati Raghava Raja Ram' and Narsinh Mehta's 'Vaishnav Jan To' guided the moral compass of thousands of freedom fighters before they faced colonial lathis and imprisonment.",
            deep_history_hi: "आश्रम का प्रत्येक दिन खुले आसमान और वटवृक्ष के नीचे सर्वधर्म प्रार्थना से शुरू होता था। यहाँ गीता, कुरान, बाइबिल और बौद्ध सूत्रों का पाठ होता था। नरसिंह मेहता का प्रसिद्ध भजन 'वैष्णव जन तो तेने कहिये जे पीर पराई जाणे रे' और 'रघुपति राघव राजा राम' गाकर सत्याग्रही अहिंसा और बलिदान का संकल्प लेते थे।",
            fact_en: "The ancient Indian Banyan tree (Ficus benghalensis) is the National Tree of India, symbolizing immortality, endurance, and deep sheltering roots!",
            fact_hi: "वटवृक्ष (बरगद) भारत का राष्ट्रीय वृक्ष है, जो अपनी अमरता, दृढ़ता और सबको आश्रय देने वाली विशाल शाखाओं के लिए पूजनीय है!"
        }
    },

    // Aliases ensuring 100% backward compatibility with alternative landmark keys
    aliases: {
        "charbagh_gardens": "charbagh_garden",
        "hampi_stone_chariot": "stone_chariot",
        "virupaksha_temple": "virupaksha_gopuram",
        "european_galleon": "galleon_ship",
        "surat_factory": "trade_warehouse",
        "revolt_barricade": "red_fort_breach",
        "rani_lakshmibai_bastion": "revolt_artillery",
        "charkha_spinning": "charkha_monument",
        "dandi_salt_march": "dandi_march"
    },

    // Helper functions
    getVisual(visualId) {
        if (!visualId) return null;
        const mappedId = this.aliases[visualId] || visualId;
        return this.visuals[mappedId] || null;
    },

    getVisualsByEra(eraId) {
        return Object.values(this.visuals).filter(v => v.eraId === eraId);
    },

    getGuiderText(visualId, lang = 'en') {
        const item = this.getVisual(visualId);
        if (!item) return null;
        const isHi = lang === 'hi';
        return {
            title: isHi ? item.title_hi : item.title_en,
            era: isHi ? item.era_hi : item.era_en,
            summary: isHi ? item.summary_hi : item.summary_en,
            deepHistory: isHi ? item.deep_history_hi : item.deep_history_en,
            fact: isHi ? item.fact_hi : item.fact_en,
            narration: `${isHi ? item.title_hi : item.title_en}. ${isHi ? item.summary_hi : item.summary_en} ${isHi ? item.deep_history_hi : item.deep_history_en}`
        };
    }
};

if (typeof window !== 'undefined') {
    window.ChroniclesGuiderData = ChroniclesGuiderData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ChroniclesGuiderData;
}
if (typeof global !== 'undefined') {
    global.ChroniclesGuiderData = ChroniclesGuiderData;
}
