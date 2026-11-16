# Arin Labs — Dynamic System Chronicles & Project Space

> *"Not a portfolio. A space for projects only: their raw initiation, the crucible of technical hurdles, and the stage where they stand today."*

An interactive WebGL & physics-driven project observatory showcasing the complete engineering lifecycles of software systems created by **Arin Gupta** ([GitHub](https://github.com/arin-gupta06)).

---

## 🚀 Live Dynamic Animations & Real-Time Engines

1. **Interactive 3D WebGL System Core (`ThreeCanvasScene.tsx`)**
   - Live Three.js WebGL canvas running in the hero.
   - Dual wireframe icosahedrons with 280 organic wave particles pulsing to mathematical noise.
   - Independent orbital torus rings with full cursor-tracking gyroscope inertia.
   - Click to trigger burst-spin velocity and light particle expansion.

2. **2D Gravity & Elastic Collision Sandbox (`PhysicsStickers.tsx`)**
   - Continuous real-time 2D physics simulation with wall boundaries and inter-node collision restitution.
   - Floating system orbs (MIMIR, RepoLens, AlgoFight, CampusGate, CBCT, AetherOS) that bounce off canvas walls and each other.
   - **Click, Grab & Fling**: Grab any orb with your mouse and throw it across the screen with real inertia.

3. **Live System Telemetry Stream (`LiveTelemetryStream.tsx`)**
   - Real-time rolling event ticker streaming live synthetic telemetry (sub-18ms event loop, Docker runner recycling, AST resolution, RTSP OCR plate recognition).
   - Live blinking neon beacon with Pause/Resume controls.

4. **Interactive In-Browser CLI Terminal (`InteractiveTerminal.tsx`)**
   - Press the top button or press the **`~` (backtick)** key anywhere on the page to open an operable terminal.
   - Operable commands: `help`, `list`, `inspect mimir`, `inspect repolens`, `benchmark`, `stats`, `clear`, `exit`.

5. **Fluid Spring Cursor Follower (`CustomCursor.tsx`)**
   - Magnetic trailing cursor circle that tracks velocity, expands over interactive targets, and displays contextual action tags (`DOSSIER`, `METRICS`, `SCALE`).

6. **Animated Number CountUp (`CountUp.tsx`)**
   - Easing number count-ups in Bento Stats upon entering viewport.

7. **Dual Continuous Running Marquees (`MarqueeBanner.tsx`)**
   - Seamless running ticker ribbons with star glyphs.

8. **Confetti Explosions (`canvas-confetti`)**
   - Particle celebrations upon copying `git clone` commands or executing terminal inspections.

---

## 💻 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Production build
npm run build
npm run preview
```

Open `http://localhost:3000` (or `http://localhost:5173`) in your browser.
