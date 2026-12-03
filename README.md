# Shruti Awasthi — Personal Portfolio

An interactive, paper-inspired personal portfolio documenting my journey across software engineering, artificial intelligence, space technology, mathematics, music, chess, and creative computing.

Rather than serving as a static résumé site, this application treats the browser like a layered personal journal—combining editorial typography, 3D WebGL geometry, Web Audio synthesis, a playable chess engine, PDF document previewing, three synchronized visual themes, and six hidden interactive experiments catalogued in a **Curiosity Field Guide**.

---

## Table of Contents

- [About](#about)
- [Architecture & Tech Stack](#architecture--tech-stack)
- [Portfolio Sections](#portfolio-sections)
- [Themes & Visual Modes](#themes--visual-modes)
- [Interactive Features & Hidden Experiments](#interactive-features--hidden-experiments)
- [Built-in PDF Viewer & Export](#built-in-pdf-viewer--export)
- [Project Directory Structure](#project-directory-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)

---

## About

I'm **Shruti Awasthi**, a B.Tech Information Technology undergraduate at **Vivekanand Education Society's Institute of Technology (VESIT), Mumbai** (2024–2028).

My work and interests sit at the intersection of:
- **Software Engineering & Applied AI/ML**
- **Space Technology, Small Satellites & Geospatial Intelligence**
- **Mathematics, Strategy & Creative Computing** (Chess, Origami, 3D WebGL, Procedural Music)

---

## Architecture & Tech Stack

| Layer | Technology | Role in the Portfolio |
|---|---|---|
| **UI Framework** | React 19 + TypeScript | Modular, typed SPA components and section controllers |
| **Build & Tooling** | Vite 8 + `tsc` | Fast local dev server (`--port 3000`) and production bundling |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) + Custom CSS | Responsive layout, handmade paper grain, fold creases, and 3-theme CSS variables |
| **3D & WebGL** | Three.js | 3D origami butterfly, Chaos Mode WebGL stage, and full-page Paper Universe crumple simulation |
| **Motion & Choreography** | Motion (`motion/react`) + Web Animations API | Accessible section transitions (`MotionConfig reducedMotion="user"`) and multi-phase DOM choreography |
| **Audio Synthesis** | Web Audio API (Custom Polyphonic Synthesizer) | Hidden interactive Piano keyboard and 30-second procedural piano performances (*Bella Ciao* & *A Little Wizardry*) |
| **Chess Engine** | `chess.js` + Custom Search Bot | Playable hidden chess mini-game with move validation and AI opponent |
| **PDF Tooling** | `pdfjs-dist` & `@react-pdf/renderer` | Interactive in-app PDF viewer modal and structured portfolio PDF generation |
| **Icons** | Lucide React + Custom Inline SVGs | Editorial icons, chess pieces, project diagrams, and origami motifs |

---

## Portfolio Sections

The portfolio is navigated via an **8-square vertical chessboard sidebar** (`ChessNavigation`) on desktop—complete with scroll-spy highlighting—and a compact **bottom navigation bar** on mobile, followed by a ninth experimental finale section:

1. **01 · Home (`HomeSection`)**
   - Top editorial header with the Chaos-triggerable title bar (*"Beyond the Expected · a personal art journal"*), social links (GitHub, LinkedIn, Email), and the **Mode** theme selector.
   - Real-time Three.js unfolding **3D Origami Butterfly**, archival oval portrait mount, academic summary (VESIT B.Tech IT, CGPA `9.43` through Sem IV; CBSE Class X & XII records), core interests, and resume / portfolio PDF quick actions.
2. **02 · About Me (`AboutSection`)**
   - Editorial narrative connecting algorithms, chessboards, paper folds, and satellite trajectories, anchored by three guiding principles (*Exploration before specialisation*, *Serious commitment once something feels meaningful*, *Never reducing oneself to one identity*).
3. **The Making of Me (`MakingOfMeSection` & `Timeline`)**
   - Chronological interactive timeline tracing academic, competitive, and creative milestones.
4. **03 · Work Experience (`ExperienceSection`)**
   - Interactive **hanging paper envelopes** with editorial seals that open on click to reveal role details, responsibilities, technologies, and project links:
     - **Web Developer Intern — MyTravWay** *(Ongoing, Nov 2026 – Present)*: Trip pages, booking flows, responsive React/Vite UI, SEO & structured data, admin panel updates.
     - **Project Trainee — Hindustan Petroleum Corporation Limited (HPCL)** *(Completed, Jun 2026 – Jul 2026, Information Systems Dept.)*: Delivered the **AURA** full-stack MERN e-commerce storefront & admin portal.
5. **03b · My Technical Arsenal (`SkillsSection`)**
   - Categorised stack cards across:
     - **Programming Languages:** Python, C, Java, JavaScript, TypeScript, SQL
     - **Frontend Development:** React.js, HTML, CSS, Tailwind CSS, Three.js
     - **Backend Development:** Flask, FastAPI, Node.js, Express.js, REST APIs
     - **Databases:** MySQL, PostgreSQL, MongoDB, SQLite
     - **AI & Machine Learning:** Pandas, NumPy, Scikit-learn, XGBoost, PyTorch, SHAP
     - **Tools & Platforms:** Git, GitHub, Docker, Vercel, VS Code
6. **04 · Projects (`ProjectsSection` & `ProjectGallery`)**
   - 11 curated engineering, ML, 3D WebGL, systems, and space-tech projects with bespoke SVG technical diagrams, stacks, repositories, and live demos:
     - **01 · Chikitsa Pravah** — Predictive hospital flow & bottleneck intelligence (`Python`, `XGBoost`, `SHAP`, `FastAPI`, `React`, `React Flow`, `Recharts`)
     - **02 · UpCycle Connect** — Hyperlocal surplus material exchange backend (`FastAPI`, `Python`, `SQLite`, `SQLAlchemy`, `Pydantic`)
     - **03 · AURA — Full-Stack E-Commerce Platform** — Storefront & admin operations portal built at HPCL (`MERN`, `Redux Toolkit`, `Stripe`, `Cloudinary`)
     - **04 · TravWay 360** — Interactive 360° destination explorer (`Three.js`, `JavaScript`)
     - **05 · Drought Analysis and Classification** — Weighted rainfall index & IMD classifier (`Python`, `Pandas`, `NumPy`)
     - **06 · Eternal Kaleidoscope** — 12-panel interactive 3D experience (`Three.js`)
     - **07 · Prism of Memories** — Multi-stage 3D prism & particle choreography (`Three.js`)
     - **08 · Tower of Hanoi: C and WebAssembly** — Compiled recursive C solver animated in the browser (`C`, `WebAssembly`, `Emscripten`)
     - **09 · SmartBin** — Civic IoT community waste monitoring & route optimization
     - **10 · CosmIQ / Orbitra** — CubeSat constellation & orbital plane visualiser (`React`, `TypeScript`, `SVG`)
     - **11 · Society Repair Management System** — Desktop maintenance & resident database app (`Python`, `Tkinter`, `MySQL`)
7. **05 · Achievements (`AchievementsSection`)**
   - **Major Recognitions:** SYRUS Hackathon Winner (Oct 2026, Sustainability Track), Inter-VES Chess Competition First Prize, **IOQM Qualification** (2022–23, includes the hidden Fibonacci trigger), INMOTC HBCSE–TIFR (Jan 2023), Mood Indigo 2025 (*Outstanding Artistry and Execution*), and NASET Experimental Skills Round.
   - **Selected Certifications:** Agnirva Space Internship Program, Harvard CS50x, Oracle Academy Java Programming, and NPTEL Courses.
   - **Expandable Credential Archive & External Drive Link:** Competitions, workshops (ML/AI, Agentic AI, ESP32, Raspberry Pi), courses, drawing grade exams, sports, and Taekwondo records.
8. **06 · Leadership & Community (`LeadershipSection`)**
   - **QuestIT** (VESIT IT Department Council), **Genesis Hackathon** event organisation, **Project Swechchha** municipal solid-waste field engagement with BMC, and multidisciplinary hackathon collaboration.
9. **07 · Currently Exploring (`ExploringSection`)**
   - Ongoing deep dives into **AI / ML & PyTorch**, **Satellite Imagery & Geospatial Intelligence**, **Small-Satellite Systems & Orbital Mechanics**, and **Origami Geometry & Creative Computing**.
10. **08 · Contact & Curiosity Field Guide (`ContactSection`, `CuriosityFieldGuide`, `Footer`)**
    - Direct links (Email, GitHub, LinkedIn), collapsible **Curiosity Field Guide**, and the footer containing discreet discovery triggers (`♞` chess knight & `♬` music note).
11. **09 · Paper Universe Entry (`PaperUniverseEntrySection`)**
    - Final playground prompt (*"What if we folded it all away?"* / **CRUMBLE THIS PORTFOLIO ↗**).

---

## Themes & Visual Modes

Managed by `ThemeContext` (`src/context/ThemeContext.tsx`) and styled in `src/themes.css`, the portfolio supports three complete themes that adapt every section, modal, 3D scene, and Easter egg and persist via `localStorage`:

| Theme | Aesthetic | Visual Character |
|---|---|---|
| **Lavender** *(Default)* | Warm editorial paper & lavender glassmorphism | Warm ivory/lilac paper grain, muted violet accents (`#5E478C`, `#76518F`), deep plum ink (`#30243D`) |
| **Midnight Ocean** | Deep indigo & royal blue dark mode | Midnight sky canvas (`#080D2B`–`#101644`), luminous cyan highlights (`#78DFFF`), royal blue accents (`#4169E1`) |
| **Minty Pop** | Bright, airy pastel mint mode | Crisp mint paper (`#F1FFF9`, `#D5F5E8`), deep forest ink (`#263D36`), aqua & blossom pink highlights |

Switch themes anytime via the **Mode** toggle in the top header bar, desktop chessboard rail, or mobile bottom bar.

---

## Interactive Features & Hidden Experiments

Six hidden interactive experiences live inside the portfolio. The collapsible **Curiosity Field Guide** (`src/components/CuriosityFieldGuide.tsx`) lists direct instructions for each and tracks genuine discoveries in `FieldGuideDiscoveryContext` (`Your curiosity log: X / 6 discovered.`):

| # | Experiment | How to Trigger | What It Does |
|---|---|---|---|
| 1 | **Paper Universe** | Click **CRUMBLE THIS PORTFOLIO ↗** in the final Playground section | Captures a live DOM snapshot texture atlas (`domFragmentSampler.ts`) and folds the entire portfolio into an interactive Three.js 3D paper ball (`PaperUniverseCanvas.tsx`) before unfolding back to your exact scroll position. |
| 2 | **Chaos Mode** | Click the main portfolio logo (`Beyond the Expected`) **5 times within 3 seconds**, or press `Shift + C` | Triggers a 4-phase (~7.5s) theme-aware choreography combining Web Animations API DOM motion, butterfly flight reactivity, and a dedicated WebGL stage (`ChaosWebGLStage.tsx`), then restores cleanly. |
| 3 | **Chessboard Is Alive** | Click the tiny chess knight (`♞`) near the footer **3 times within 3 seconds**, or type `knight` | Opens an interactive playable chessboard (`ChessboardAliveGame.tsx`) powered by `chess.js` and a custom tactical bot (`src/chess/chessBot.ts`) with full legal move validation. |
| 4 | **Butterfly Effect** | Click the 3D origami butterfly **5 times within 3 seconds**, or press `Shift + B` | Launches the hero 3D origami butterfly into a multi-stage atmospheric flight choreography across the viewport with theme-tailored trail aesthetics and an ending reflection. |
| 5 | **Hidden Piano & Sprinkle Some Magic** | Tap/click the discreet music note icon (`♬`) near the footer **3 times within 3 seconds**, or type `C → E → G → C` | Opens an interactive playable piano (`PianoChamber.tsx`) supporting mouse, touch, and physical keyboard input with a Web Audio piano engine (`src/piano/pianoAudio.ts`). Playing its secret melody sequence unlocks *"Not everything needs an algorithm."* Inside the piano, **✨ Sprinkle Some Magic** opens a compact performance player (`BellaCiaoMagicPanel.tsx`) with 30-second procedural Web Audio piano arrangements of **Bella Ciao** and (via **✨ Add More Sprinkle**) an original fantasy piece, **A Little Wizardry** (`src/music/`). |
| 6 | **Fibonacci** | Click the subtle Fibonacci spiral icon inside the **IOQM Qualification** achievement card **5 times within 3 seconds** | Opens an interactive mathematical visualizer (`FibonacciChamber.tsx`) exploring **Fibonacci Spiral**, **Phyllotaxis**, and **Fractal Tree** patterns with adjustable recursion depth (raise depth to `8+` and explore at least two patterns to mark it discovered). |

*Note: All active modals, animations, and timers respect `prefers-reduced-motion`, ignore shortcuts when typing in editable fields, and prevent conflicting simultaneous overlays.*

---

## Built-in PDF Viewer & Export

- **In-App PDF Preview (`PdfViewerModal.tsx`):** Uses `pdfjs-dist` to render pages cleanly in-browser with navigation and one-click download—accessible from the hero resume button (`ResumeButton.tsx`), hero/nav portfolio PDF button (`PortfolioPdfButton.tsx`), and chessboard rail.
- **Static Assets (`public/`):** Serves `Shruti_Awasthi_Portfolio_2026.pdf`, `resume.pdf`, custom fonts, and visual assets.
- **Structured PDF Renderer (`src/pdf/`):** Contains React-PDF templates (`PortfolioPdfDocument.tsx`, `PdfOrigamiButterfly.tsx`, `exportPortfolioPdf.tsx`) matching the portfolio's editorial layout.

---

## Project Directory Structure

```text
├── public/                     # Static PDFs, fonts, and image assets
├── src/
│   ├── App.tsx                 # Root orchestrator, scroll-spy, provider hierarchy & Paper Universe lifecycle
│   ├── main.tsx                # React entry point with ThemeProvider
│   ├── index.css               # Tailwind v4 setup, paper textures, elevations & keyframes
│   ├── themes.css              # Lavender, Midnight Ocean & Minty Pop theme tokens and overrides
│   ├── sections/               # Page sections (Home, About, MakingOfMe, Experience, Skills, Projects, Achievements, Leadership, Exploring, Contact, PaperUniverseEntry)
│   ├── components/             # UI components, navigation rail, PDF modal, Curiosity Field Guide & Easter egg controllers
│   ├── context/                # ThemeContext & FieldGuideDiscoveryContext
│   ├── data/                   # Typed portfolio content (profile, timeline, experience, skills, projects, achievements, leadership, exploring, theme configs)
│   ├── chess/                  # Chess bot logic & theme palettes
│   ├── piano/                  # Interactive piano keys, clues, Web Audio synthesizer & themes
│   ├── music/                  # Procedural 30s compositions (Bella Ciao & A Little Wizardry) + audio engine
│   ├── pdf/                    # @react-pdf/renderer portfolio PDF generator components
│   ├── three/                  # Three.js origami butterfly geometry/materials & Paper Universe mesh/DOM sampler
│   └── hooks/                  # Custom React hooks
├── index.html                  # HTML entry, Google Fonts & metadata
├── metadata.json               # App title, description & capability metadata
├── package.json                # Dependencies and npm scripts
└── tsconfig.json               # TypeScript compiler configuration
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_PROJECT_FOLDER>

# 2. Install dependencies
npm install

# 3. Start the development server (runs on http://localhost:3000)
npm run dev
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server on port `3000` (`--host=0.0.0.0`) |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Removes `dist/` and compiled build artifacts |

---

## Deployment

This project builds as a static single-page application (`npm run build` → `dist/`) and includes a `CNAME` configuration, making it ready for deployment on GitHub Pages, Vercel, Netlify, or any static hosting platform.

---

**Built with curiosity, a little strategy, and plenty of paper folds.**

✨ **Found a hidden surprise?** Comment your favourite Easter egg here: [LinkedIn Post](https://www.linkedin.com/feed/update/urn:li:activity:7534249886263861248/)

© 2026 Shruti Awasthi
