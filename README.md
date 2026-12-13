# ORVIA Smart Ring — Flagship Product Landing Page

> **More in Every Move.** *Your day, simplified.* — *Your world, in orbit.*

A pure static, zero-backend **Next.js 15 + TypeScript + Tailwind CSS + Framer Motion** single-product landing page for the **ORVIA Smart Ring** (created by Team Auralis: Robiya, Muhabbat, Mushtariy, and Munisa).

It builds into a 100% static `out/` bundle with zero custom server, zero database, and zero Docker setup, while capturing **Early Client** and **Beta Test User** signups via serverless form handling.

---

## Local Development & Static Build

```bash
npm install
npm run dev      # Local preview at http://localhost:3000
npm run build    # Exports static bundle to ./out
```

---

## 1. Deploy to Netlify in 30 Seconds (Recommended — Automatic Waitlist Dashboard)

Waitlist submissions work **out of the box** on Netlify via native **Netlify Forms** (`orvia-waitlist`), with zero external keys required:

1. Push this repository to GitHub (or drag-and-drop the generated `out/` folder at [app.netlify.com/drop](https://app.netlify.com/drop)).
2. If connecting via GitHub, Netlify reads `netlify.toml` automatically:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
3. Open your site in the Netlify dashboard → **Forms** → **`orvia-waitlist`** to view, export, or set email notifications for every Early Client and Beta Test User signup.

*(Note: `public/__forms.html` is included so Netlify's static build parser reliably detects every form field on Next.js App Router static exports.)*

---

## 2. Deploy to GitHub Pages (+ Optional Free Formspree Endpoint)

A ready-to-use GitHub Actions workflow is included at `.github/workflows/deploy.yml`:

1. Push this project to a GitHub repository on the `main` branch.
2. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. *(Optional, for live waitlist submissions on GitHub Pages)*:
   - Create a free form at [formspree.io](https://formspree.io/) and copy its endpoint URL (e.g. `https://formspree.io/f/xxxxxxxx`).
   - In GitHub, go to **Settings → Secrets and variables → Actions → Variables** and add a repository variable:
     - **Name:** `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
     - **Value:** `https://formspree.io/f/xxxxxxxx`
4. Push to `main` (or trigger **Deploy ORVIA Static Site to GitHub Pages** manually under the **Actions** tab). The workflow automatically configures `NEXT_PUBLIC_BASE_PATH` for subpath compatibility and publishes `out/`.

---

## Brand & Product System Extracted from the ORVIA Presentations

- **Color Palette:**
  - Deep Obsidian Night: `#0E0A1B`
  - Midnight Purple (Hero Surface): `#2A1B52` / `#1E1638`
  - Soft Lavender (Accent & UI): `#C4B5FD` / `#B8A6F0`
  - Electric Violet Glow: `#7E64E0`
  - Silver Foil (Metallic Accents): `#BFC4CC` / `#C9CCD6`
  - Starlight Highlight: `#F3D58B`
- **Typography:** Editorial Serif display headlines (`Newsreader`, mirroring the poster & presentation headings with italic lavender emphasis) paired with clean geometric sans (`Plus Jakarta Sans`) and wide-tracked uppercase labels.
- **Single-Product Pillars:** Health Tracking (all-day live heart & wellness), Pay with a Touch (contactless tap-to-pay — no wallet, no cards), Built-In GPS (location & wayfinding), unified inside one companion mobile app.
- **Packaging Kit:** `95 × 95 × 60 mm` FSC soft-touch matte two-tier box with purple velvet ring tray and woven pull-tab hidden drawer (circular charging puck, USB cable, welcome/pairing/warranty card), plus Constellation Wrapping Paper (`70 gsm`) and reusable Orbit Bag (`210 gsm`).
