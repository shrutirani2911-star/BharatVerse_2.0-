# HeritageQuest — Interactive 3D Indian History & Culture Learning Platform

> **"Explore India's History. Don't Just Read It — Experience It."**

HeritageQuest is an educational digital museum, 3D interactive learning toy environment, and historical game platform built with **Three.js, Vanilla JavaScript, HTML5, CSS3, Express.js, and SQLite**.

---

## 🌟 Key Features

0. **Chronicles of Bharat: Journey Through Time (3D Open-World RPG Experience)**
   - **3rd-Person Controller**: Smooth WASD/Arrow movement, Space jumping, procedural walking/idle limb animation, and 360° orbital camera control with mouse drag and zoom.
   - **Era 1 — Indus Valley Civilization (c. 2600–1900 BCE)**: Explore burnt-brick multi-room houses, the shimmering Great Bath of Mohenjo-daro, Lothal's ancient tidal dockyard with trade ships, and covered drainage streets.
   - **Living Animated NPCs**: Interact with the Kumhar (potter shaping clay on a spinning wheel), Vanik (long-distance maritime merchant with chert weights), and Snana-Purohit (Great Bath priest).
   - **Click-to-Inspect & Proximity Interaction**: Press `[E]` or click any monument or artifact to open floating cards with **Audio Narration (Web Speech Synthesis)** and **3D Toy Inspect (360° interactive turntable)**.
   - **Era Gate Quest**: Solve archaeological riddles to unlock the portal gate to the Vedic & Maurya Empire and earn XP + Heritage Coins.

1. **3D Interactive Learning Toys & Environments (Three.js)**
   - **Harappan City / Mohenjo-daro**: Authentic grid-iron streets, covered burnt-brick drainage system, private courtyard houses, and the Great Bath with water & steps.
   - **Sacred Indian Temple Architecture**: Complete anatomical exploration of the Adhisthana (plinth base), hypostyle Mandapa (assembly hall), carved pillars, Garbhagriha (inner sanctum), towering Shikhara spire, and golden Kalasha finial.
   - **3D Monuments**: Taj Mahal (double onion dome, outwards-leaning minarets, reflecting pool), Qutub Minar (fluted sandstone balconies, 1,600-year-old rust-resistant Gupta Iron Pillar), Sanchi Stupa (Anda dome, Harmika, Chhatra umbrella, Torana gateways), and Hill Fortresses with spiked gates.
   - **Ancient Artifacts**: 3D inspection viewer with 360° rotation for the Pashupati Steatite Seal, Chola Bronze Nataraja, Mauryan Silver Punch-Marked Coin, and ancient manuscripts.
   - **OrbitControls**: Intuitive rotation, touch drag, pinch zoom, and click-to-inspect hotspots with automatic camera transitions.

2. **6 Playable Educational Mini-Games**
   - **Game 1 — Build the Harappan City**: Place roads, covered drains, public wells, granaries, and houses following authentic Bronze Age sanitation principles.
   - **Game 2 — Build an Indian Temple**: Step-by-step assembly of temple components according to sacred Vastu geometry.
   - **Game 3 — Match the Artifact**: 3D examination and deduction of an artifact's era, material, and purpose.
   - **Game 4 — Timeline Master Puzzle**: Chronological sequencing challenge across 5,000 years of milestones.
   - **Game 5 — Monument Detective**: Discover hidden architectural hotspots across 3D monuments.
   - **Game 6 — Cultural Object Identifier**: Interactive ethnography challenge identifying folk arts (Madhubani, Warli, Gond, Kashmiri Pashmina).
   - Plus: Heritage Memory Game, Royal Character Dress Game, and Era Quizzes!

3. **Universal Educational Explanation System**
   - Every single image, monument, artifact, craft card, and 3D object has an informative modal.
   - Includes: Title & Reconstruction badge (*"Educational Reconstruction"* / *"Archaeological Artifact"*), Period & Region, What is Shown, Historical & Cultural Significance, How It Was Used, Fascinating Facts, and *"Did You Know?"* curiosity highlights.

4. **11-Era Interactive Indian History Timeline**
   - Prehistoric India (Bhimbetka, Acheulean tools)
   - Indus Valley Civilization (Mohenjo-daro, Harappa, Lothal)
   - Vedic Period (Vedas, Upanishads)
   - Mahajanapadas & Early Republics (Gautama Buddha, Mahavira, Taxila)
   - Maurya Empire (Chandragupta, Chanakya, Emperor Ashoka)
   - Gupta Classical Golden Age (Aryabhata, zero, Kalidasa, Ajanta)
   - Medieval Regional & Southern Empires (Cholas, Brihadisvara, Vijayanagara)
   - Delhi Sultanate (Qutub Minar, Amir Khusrau)
   - Mughal Period (Taj Mahal, Red Fort, miniature painting)
   - Colonial Era & Freedom Struggle (1857, Satyagraha, Rani Lakshmibai, Netaji)
   - Modern Democratic Republic (1950 Constitution, ISRO, living heritage)

5. **Gamification & Progress Tracking**
   - Live XP points system, Level progression (Lvl 1 to Lvl 10+), unlockable badges (*Harappan Explorer, Temple Architect, Artifact Detective, Timeline Master, Monument Detective, Culture Virtuoso*).
   - Real-time synchronization with the SQLite backend database via REST APIs, with graceful offline `localStorage` fallback.

6. **Instant Global Search & Filter**
   - Real-time search across eras, dynasties, monuments, artifacts, and regional folk arts.

