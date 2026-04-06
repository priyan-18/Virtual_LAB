# ⚗️ Virtual Science Lab

An interactive **MERN Stack** Chemistry Simulator where students can virtually mix chemicals and observe realistic reaction outcomes — safely from their browser.

---

## 🌟 Features

- **20 Chemicals** — Acids, Bases, Salts, Metals, Indicators, Solvents
- **15+ Reactions** — Acid-base, precipitation, redox, combustion, no-reaction
- **Visual Beaker** — Animated SVG beaker with liquid color change, bubbles, steam, flames
- **Reaction Engine** — Backend logic matches chemical combinations to known reactions
- **Experiment History** — Track all experiments in the current session
- **Lab Guide** — Built-in educational reference
- **MongoDB** — Persistent experiment logging (falls back gracefully without DB)
- **Dark Lab Theme** — Sci-fi inspired UI with glowing effects

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Context API, CSS3       |
| Backend   | Node.js, Express.js               |
| Database  | MongoDB + Mongoose                |
| Styling   | Custom CSS Variables, Animations  |
| Fonts     | Exo 2 + Space Mono (Google Fonts) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB (optional — app works without it)

### 1. Install dependencies

```bash
# From project root
npm run install-all
```

Or manually:
```bash
npm install
cd server && npm install
cd ../client && npm install
```

### 2. Configure environment (optional)

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI if needed
```

### 3. Run development servers

```bash
# From project root — runs both server & client
npm run dev
```

Or separately:
```bash
# Terminal 1 — Backend (port 5000)
npm run server

# Terminal 2 — Frontend (port 3000)
npm run client
```

### 4. Open the app

Navigate to **http://localhost:3000**

---

## 📁 Project Structure

```
virtual-science-lab/
├── client/                  # React Frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Header.js/.css          # Top navigation bar
│       │   ├── LabLayout.js/.css       # Main layout grid
│       │   ├── ChemicalShelf.js/.css   # Left panel — chemical picker
│       │   ├── Beaker.js/.css          # Center — animated beaker
│       │   ├── ReactionPanel.js/.css   # Right — reaction results
│       │   ├── ExperimentHistory.js/.css
│       │   └── LabGuide.js/.css
│       ├── context/
│       │   └── LabContext.js           # Global state management
│       ├── App.js
│       ├── App.css
│       └── index.js
│
└── server/                  # Express Backend
    ├── models/
    │   ├── Chemical.js      # Mongoose chemical schema
    │   ├── Reaction.js      # Mongoose reaction schema
    │   └── Experiment.js    # Experiment log schema
    ├── routes/
    │   ├── chemicals.js     # GET /api/chemicals
    │   ├── reactions.js     # POST /api/reactions/mix
    │   └── experiments.js   # GET/POST /api/experiments
    ├── data/
    │   ├── chemicalData.js  # 20 chemicals + 15 reactions
    │   └── seed.js          # DB seeder
    └── index.js             # Express app entry point
```

---

## 🔌 API Endpoints

| Method | Endpoint                  | Description                        |
|--------|---------------------------|------------------------------------|
| GET    | `/api/health`             | Server health check                |
| GET    | `/api/chemicals`          | List all chemicals                 |
| GET    | `/api/chemicals/:id`      | Get single chemical                |
| POST   | `/api/reactions/mix`      | **Mix chemicals — core engine**    |
| GET    | `/api/reactions`          | List all known reactions           |
| POST   | `/api/experiments`        | Log an experiment                  |
| GET    | `/api/experiments`        | Get experiment history             |
| GET    | `/api/experiments/stats`  | Stats                              |

### Mix Chemicals Example

```json
POST /api/reactions/mix
{
  "chemicalIds": ["hcl", "naoh"]
}
```

Response:
```json
{
  "success": true,
  "data": {
    "found": true,
    "type": "acid-base",
    "equation": "HCl + NaOH → NaCl + H₂O",
    "description": "Neutralization reaction...",
    "effects": {
      "colorChange": "#e0f0ff",
      "exothermic": true,
      "bubbles": false
    },
    "energyChange": -57.1,
    "products": [...]
  }
}
```

---

## 🧪 Interesting Reactions to Try

| Chemicals                         | Type          | Result                    |
|-----------------------------------|---------------|---------------------------|
| HCl + NaOH                        | Acid-Base     | Neutralization + heat     |
| AgNO₃ + NaCl                      | Precipitation | White AgCl solid forms    |
| CuSO₄ + NaOH                      | Precipitation | Blue Cu(OH)₂ solid        |
| Na + H₂O                          | Redox         | 💥 Violent + H₂ gas!      |
| H₂O₂ + KMnO₄                      | Redox         | Oxygen gush spectacle     |
| Phenolphthalein + NaOH            | Acid-Base     | Vivid pink color change   |
| Universal Indicator + HCl/NaOH   | Acid-Base     | pH color spectrum         |

---

## 📝 Notes

- The app runs **fully without MongoDB** using in-memory fallback data
- Chemical data is seeded automatically on first run
- Session experiments are stored in memory on the frontend and optionally persisted to MongoDB

---

## 📜 License

MIT — free to use for educational purposes.
