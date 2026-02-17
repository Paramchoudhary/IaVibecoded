# Vibe Check — Setup Guide

> AI-Generated Code Detector. Paste any website URL and instantly detect if it was vibe coded by AI or hand-crafted by a human.

---

## Prerequisites

- **Node.js** v18 or higher — [Download](https://nodejs.org/)
- **npm** v9 or higher (comes with Node.js)

Verify your installation:

```bash
node -v
npm -v
```

---

## Quick Start

### 1. Clone / Download the project

```bash
cd ~/Desktop/VibeChecker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and add your Groq API key:

```
VITE_GROQ_API_KEY=gsk_your_key_here
```

Get a free key at [console.groq.com/keys](https://console.groq.com/keys)

> **Note:** The app works without an API key — local pattern analysis runs fully offline. The Groq key enables an additional AI-powered deep analysis layer for more accurate results.

### 4. Start the development server

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_GROQ_API_KEY` | No | Groq API key for AI deep analysis. Free at [console.groq.com/keys](https://console.groq.com/keys) |

All environment variables are defined in `.env` at the project root. A `.env.example` template is provided.

**Important:**
- `.env` is gitignored — your keys are never committed
- Vite injects `VITE_`-prefixed vars at build time via `import.meta.env`
- After changing `.env`, restart the dev server (`npm run dev`)

---

## Usage

### Scan a Website by URL (default)

1. Open the app in your browser
2. Paste any website URL into the input field (e.g. `example.com`)
3. Click **SCAN WEBSITE** or press **Enter**
4. The app fetches the source code automatically and runs the analysis

### Paste Code Manually (fallback)

1. Click the **PASTE CODE** tab
2. Paste the website's source code (Right-click any page > View Page Source > Copy All)
3. Click **ANALYZE CODE**

---

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder. Deploy it to any static hosting (Vercel, Netlify, GitHub Pages, etc.).

**For production deploys**, set the environment variable in your hosting provider's dashboard:

| Provider | Where to set env vars |
|----------|----------------------|
| Vercel | Project Settings > Environment Variables |
| Netlify | Site Settings > Environment Variables |
| Railway | Variables tab |

### Preview the production build locally

```bash
npm run preview
```

---

## Project Structure

```
VibeChecker/
├── index.html                  # Entry HTML with meta tags
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── .env                        # Environment variables (gitignored)
├── .env.example                # Template for .env
├── SETUP.md                    # This file
├── public/
│   └── favicon.svg             # Radar/scan icon favicon
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Main app shell and state management
    ├── styles/
    │   └── global.css          # Resets, font imports, keyframe animations
    ├── components/
    │   ├── Header.jsx          # Title, subtitle, status badge
    │   ├── CodeInput.jsx       # URL input + paste code tabs
    │   ├── ScanOverlay.jsx     # Scanning animation and progress
    │   ├── CircularGauge.jsx   # Animated SVG score gauge
    │   ├── AiVerdict.jsx       # AI verdict badge and reasoning
    │   ├── StatsRow.jsx        # 3-column stat cards
    │   ├── SignalBreakdown.jsx # Detailed signal list with bars
    │   ├── BackgroundEffects.jsx # Particles, gradients, noise
    │   └── Footer.jsx          # Privacy-first footer
    ├── analysis/
    │   ├── patterns.js         # 30+ regex signal definitions
    │   ├── localAnalyzer.js    # Local pattern matching engine
    │   └── groqAnalyzer.js     # Groq API integration (reads from env)
    └── utils/
        ├── fetchSource.js      # URL source fetcher with CORS proxies
        └── helpers.js          # Scoring formula and formatters
```

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Framework | React 19 + Vite 7                   |
| Styling   | Inline styles + CSS-in-JS           |
| Fonts     | JetBrains Mono, Syne, Space Grotesk |
| AI        | Groq API (llama-3.3-70b-versatile)  |
| Fetching  | CORS proxies (allorigins, codetabs, corsproxy.io) |

---

## How the Analysis Works

### Layer 1 — Local Pattern Scanner (instant, no API key needed)

Scans code against 30+ regex-based signals. Each signal has a weight:

- **Positive weight** = AI indicator (Tailwind, shadcn, lucide-react, cursor-pointer, etc.)
- **Negative weight** = Human indicator (TODO comments, jQuery, console.log, var declarations, etc.)
- **Heuristics** = Comment ratio, average line length, whitespace spacing

### Layer 2 — Groq AI Deep Analysis (requires `VITE_GROQ_API_KEY` in .env)

Sends the first 6,000 characters to Groq's `llama-3.3-70b-versatile` model for semantic analysis. Returns a verdict, confidence score, reasoning, and tell-tale signs.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `npm install` fails | Make sure Node.js v18+ is installed |
| AI analysis not running | Check `VITE_GROQ_API_KEY` is set in `.env` and restart dev server |
| URL fetch fails | Some sites block proxy requests — use the Paste Code tab instead |
| Groq API returns errors | Verify your key at [console.groq.com](https://console.groq.com) |
| Rate limited by Groq | Wait a moment and try again — free tier has rate limits |
| Changes to .env not working | Restart the dev server after editing `.env` |
| Blank page on load | Check the browser console for errors |

---

## License

MIT — Free to use, modify, and distribute.
