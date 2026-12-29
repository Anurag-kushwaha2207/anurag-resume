# Anurag Singh — 3D Full-Stack Developer Portfolio

> **Live Deployment:** [https://anuragkushwaha.site](https://anuragkushwaha.site) *(Firebase backup: [https://anuragkushwaha-2207.web.app](https://anuragkushwaha-2207.web.app))*  
> **Custom Domain Setup:** `anuragkushwaha.site` (via GoDaddy + Firebase Hosting with free SSL)

A production-ready, cinematic 3D personal portfolio for **Anurag Singh** (`Software Engineer | Full Stack Developer`), built with **React 18**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **React Three Fiber (Three.js)**—engineered as a fast, zero-backend static web application.

---

## Table of Contents

- [Highlights & Design System](#highlights--design-system)
- [Architecture & Folder Structure](#architecture--folder-structure)
- [All Implemented Features & Refinements](#all-implemented-features--refinements)
- [Content, Projects & Verified Links](#content-projects--verified-links)
- [Image Assets & Optimization (`98%` Size Reduction)](#image-assets--optimization-98-size-reduction)
- [Zero-Backend Contact Form](#zero-backend-contact-form)
- [Local Development & Build](#local-development--build)
- [Firebase Hosting & Custom Domain (`anuragkushwaha.site`)](#firebase-hosting--custom-domain-anuragkushwahasite)

---

## Highlights & Design System

- **Palette:** Clean white/off-white base (`#FAFAFA` / `#FFFFFF`), bold red accent (`#E11D2E`), and dark navy contrast sections (`#0B0F1A`) with full Light/Dark theme switching.
- **Typography:** `Space Grotesk` (display headings), `Plus Jakarta Sans` (body), `JetBrains Mono` (code/tech tags), and `Caveat` (handwritten hero tagline *"Building Smart, Secure Software"*).
- **Responsive Scale:** Root `font-size` scales smoothly across viewports (`16px` mobile → `16.75px` tablet → `17.5px` desktop `>= 1280px`) so cards, buttons, icons, and text remain crisp and legible on all screens.
- **Accessibility & Performance:** Respects `prefers-reduced-motion`, semantic HTML landmarks, skip-to-content link, keyboard-accessible modals/controls, deferred 3D loading, and WebP-optimized media.

---

## Architecture & Folder Structure

Originally scaffolded with a separate Node.js/Express/MongoDB backend, the project was streamlined into a **pure frontend static architecture** (`frontend/` + `images/`) so it hosts completely free on Firebase Hosting, Vercel, Netlify, or GitHub Pages with zero server maintenance and instant page loads.

```text
anurag-resume/
├── .gitignore                 # Ignores node_modules/, dist/, .env, .firebase/
├── README.md
├── frontend/
│   ├── firebase.json          # Firebase Hosting config (public: dist, SPA rewrite, asset cache headers)
│   ├── .firebaserc            # Linked to Firebase project: anuragkushwaha-2207
│   ├── .env.example           # Optional Formspree / Web3Forms config for static contact form
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js         # @ and @images aliases + manualChunks splitting
│   ├── public/
│   │   ├── favicon.svg        # Custom AS monogram SVG favicon
│   │   └── robots.txt
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── styles/
│       │   └── index.css      # Responsive root scaling, red SVG cursors, grid beams, green border spin
│       ├── data/
│       │   ├── links.js       # Single source of truth for all URLs ("REPLACE_ME" -> disabled + tooltip)
│       │   ├── projects.js    # 4 featured projects (linked to @images/*.webp & links.js)
│       │   └── resume.js      # Profile, Hero intro, Stats, Skills, Experience, Education, Publications, Certs
│       ├── hooks/
│       │   ├── useReducedMotion.js
│       │   ├── useScrollProgress.js
│       │   ├── useTheme.js
│       │   └── useTilt.js     # Vanilla-tilt 3D perspective & glare calculations
│       ├── utils/
│       │   ├── analytics.js   # Google Analytics 4 (GA4) loader + custom event tracker
│       │   ├── contact.js     # Formspree / Web3Forms / pre-filled mailto: handler
│       │   └── media.js       # Vite @images import.meta.glob resolver with extension fallback
│       └── components/
│           ├── Navbar.jsx             # Sticky glass navbar, AS monogram, active scroll indicator, pull-rope
│           ├── ThemePullRope.jsx      # Interactive thick braided hanging pull-rope theme switcher
│           ├── Hero.jsx               # Intro, CTAs, socials, red blob portrait, deferred 3D stage
│           ├── Hero3D.jsx             # Lazy-loaded Three.js / R3F low-poly laptop, code-cube & orbs
│           ├── AnimatedGridBeams.jsx  # 64px architectural grid with shooting-star light streaks
│           ├── Skills.jsx             # 4 rounded skill category cards with progress bars
│           ├── About.jsx              # Blob portrait, floating experience badge, 6-stat grid
│           ├── Projects.jsx           # 3D-tilt cards with revolving green border beams & direct links
│           ├── ProjectModal.jsx       # Full project architecture, feature list, stack & action buttons
│           ├── Experience.jsx         # Dark contrast band with Work Experience & Education timelines
│           ├── Publications.jsx       # IEEE MPCON 2026 & Wearable IoT differential privacy papers
│           ├── Achievements.jsx       # Competitive coding, hackathons & 6 certifications
│           ├── CtaBand.jsx            # Dark "Got a Project in Mind?" band with geometric red shapes
│           ├── Contact.jsx            # Copyable contact details + zero-backend contact form
│           ├── Footer.jsx             # Brand, quick links, social links & copyright
│           ├── ActionLink.jsx         # Automatically disables "REPLACE_ME" links with "Link coming soon"
│           ├── CustomCursor.jsx       # Subtle orbiting round orbs around red pointer cursor
│           ├── MagneticButton.jsx     # Framer Motion spring magnetic CTA wrapper
│           └── SmartImage.jsx         # Renders @images assets or clean "Add your photo here" placeholders
└── images/
    ├── profile/
    │   ├── profile.jpg        # Hero portrait (576x680, 63.3 KB)
    │   └── about.jpg          # About portrait (728x468, 41.5 KB)
    ├── projects/
    │   ├── washwear.webp      # 1023x1280, 100.4 KB
    │   ├── margdarshak.webp   # 1280x720, 67.3 KB
    │   ├── visitor-pass.webp  # 1280x720, 93.0 KB
    │   └── fl-dp-xai.webp     # 1280x720, 126.5 KB
    ├── certificates/          # Optional certificate thumbnails
    ├── icons/                 # Optional custom icon overrides
    └── hero/
        └── 3d-assets/         # Optional hero-bg.mp4 or .glb assets
```

---

## All Implemented Features & Refinements

1. **Interactive 3D Hero (`Hero3D.jsx` + `Hero.jsx`)**
   - Built with `@react-three/fiber` + `@react-three/drei` + `three`: floating low-poly laptop with glowing code screen, faceted icosahedron code-cube with wireframe cage and orbiting torus, and glowing `#E11D2E` orbs reacting smoothly to pointer parallax and page scroll.
   - Wrapped in a `WebGLErrorBoundary` and deferred `80ms` after mount so the Hero headline and `profile.jpg` (`fetchpriority="high"`) paint instantaneously.
   - Supports optional `/images/hero-bg.mp4` looping video or falls back to animated gradient mesh + shooting-star grid beams.

2. **Shooting-Star Grid Beams (`AnimatedGridBeams.jsx`)**
   - Pixel-aligned `64px × 64px` SVG architectural grid with horizontal and vertical glowing red/silver light streaks gliding along the grid lines like night-sky shooting stars (with radial edge fade and `prefers-reduced-motion` safety).

3. **Realistic Hanging Braided Pull-Rope Theme Switch (`ThemePullRope.jsx`)**
   - Replaced the standard Sun/Moon navbar button with a tactile hanging **braided SVG rope** and turned pull-knob anchored to the top bar.
   - Supports real downward pointer drag physics (stretches dynamically, sways slightly, snaps past `20px` to switch Light/Dark theme, and springs back upward with overshoot) as well as click/tap and keyboard (`Enter`/`Space`) activation—no intrusive hover text labels.

4. **Red Native Cursor + Floating Round Orbs (`CustomCursor.jsx` + `index.css`)**
   - Preserves the normal arrow/hand cursor (instead of hiding it) styled in `#E11D2E` red with a crisp white outline via inline SVG cursors, while 4 soft translucent round orbs orbit and trail smoothly around the pointer.

5. **Project Cards with Revolving Green Border Beam & 3D Tilt (`Projects.jsx`)**
   - Each of the 4 featured project cards features vanilla-tilt 3D hover physics with dynamic radial glare, a **2.5px revolving shining emerald/green border beam** (`projectBorderSpin`), unobstructed preview images, direct **GitHub** / **Live Demo** buttons, and a full **Project Detail Modal**.

6. **Reliable Scroll Reveals**
   - Migrated all section reveals (including `Skills.jsx`) to Framer Motion `whileInView` (`viewport={{ once: true, amount: 0.05 }}`) so cards never remain hidden during fast anchor jumps or screen-size variations.

---

## Content, Projects & Verified Links

All external URLs are managed centrally in [`frontend/src/data/links.js`](frontend/src/data/links.js). Any link left as `"REPLACE_ME"` automatically disables its button with a `"Link coming soon"` tooltip via `ActionLink.jsx`.

| Item | Status / URL |
| --- | --- |
| **GitHub** | `https://github.com/Anurag-kushwaha2207` |
| **LinkedIn** | `https://linkedin.com/in/anurag-singh-393521245` |
| **LeetCode** | `https://leetcode.com/u/AnuragKushwaha2207` |
| **X (Twitter)** | `https://x.com/anuragkush2207` |
| **Instagram** | `https://www.instagram.com/Anuragkushwaha2207` |
| **YouTube** | `https://www.youtube.com/@AnuragTalkies` |
| **Google Scholar** | `https://scholar.google.com/citations?hl=en&user=-fbByAcAAAAJ` |
| **WhatsApp** | `+91 9837101838` (`https://wa.me/919837101838`) |
| **Email** | `anuragkushwaha2207@outlook.com` |
| **WashWear (Live Demo)** | `https://laundryservices-b99f1.web.app` |
| **MARGDARSHAK (GitHub)** | `https://github.com/Anurag-kushwaha2207/MARGDARSHAK` *(Next.js, TypeScript, Tailwind CSS, MapLibre GL JS, FastAPI, WebSockets, PostgreSQL/PostGIS, Redis, ST-DBSCAN, OSRM)* |
| **Visitor Pass Management System (MERN)** | GitHub: `https://github.com/Anurag-kushwaha2207/Visitor_App` \| Live: `https://visitor-app-2207.web.app` *(4-Role RBAC, Cryptographic QR, PDFKit, Docker)* |
| **FL + Differential Privacy + XAI** | GitHub: `https://github.com/Anurag-kushwaha2207/Explainable_Ai_With_Federeted_Learning-Diffrential_Privacy` \| Kaggle: `https://kaggle.com/m/744851` |
| **IEEE MPCON 2026 Publication** | `https://doi.org/10.1109/MPCON69668.2026.11508248` |
| **IBM – Machine Learning with Python** | `https://coursera.org/verify/AJOHOAL3G9VP` |
| **Google – AI Fundamentals** | `https://coursera.org/verify/CHN5SYRA25JM` |
| **PW Skills – Decode Java + DSA** | `https://pwskills.com/learn/certificate/7325d4d7-7716-406b-b600-8c29b376c413` |
| **HackerRank – Frontend Developer** | `https://hackerrank.com/certificates/iframe/fb75ea383df4` |
| **GfG – 160 Days Problem Solving** | `https://geeksforgeeks.org/certificate/89c5a884e4e64487903150430b0dce83` *(linked on DSA Achievement card)* |
| **Download CV** | Google Docs Resume (`links.js` -> `resume.cv`) |
| **Oracle Cloud Infrastructure 2025** | `/certificates/oci-2025.jpg` *(hosted in `public/certificates/`)* |
| **Tudedude Buildathon (Top 10 Finalist)** | `/certificates/tudedude-buildathon.jpg` |
| **HackShift (Cmd+Shift+Create 2026) – IIIT Delhi** | `/certificates/hackshift-iiit-delhi.pdf` |
| **Zoho ManageEngine (GfG)** | `https://media.geeksforgeeks.org/courses/certificates/89c5a884e4e64487903150430b0dce83.pdf` *(with thumbnail)* |
| **Prompt Engineering for Everyone (IBM / Cognitive Class)** | `https://courses.cognitiveclass.ai/certificates/0afeb72900194ef38f2153942bf28919` *(with thumbnail)* |
| **Pending `"REPLACE_ME"` Slots** | `washwear.github`, `margdarshak.liveDemo`, `publications.wearableIot` |

---

## Image Assets & Optimization (`98%` Size Reduction)

All images live in `images/` and are imported through the Vite `@images` alias using `import.meta.glob` in `media.js` (supporting `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` fallback automatically).

Heavy project screenshots (~`20.2 MB` combined as raw PNGs) were resized and compressed to crisp `1280px` WebP assets (`~387 KB` combined in production build) for fast mobile and desktop loading:

| Asset | Folder | Dimensions | Built Size |
| --- | --- | --- | --- |
| `profile.jpg` | `images/profile/` | `576 × 680` | `63.3 KB` |
| `about.jpg` | `images/profile/` | `728 × 468` | `41.5 KB` |
| `margdarshak.webp` | `images/projects/` | `1280 × 720` | `67.3 KB` |
| `visitor-pass.webp` | `images/projects/` | `1280 × 720` | `93.0 KB` |
| `washwear.webp` | `images/projects/` | `1023 × 1280` | `100.4 KB` |
| `fl-dp-xai.webp` | `images/projects/` | `1280 × 720` | `126.5 KB` |

---

## Zero-Backend Contact Form & Google Analytics (GA4)

### Contact Form
`frontend/src/utils/contact.js` handles inquiries cleanly without any backend server:
- **Default:** Validates inputs and opens a pre-filled `mailto:anuragkushwaha2207@outlook.com` compose draft.
- **Optional Silent Delivery:** Copy `frontend/.env.example` to `frontend/.env` and set either:
  - `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id`
  - `VITE_WEB3FORMS_KEY=your_web3forms_access_key`

### Google Analytics 4 (`analytics.js`)
`frontend/src/utils/analytics.js` initializes GA4 (`gtag.js`) with anonymized IP and tracks `project_open`, `outbound_click`, `contact_submit`, and `theme_toggle` events once activated:
1. Enable **Google Analytics** in [Firebase Console → Project Settings → Integrations](https://console.firebase.google.com/project/anuragkushwaha-2207/settings/integrations) (or create a Web Stream at [analytics.google.com](https://analytics.google.com/)) to get your `G-XXXXXXXXXX` Measurement ID.
2. Paste it into `LINKS.analytics.gaMeasurementId` inside `frontend/src/data/links.js` (or `VITE_GA_MEASUREMENT_ID` in `frontend/.env`), then rebuild & redeploy.

---

## Local Development & Build

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` (or run `npm run build && npm run preview` to test the production bundle).

`vite.config.js` splits output into `react-vendor`, `motion-vendor`, `r3f-vendor`, `three-core` (lazy-loaded), and app chunks.

---

## Firebase Hosting & Custom Domain (`anuragkushwaha.site`)

### Deploy Updates to Firebase
```bash
cd frontend
npm run build
firebase deploy --only hosting
```

### Connect `anuragkushwaha.site` (GoDaddy)
1. Open [Firebase Hosting Console](https://console.firebase.google.com/project/anuragkushwaha-2207/hosting/sites) → **Add custom domain** → enter `anuragkushwaha.site`.
2. In **GoDaddy → My Domains → `anuragkushwaha.site` → DNS**:
   - Remove any default **Forwarding** or **Parked** `A` records.
   - Add the Firebase `A` record (`@` → `199.36.158.100`) and verification `TXT` record (`@` → `hosting-site=anuragkushwaha-2207`).
3. Firebase automatically verifies DNS and provisions free SSL (HTTPS).