7. **HeritageBot AI Guide**
   - Built-in interactive historical guide with dynamic lookup across the entire dataset.

---

## 🛠️ Architecture & Folder Structure

```
heritageverse2/
├── data/
│   └── heritageData.js         # Structured educational dataset (eras, 3D toys, artifacts, quizzes)
├── js/
│   ├── chroniclesGame.js       # Chronicles of Bharat 3D Open-World Game Engine & 3rd-Person Controller
│   ├── progressManager.js      # XP, Level, Badges, SQLite & LocalStorage sync
│   ├── modalSystem.js          # Universal click-to-explain modal for all elements
│   ├── threeSceneManager.js    # Three.js scene, OrbitControls, lighting, procedural models
│   ├── gamesEngine.js          # Engines for all 6 educational mini-games
│   ├── timelineManager.js      # 11-Era interactive timeline renderer & controller
│   └── searchFilter.js         # Global real-time search & auto-complete filter
├── database.js                 # SQLite database initialization & table schema
├── heritage.db                 # SQLite database file storing progress & scores
├── index.html                  # Main application layout & UI structure
├── package.json                # Node.js dependencies & run scripts
├── script.js                   # Master client-side script & event routing
├── server.js                   # Express.js REST API server & static file host
└── style.css                   # Custom responsive heritage-themed stylesheet
```

---

## 🚀 Installation & Running

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18.0.0 or later)
- Modern web browser (Chrome, Firefox, Edge, Safari) with WebGL support

### 1. Install Dependencies
Open a terminal in the project directory and run:
```bash
npm install
```

### 2. Start the Server
```bash
npm start
```
By default, the server will launch at:
```
http://localhost:3000
```
Open `http://localhost:3000` in your web browser to enter the HeritageQuest platform.

### 3. Running Standalone (Without Node.js)
If you prefer to run without a server, simply double-click `index.html` or open it in any modern browser. The platform automatically detects the absence of the backend and smoothly activates `localStorage` fallback so that all games, 3D toys, timeline, quizzes, and progress saving continue to work seamlessly!

---

## ⚙️ Environment Variables

You can customize the port by setting the `PORT` environment variable:
```bash
# Windows PowerShell
$env:PORT = "8080"
npm start

# Linux / macOS
PORT=8080 npm start
```

---

## 📡 Backend REST API Routes

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/content` | Returns complete structured heritage dataset |
| `GET` | `/api/artifacts` | Returns list of 3D artifacts and inspection metadata |
| `GET` | `/api/monuments` | Returns 3D monuments with interactive hotspots |
| `GET` | `/api/timeline` | Returns 11-era Indian history timeline |
| `GET` | `/api/progress?userId={id}` | Fetches user XP, level, completed challenges, and badges |
| `POST` | `/api/progress` | Updates user XP and unlocks achievements |
| `POST` | `/api/game-score` | Records game completion score and awards XP |
| `GET` | `/api/achievements` | Returns list of unlockable badges |
| `GET` | `/api/leaderboard` | Returns top explorer scores from SQLite |

---

## 🧩 How to Add New Content & Extend the Platform

### 1. How to Add a New 3D Historical Object
1. Open `data/heritageData.js` and add an entry under `learningToys3D` or `artifacts3D`:
   ```javascript
   {
       id: "iron_pillar",
       name: "Gupta Rustless Iron Pillar",
       period: "4th century CE",
       region: "Delhi",
       material: "Wrought Iron with High Phosphorus",
       significance: "Metallurgical marvel defying rust for 1,600 years.",
       howItWasUsed: "Dedicated in honor of King Chandra outside Vishnu temple.",
       didYouKnow: "Contains 98% pure wrought iron with an uncommonly high phosphorus layer."
   }
   ```
2. In `js/threeSceneManager.js`, add a procedural geometry constructor or load a `.gltf` model:
   ```javascript
   buildIronPillar() {
       const mat = new THREE.MeshStandardMaterial({ color: 0x3d3936, roughness: 0.6, metalness: 0.8 });
       const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 4.5, 16), mat);
       pillar.position.set(0, 2.25, 0);
       this.scene.add(pillar);
       this.addHotspot([0, 2.5, 0], "Rust-Resistant Iron Pillar", "science");
   }
   ```
3. Add a case in `loadWorld(mode)` to trigger the model when selected.

### 2. How to Add a New Educational Mini-Game
1. Open `data/heritageData.js` under the `games` object.
2. Define the game ID, educational goal, takeaway, and question/step array with options, correct answer index, and explanation.
3. In `index.html`, add a game card with `<button class="play-3d-btn" data-3d="your_game_id">Play 3D Game</button>`.
4. `js/gamesEngine.js` will automatically render the steps, calculate scores, provide educational feedback, and award XP!

### 3. How to Add New Historical Content or Eras
1. Open `data/heritageData.js`.
2. To add an explanation for any image or card, add an entry to `HeritageModalSystem.database` in `js/modalSystem.js` with `name`, `badge`, `period`, `region`, `whatIsShown`, `significance`, `facts`, and `takeaway`.
3. Give any button or card in HTML the attribute `data-info="your_id"`. When clicked, it will open the universal explanation modal with smooth animations!

---

## 📜 License & Historical Authenticity
Educational content adheres to standard archaeological consensus (ASI, National Museum, and NCERT historical frameworks). Hypothetical architectural reconstructions are explicitly designated as *"Educational Reconstruction"* to preserve strict academic rigor.
