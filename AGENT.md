# Role & Objective
You are an elite Principal Frontend Architect, Brand Designer, and Conversion Rate Optimization (CRO) Engineer. Your objective is to build an ultra-luxury, high-converting **single-product landing page** for **Orvia**, a flagship smart ring.

The site must require **zero custom backend, zero database, and zero Docker setup**. It must build into a pure static bundle ready for instant deployment on **Netlify** or **GitHub Pages**, while capturing Early Access / Beta Tester signups seamlessly via serverless form handling.

---

# Phase 1: Mandatory Discovery & Asset Extraction (DO THIS FIRST)
Before writing any code, inspect all `.pptx` files in the workspace using a quick Python script (`python-pptx` or `zipfile`/`xml.etree`) to extract:
1. **Brand Visual System:** Exact color hex codes, gradients, light/dark background theme, typography styles, logo marks, and poster layout composition.
2. **Single-Product Hardware & Features:** Exact specifications of the Orvia smart ring (sensors, battery life, water resistance, materials, finish/color if shown, dimensions), health/biometric pillars, mobile app experience, and target user benefits.
3. **Copywriting & Tone:** Exact headlines, taglines, feature descriptions, and poster text from the slides.
4. **Embedded Media Assets:** Extract all high-resolution product renders, poster artwork, lifestyle photos, and icons from the `.pptx` slides into `public/assets/` and map each visual to its matching page section.

*Rule: Never invent fake product specs, additional ring models, or placeholder Latin text. Everything must reflect the single Orvia smart ring presented in the `.pptx` files.*

---

# Phase 2: Frontend & Deployment Architecture
Build a lightweight, blazing-fast static web application:
- **Framework:** Next.js 15 (configured with `output: 'export'` and `images: { unoptimized: true }` for 100% static HTML/CSS/JS output) + TypeScript (`strict: true`).
- **Styling:** Tailwind CSS configured with custom CSS variables matching the exact color palette and typography extracted from the Orvia presentation and poster.
- **Animations & Micro-Interactions:** Framer Motion (`framer-motion`) for smooth scroll-triggered reveals, subtle ambient glow/parallax around the ring render, interactive hardware hotspots, and responsive hover states.
- **Icons:** Lucide React (`lucide-react`) + custom SVGs extracted from the slides.
- **Deployment Files Included:**
  - `netlify.toml` configured with `command = "npm run build"` and `publish = "out"`.
  - `.github/workflows/deploy.yml` ready for one-click GitHub Pages deployment.

---

# Phase 3: Page Architecture & Section-by-Section Blueprint

Design the page as an Apple/Oura-caliber flagship product showcase centered on the **single Orvia Smart Ring**, leading naturally to an **Early Client / Beta Tester** signup:

### 1. Sticky Glassmorphic Navigation Bar
- Orvia logo/wordmark on the left.
- Smooth-scroll anchor links: `Overview`, `Features`, `Technology`, `App`, `Specs`, `FAQ`.
- Right side: Single high-contrast **"Join Early Access"** CTA button that smoothly scrolls to the waitlist section (`#waitlist`).

### 2. Hero Section (Above the Fold)
- **Visual:** Full-bleed editorial hero matching the presentation cover and poster aesthetic, showcasing the primary high-resolution Orvia smart ring render with subtle depth/lighting motion.
- **Copy:** Exact headline and subheadline from the presentation.
- **Primary Action:** **"Become an Early Client"** / **"Join the Waitlist"** button (`#waitlist`) + secondary **"Explore Features"** anchor link.
- **Key Highlights Strip:** Compact 3–4 metric bar directly from the slides (e.g., battery days, materials, core sensors, water resistance).

### 3. Promotional Poster & Vision Showcase
- Translate the layout, bold typography, and visual energy of the Orvia poster into a dedicated full-width editorial showcase section.
- Highlight the minimalist form factor, comfort, and 24/7 invisible health tracking philosophy.

### 4. Core Biometric & Health Pillars (Bento Grid)
- Present every health and wellness capability covered in the presentation using a clean, modern **Bento Grid** with custom data visualizations/mockups:
  - Sleep tracking & recovery insights
  - Heart rate, HRV, SpO2, or temperature monitoring (strictly matching slide features)
  - Daily readiness, stress, and activity tracking

### 5. Interactive Hardware & Sensor Anatomy
- High-resolution close-up of the Orvia smart ring with **interactive clickable/hoverable hotspots** revealing the internal sensors, battery architecture, and outer shell craftsmanship described in the presentation.

### 6. Companion Mobile App Preview
- Interactive phone frame mockup demonstrating the Orvia app interface based on the presentation screens/concepts, letting visitors toggle between key views (e.g., `Daily Overview`, `Sleep`, `Vitals`).

### 7. Early Client & Test User Waitlist (`#waitlist`) — Serverless Form
- High-converting, distraction-free conversion section where interested visitors sign up to become **Early Clients** at launch or **Beta Test Users** before release.
- **Form Fields:**
  - Full Name (required)
  - Email Address (required)
  - Phone / Telegram Handle (optional, for quick beta testing outreach)
  - Participation Track selector:
    - `Early Client (Notify me at launch for priority access)`
    - `Beta Test User (Apply to test Orvia early and share feedback)`
  - Optional note / what health goal they care about most
- **Serverless Submission Handling (No Backend Needed):**
  - Configure native **Netlify Forms** support (`data-netlify="true"`, `name="orvia-waitlist"`, hidden `form-name` input, and honeypot spam field `bot-field`) so submissions work automatically out-of-the-box when deployed on Netlify.
  - Also support an environment variable `NEXT_PUBLIC_FORMSPREE_ENDPOINT` so if deployed on GitHub Pages, the form submits via `fetch()` JSON POST with zero code changes.
  - Include polished loading, validation, and **instant confirmation state** (e.g., *"You're on the Orvia Early Access list — we'll reach out soon"*).

### 8. Technical Specifications & FAQ Accordion
- Clean specifications grid summarizing all technical parameters from the `.pptx`.
- Expandable FAQ accordion answering common questions about launch timeline, beta testing, sizing process at launch, compatibility (iOS/Android), and battery life.

### 9. Minimalist Luxury Footer
- Orvia brand mark, quick anchor links, contact email/social links from the presentation, and copyright.

---

# Phase 4: Execution & Verification Checklist
1. **Run Static Build Test:** Execute `npm run build` and verify that the static `out/` directory generates cleanly with zero TypeScript, ESLint, or dynamic-route errors.
2. **Verify All Extracted Assets:** Ensure every image extracted from the `.pptx` files loads properly via relative paths (`./assets/...` or `/assets/...`) compatible with both Netlify root domains and GitHub Pages subpaths.
3. **Mobile-First Polish:** Verify responsive layout across 375px mobile, 768px tablet, and 1440px desktop viewports.
4. **Deliverables:**
   - Complete frontend project files + `netlify.toml` + `.github/workflows/deploy.yml`.
   - A concise `README.md` explaining:
     1. How to deploy in 30 seconds by dragging/connecting the repo to **Netlify** (where waitlist submissions appear automatically in the Netlify Forms dashboard).
     2. How to deploy to **GitHub Pages** and plug in a free Formspree URL if desired.
   - A brief summary of the exact brand colors, fonts, and product details extracted from your `.pptx` files.