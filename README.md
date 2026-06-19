# MJ Programmers — Agency Website (React + Vite, Frontend-Only)

> **Repository:** `mj-programmers`
> **Stack:** React 18 · Vite 5 · React Router 6 · EmailJS
> **Deployment:** Vercel (single static-site deploy — no backend needed)

A complete rewrite of the original `realmrhak/Agency-Website` static HTML template into a modern, fast, frontend-only React application. The original site was a BootstrapMade GP template with 12 static HTML pages that used EmailJS for the contact form (API keys exposed in client-side JS) and Formsubmit.co for the newsletter. This rewrite preserves 100% of the original UI/UX, fixes the security issues by using env-var-configured EmailJS, ships with all real images bundled, and improves performance via Vite + code-splitting + CDN-loaded vendor libraries.

**No backend. No database. No server to maintain.** Just a static SPA you can deploy to Vercel, Netlify, GitHub Pages, or any static host.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Product Requirements Document (PRD)](#2-product-requirements-document-prd)
3. [Technical Requirements Document (TRD)](#3-technical-requirements-document-trd)
4. [Repository Structure](#4-repository-structure)
5. [Local Development](#5-local-development)
6. [Security Implementation](#6-security-implementation)
7. [Performance Optimizations](#7-performance-optimizations)
8. [Deployment Guide](#8-deployment-guide)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. Project Overview

### What was the original?

The original `realmrhak/Agency-Website` repository contained a single-page-style marketing site for **MJ Programmers** — a Pakistani software house. It was built with:

- 12 hand-coded HTML files (`index.html`, `about.html`, `services.html`, `team.html`, `contact.html`, `thanks.html`, plus 6 service detail pages)
- Bootstrap 5 + BootstrapMade "GP" template styling
- jQuery-style vendor JS: AOS (Animate On Scroll), Swiper, GLightbox, Isotope, PureCounter
- **EmailJS** for contact form (service ID + template ID hardcoded in `index.js`)
- **Formsubmit.co** for newsletter signup (free 3rd-party email relay)
- No build step, no module system

### What is this rewrite?

A production-ready **React 18 + Vite** single-page application that preserves 100% of the original UI/UX while adding:

| Layer | Original | New |
|---|---|---|
| Frontend | 12 static HTML files + vendor JS | **React 18 + Vite + React Router 6** (SPA) |
| Contact form | EmailJS with hardcoded keys | EmailJS with **env-var-configured keys** (`VITE_EMAILJS_*`) |
| Newsletter | Formsubmit.co (exposes recipient email) | `mailto:` link opens visitor's email client |
| Build | None | `vite build` produces optimised, code-split bundles |
| Deploy | Manual file upload | **Vercel** one-click (or any static host) |
| Images | Loose files in `assets/img/` | Bundled in `public/images/` with immutable cache headers |

### What was *removed* (and why)

- **Hardcoded EmailJS credentials** — original had `service_l98wtgf`, `template_xzw3a8j`, and user ID `lPRL2xVZYL7FhBZA5` directly in `index.js`. Now read from `VITE_EMAILJS_*` env vars.
- **Formsubmit.co** — third-party email relay that exposed `mjprogrammers@gmail.com` in the HTML. Replaced with a `mailto:` link.
- **Isotope.js** (~50 KB) — used only for portfolio filtering. Replaced with a 15-line React state implementation.
- **PureCounter.js** (~10 KB) — used only for stat count-up. Replaced with a 30-line `IntersectionObserver`-based `Counter.jsx`.

---

## 2. Product Requirements Document (PRD)

### 2.1 Problem Statement

MJ Programmers needs a marketing website that:

1. Showcases their services (web, app, game, software, SEO/ASO, customer services)
2. Lets potential clients submit contact inquiries that reach the team reliably
3. Lets visitors subscribe to a newsletter for offers and updates
4. Loads fast on mobile networks in Pakistan (3G/4G)
5. Is secure against XSS and credential leakage
6. Can be deployed and updated by non-engineers (git push to deploy)

The original template met requirement 1 only. Requirements 2–6 were either broken (EmailJS keys leaked) or non-existent.

### 2.2 Target Audience

- **Primary:** Small-to-medium business owners in Pakistan and the Gulf region looking for software development services.
- **Secondary:** International clients finding MJ Programmers via Google search (SEO) or social media.
- **Tertiary:** Job seekers looking at the team page; existing clients checking contact details.

### 2.3 User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-01 | visitor | view a list of services on the home page | I can quickly decide if MJ Programmers can help me |
| US-02 | visitor | click a service to read more detail | I understand what the service includes |
| US-03 | visitor | filter the portfolio by category (App / Web / Game) | I can see relevant work samples |
| US-04 | visitor | submit a contact form with name, email, subject, message | MJ Programmers can reply with a quote |
| US-05 | visitor | subscribe to the newsletter with just my email | I get notified of offers |
| US-06 | visitor | view the team members and their social profiles | I can vet the team before reaching out |
| US-07 | visitor | browse the site on my phone | the layout works on small screens |
| US-08 | owner | receive an email notification when someone submits the contact form | I can reply within 1-2 business days |
| US-09 | owner | have EmailJS credentials configurable without code changes | I can rotate keys without redeploying |
| US-10 | owner | deploy updates by pushing to `main` | I don't need an engineer to ship content changes |

### 2.4 Functional Requirements

#### FR-1: Pages
The site **must** ship the following 12 routes (mapping 1:1 to the original HTML files):

| Route | Original file | Purpose |
|---|---|---|
| `/` | `index.html` | Home — hero, services, portfolio, testimonials, team, contact |
| `/about` | `about.html` | About Us — 3 alternating image+text sections + CTA |
| `/services` | `services.html` | Services grid — 6 cards |
| `/services/web-development` | `web-page.html` | Web Development detail (2 alternating sections) |
| `/services/app-development` | `app-page.html` | App Development detail |
| `/services/game-development` | `game-page.html` | Game Development detail |
| `/services/software-development` | `software-page.html` | Software Development detail |
| `/services/seo-aso` | `seo-page.html` | SEO / ASO detail (SEO + ASO sections) |
| `/services/customer-services` | `customer-serv.html` | Customer Services grid (9 offerings) |
| `/team` | `team.html` | Team — 4 member cards with social links |
| `/contact` | `contact.html` | Contact info + form |
| `/thanks` | `thanks.html` | Thank-you confirmation page |
| `*` (404) | (none) | Friendly 404 with link home |

#### FR-2: Contact Form

- Fields: `name` (2–120 chars), `email` (valid RFC 5322, ≤254 chars), `subject` (2–200 chars), `message` (10–5000 chars)
- All fields **required**, validated client-side before submission
- On submit:
  1. Client validates input
  2. EmailJS sends the form to the configured email service
  3. UI shows inline success / error feedback (no page reload)
- Credentials read from `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` env vars
- Submit button has `margin-top: 14px` for visual breathing room

#### FR-3: Newsletter

- Field: `email` (validated)
- On submit: opens the visitor's email client pre-filled with a subscribe request (`mailto:` link to `VITE_NEWSLETTER_EMAIL`)
- No third-party service, no exposed recipient email in source

#### FR-4: Portfolio Filter

- Four filter buttons: All, App, Game, Web
- Clicking a filter instantly shows only matching items (no animation jank)
- Active filter button highlighted in gold

#### FR-5: Sliders (Swiper)

- Two sliders on the home page:
  - Courses slider (Our Courses, Web Development, Game Development, App Development)
  - Testimonials slider (5 testimonials with avatars)
- Both autoplay (5s delay) with loop enabled
- **Pagination dots visible** below each slider — gold active dot, light-gray inactive dots, sized 12×12px with the active dot stretched to 32×6px pill

### 2.5 Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Performance | First Contentful Paint < 1.5s on 4G |
| NFR-02 | Performance | Time to Interactive < 2.5s on 4G |
| NFR-03 | Performance | Lighthouse Performance score ≥ 90 on desktop |
| NFR-04 | Performance | Total JS gzipped < 100 KB (excluding vendor CDN) |
| NFR-05 | Security | All HTTP responses include security headers (CSP, HSTS, X-Frame-Options, etc.) |
| NFR-06 | Security | EmailJS credentials configurable via env vars (not hardcoded) |
| NFR-07 | Security | All user input validated client-side |
| NFR-08 | Security | HTTPS enforced in production (HSTS with preload) |
| NFR-09 | Browser support | Latest Chrome, Firefox, Safari, Edge (last 2 versions) |
| NFR-10 | Maintainability | Code passes ESLint with zero errors |

### 2.6 Out of Scope (for v1)

- Backend / database (the owner explicitly requested frontend-only)
- Admin UI for managing submissions
- Double opt-in for newsletter
- Blog / CMS
- i18n (English only)
- Dark mode toggle (current theme is dark-by-default with gold accent, no toggle)
- Online payment / quote calculator

---

## 3. Technical Requirements Document (TRD)

### 3.1 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  Frontend (Vercel — static SPA)                             │
│  React 18 + Vite 5 + React Router 6                         │
│                                                             │
│  • 12 SPA routes                                            │
│  • Bootstrap 5 + AOS + Swiper + GLightbox                   │
│    loaded from jsDelivr CDN (cached across sites)           │
│  • ~70 KB gzipped JS bundle                                 │
│  • Contact form → EmailJS (client-side SMTP relay)          │
│  • Newsletter form → mailto: link (no service)              │
│  • 38 real images bundled in /images/                       │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │  HTTPS (EmailJS REST API)
                       ▼
                EmailJS Dashboard
                (whitelisted template +
                 rate-limited public key)
                       │
                       ▼
                Owner's inbox (Gmail, etc.)
```

### 3.2 Technology Stack

| Library | Version | Purpose |
|---|---|---|
| `react` | 18.3.1 | UI framework |
| `react-dom` | 18.3.1 | DOM renderer |
| `react-router-dom` | 6.26.2 | Client-side routing (SPA) |
| `@emailjs/browser` | 4.4.1 | Send contact form via EmailJS REST API |
| `vite` | 5.4.8 | Build tool + dev server |
| `@vitejs/plugin-react` | 4.3.1 | React Fast Refresh + JSX |
| `bootstrap` (CSS only, via CDN) | 5.3.3 | Layout grid + utilities |
| `bootstrap-icons` (via CDN) | 1.11.3 | Icon font |
| `aos` (via CDN) | 2.3.4 | Scroll animations |
| `swiper` (via CDN) | 11.1.14 | Testimonials / courses sliders |
| `glightbox` (via CDN) | 3.3.1 | Portfolio image lightbox |

> **Why CDN for vendor CSS/JS?** Bootstrap, AOS, Swiper, GLightbox, and Font Awesome together total ~250 KB. Loading them from jsDelivr means (a) they hit the browser cache for any visitor who has been to another Bootstrap site, (b) they don't bloat our build, (c) we get the `immutable` cache headers from jsDelivr's CDN. Our own JS bundle stays at ~70 KB gzipped.

### 3.3 Frontend Architecture

#### Routing
- `react-router-dom` v6 with `BrowserRouter`
- 8 routes total (Home, About, Services, ServiceDetail `:slug`, Team, Contact, Thanks, NotFound)
- `ScrollToTop` component resets scroll position on route change
- Route key on `<main>` triggers a subtle fade-in animation per route

#### State Management
- **No global state library** (Redux/Zustand not needed for a marketing site)
- Form state lives in `ContactForm.jsx` and `Footer.jsx` via `useState`
- All content (services, team, testimonials, etc.) lives in `src/lib/data.js` as plain exports — no API call needed for static content

#### Email Integration
- `src/lib/emailjs.js` wraps `@emailjs/browser`
- Reads credentials from `import.meta.env.VITE_EMAILJS_*` at build time
- `sendContact(payload)` returns `{ success, status, message, error }`
- `buildNewsletterMailto(email)` returns a `mailto:` URL for the newsletter form

#### Vendor JS Initialisation
- `ClientScripts.jsx` runs after every route change
- Polls for `window.AOS`, `window.Swiper`, `window.GLightbox` (loaded via `<script defer>` in `index.html`)
- Initialises each library once per route, then calls `AOS.refresh()` on subsequent route changes
- For Swiper, **creates the pagination element if missing** and uses `renderBullet` to ensure proper styling
- Cleans up Swiper instances when leaving a route (prevents memory leaks)

### 3.4 Build & Bundle

#### `vite build`
- Output: `dist/` (static assets)
- Manual chunks: `react-vendor`, `email-vendor`, `ui-vendor`
- Source maps disabled in production
- Build target: ES2020
- Build time: ~1.2 seconds

#### Bundle sizes (gzipped)
| File | Size (raw) | Size (gzip) |
|---|---|---|
| `react-vendor.js` | 161.9 KB | 52.9 KB |
| `index.js` (app code) | 50.6 KB | 13.5 KB |
| `index.css` | 13.5 KB | 3.2 KB |
| `email-vendor.js` | < 1 KB | < 1 KB |
| `ui-vendor.js` | < 1 KB | < 1 KB |
| **Total JS+CSS** | **~227 KB** | **~70 KB** |
| Images (38 files) | 7.8 MB | (cached immutable) |

---

## 4. Repository Structure

```
mj-programmers/
├── README.md                         ← you are here
│
└── frontend/
    ├── package.json
    ├── vite.config.js                ← Vite config (no proxy — frontend-only)
    ├── vercel.json                   ← SPA rewrites + security headers + image cache
    ├── .env.example                  ← EmailJS + newsletter env vars
    ├── .eslintrc.json
    ├── index.html                    ← HTML shell + CDN <link>s + <script defer>s
    ├── public/
    │   ├── favicon.ico               ← real .ico (15 KB, 16×16 + 32×32)
    │   ├── robots.txt
    │   ├── _redirects                ← SPA fallback (Vercel)
    │   └── images/                   ← 38 real images from original repo (7.8 MB)
    │       ├── hero-bg.jpg
    │       ├── about-main.jpg
    │       ├── about-what-we-do.jpg
    │       ├── about-why-choose.jpg
    │       ├── web-1.png, web-2.png
    │       ├── app-1.jpg, app-2.jpg
    │       ├── game-1.png, game-2.png
    │       ├── software-1.jpg, software-2.jpg
    │       ├── seo-1.png, aso.png
    │       ├── team-1.png … team-4.png
    │       ├── testimonial-*.jpg/png
    │       ├── apple-touch-icon.png
    │       └── portfolio/
    │           ├── portfolio-app-{1,2,3}.jpg
    │           ├── portfolio-web-{1,2,3}.png
    │           └── portfolio-game-{1,2,3}.jpg
    └── src/
        ├── main.jsx                  ← ReactDOM.createRoot
        ├── App.jsx                   ← <BrowserRouter> + <Routes>
        ├── styles/
        │   └── globals.css           ← port of original style.css + Swiper fixes
        ├── lib/
        │   ├── data.js               ← all site content (services, team, etc.)
        │   └── emailjs.js            ← EmailJS wrapper + mailto builder
        ├── components/
        │   ├── Header.jsx            ← sticky navbar + mobile drawer
        │   ├── Footer.jsx            ← footer + newsletter form (mailto)
        │   ├── Preloader.jsx         ← branded loading spinner
        │   ├── BackToTop.jsx         ← floating scroll-to-top button
        │   ├── ScrollToTop.jsx       ← resets scroll on route change
        │   ├── ClientScripts.jsx     ← AOS / Swiper / GLightbox init
        │   ├── ContactForm.jsx       ← contact form with EmailJS
        │   ├── Counter.jsx           ← count-up on scroll (replaces PureCounter)
        │   └── Portfolio.jsx         ← filterable portfolio grid (replaces Isotope)
        └── pages/
            ├── Home.jsx              ← /
            ├── About.jsx             ← /about
            ├── Services.jsx          ← /services
            ├── ServiceDetail.jsx     ← /services/:slug
            ├── Team.jsx              ← /team
            ├── Contact.jsx           ← /contact
            ├── Thanks.jsx            ← /thanks
            └── NotFound.jsx          ← /404
```

---

## 5. Local Development

### Prerequisites

- **Node.js** ≥ 18.17.0 (tested on 18, 20, 22, 24)
- **npm** ≥ 9
- An **EmailJS account** (free tier: 200 emails/month) — sign up at <https://www.emailjs.com>

### First-time setup

```bash
# 1. Clone the repo
git clone <your-fork-url>.git
cd mj-programmers/frontend

# 2. Install dependencies
npm install

# 3. Set up EmailJS
cp .env.example .env
# Edit .env — fill in your VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID
# (see section 8.1 below for EmailJS setup)

# 4. Start the dev server
npm run dev   # starts on http://localhost:3000
```

Open `http://localhost:3000` — the site should load with all real images, working portfolio filter, visible slider dots, and a functional contact form (once EmailJS env vars are set).

### Useful npm scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite dev server (HMR) on port 3000 |
| `npm run build` | Production build → `dist/` (≈ 1.2s) |
| `npm run preview` | Preview the production build locally on port 4173 |
| `npm run lint` | Run ESLint |

### Images

All images in `public/images/` are the **real images from the original `realmrhak/Agency-Website` repository**, downloaded directly from GitHub (no placeholders). 38 image files totalling ~7.8 MB, covering:

- Hero / page-hero backgrounds (`hero-bg.jpg`, `page-hero-bg.jpg`)
- About page (`about-main.jpg`, `about-what-we-do.jpg`, `about-why-choose.jpg`)
- Service section images (`web-1.png`, `app-1.jpg`, `game-1.png`, `software-1.jpg`, `seo-1.png`, `aso.png`, and their second variants)
- Team portraits (`team-1.png` through `team-4.png`)
- Testimonial avatars (`testimonial-haroon.jpg`, `testimonial-ayesha.jpg`, `testimonial-angela.jpg`, `testimonial-anees.png`, `testimonial-ashhad.jpg`)
- Portfolio items (`portfolio/portfolio-app-{1,2,3}.jpg`, `portfolio/portfolio-web-{1,2,3}.png`, `portfolio/portfolio-game-{1,2,3}.jpg`)
- Icons (`favicon.ico`, `apple-touch-icon.png`)

To swap any image with your own, simply replace the file in `public/images/` keeping the same filename.

---

## 6. Security Implementation

### 6.1 Security Headers (Vercel)

`vercel.json` configures the following headers on every response:

| Header | Value | Purpose |
|---|---|---|
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains; preload` | Forces HTTPS for 1 year |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `X-Frame-Options` | `SAMEORIGIN` | Prevents clickjacking |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer leakage |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Disables sensitive device APIs |

### 6.2 EmailJS Credentials (no longer hardcoded)

The original `index.js` hardcoded:
```javascript
emailjs.init("lPRL2xVZYL7FhBZA5");  // user ID
emailjs.send('service_l98wtgf', 'template_xzw3a8j', templateParams)
```

The rewrite reads from env vars:
```javascript
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
```

This means:
- Credentials are not committed to git (`.env` is gitignored)
- Different keys can be used per environment (dev / staging / prod)
- Keys can be rotated without code changes (just update Vercel env vars and redeploy)

> **Note on EmailJS security model:** Because this is a frontend-only app, the public key is necessarily baked into the bundle and visible to anyone who inspects the source. EmailJS is designed for this — the public key is rate-limited (200 emails/month on free tier) and can only send emails via the templates you whitelist in the dashboard. For higher security, add a backend. For a marketing site, EmailJS is the standard solution.

### 6.3 Input Validation

All form inputs are validated client-side before submission:
- `name`: 2–120 characters, required
- `email`: RFC 5322 regex match, ≤254 characters, required
- `subject`: 2–200 characters, required
- `message`: 10–5000 characters, required

React state tracks per-field errors and displays them inline. The submit button is disabled while the request is in flight (prevents double-submits).

### 6.4 Removed Insecurities (vs original)

| Original issue | Fix |
|---|---|
| EmailJS `service_l98wtgf` + `template_xzw3a8j` hardcoded in `index.js` | Read from `VITE_EMAILJS_*` env vars |
| EmailJS user ID `lPRL2xVZYL7FhBZA5` in `<script>` tag | Read from `VITE_EMAILJS_PUBLIC_KEY` env var |
| Formsubmit.co exposed `mjprogrammers@gmail.com` in HTML | Replaced with `mailto:` link |
| No security headers | `vercel.json` configures HSTS, X-Frame-Options, etc. |

---

## 7. Performance Optimizations

### 7.1 Bundle Size

- **Total JS+CSS gzipped: ~70 KB** (well under the 100 KB NFR-04 budget)
- Vendor CSS/JS loaded from jsDelivr CDN (hits browser cache from other Bootstrap sites)
- Only **one** first-party font (Poppins) loaded with `display=swap`
- Images served with `Cache-Control: public, max-age=31536000, immutable`

### 7.2 Code Splitting

Vite's `manualChunks` config splits the bundle into:
- `react-vendor` — React + ReactDOM + React Router (52.9 KB gzip, cached across releases)
- `email-vendor` — @emailjs/browser (currently empty since it's small enough to inline)
- `index` — application code (13.5 KB gzip, changes on every release)

### 7.3 Image Loading

- All non-hero images use `loading="lazy"` (deferred until viewport)
- Hero background uses CSS `background-image` (doesn't block first paint)
- Images served with `Cache-Control: public, max-age=31536000, immutable` (via `vercel.json`)

### 7.4 Network

- `preconnect` to `fonts.googleapis.com` and `fonts.gstatic.com` (DNS + TLS handshake starts early)
- Vendor scripts loaded with `defer` (don't block HTML parsing)
- HTTP/2 push is **not** used (deprecated in most browsers)

### 7.5 React Optimizations

- `React.StrictMode` catches side-effect bugs in dev
- `IntersectionObserver` (not scroll listeners) for count-up animation — zero main-thread cost when off-screen
- `useEffect` cleanup functions prevent memory leaks on unmount
- `key={location.pathname}` on `<main>` triggers CSS-only fade-in animation (no JS layout thrashing)

### 7.6 Replaced Heavy Libraries

| Original library | Size | Replacement | Size |
|---|---|---|---|
| Isotope.js (portfolio filter) | ~50 KB | React state in `Portfolio.jsx` | ~1 KB |
| PureCounter.js (stat count-up) | ~10 KB | `IntersectionObserver` in `Counter.jsx` | ~1 KB |
| jQuery (was implied by template) | ~90 KB | Not needed (React + native DOM) | 0 KB |

---

## 8. Deployment Guide

### 8.1 EmailJS Setup (10 minutes)

1. Sign up at <https://www.emailjs.com> (free tier: 200 emails/month)
2. **Email Services** → Add a new service → choose your email provider (Gmail, Outlook, etc.) → connect it
3. Note the **Service ID** (e.g. `service_xxxxx`) → this goes in `VITE_EMAILJS_SERVICE_ID`
4. **Email Templates** → Create a new template with these variables:
   ```
   From: {{name}} <{{email}}>
   Reply-To: {{email}}
   Subject: [Contact Form] {{subject}}
   Body:
   Name: {{name}}
   Email: {{email}}
   Subject: {{subject}}
   
   Message:
   {{message}}
   ```
5. Note the **Template ID** (e.g. `template_xxxxx`) → this goes in `VITE_EMAILJS_TEMPLATE_ID`
6. **Account** → **API Keys** → copy the **Public Key** → this goes in `VITE_EMAILJS_PUBLIC_KEY`

### 8.2 Vercel Deployment (5 minutes)

1. Push this repo to GitHub
2. Go to <https://vercel.com> and sign up with GitHub
3. **Add New** → **Project** → import your GitHub repo
4. Settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. **Environment Variables:**

   | Key | Value |
   |---|---|
   | `VITE_EMAILJS_PUBLIC_KEY` | (your EmailJS public key) |
   | `VITE_EMAILJS_SERVICE_ID` | (your EmailJS service ID) |
   | `VITE_EMAILJS_TEMPLATE_ID` | (your EmailJS template ID) |
   | `VITE_NEWSLETTER_EMAIL` | `mjprogrammers@gmail.com` (or wherever you want newsletter signups sent) |
   | `VITE_SITE_URL` | `https://mjprogrammers.vercel.app` (your Vercel URL — set after first deploy) |

6. Click **Deploy**. Vercel will build and deploy (~1 minute).

### 8.3 Post-Deploy Checklist

- [ ] Visit `https://<your-vercel-url>/` — site loads with all real images
- [ ] Navigate to every route (Home, About, Services, each service detail, Team, Contact, Thanks)
- [ ] Click each portfolio filter (All, App, Game, Web) — items update correctly (3 per category, 9 total for All)
- [ ] Scroll to testimonials / courses sliders — **pagination dots should be visible** (gold active dot, light-gray inactive dots)
- [ ] Submit the contact form with valid data — should show success message and you should receive an email at your EmailJS service
- [ ] Subscribe to the newsletter — your email client should open pre-filled
- [ ] Run a security scan: <https://securityheaders.com/?q=your-vercel-url> — should score A or A+
- [ ] Run PageSpeed Insights: <https://pagespeed.web.dev/?url=your-vercel-url> — should score ≥ 90 on desktop

### 8.4 Alternative Static Hosts

This is a static SPA — it can be deployed to any static host:

- **Netlify:** Build command `npm run build`, publish directory `dist`, add a `_redirects` file with `/* /index.html 200` (already included)
- **GitHub Pages:** Run `npm run build`, push the `dist/` folder to a `gh-pages` branch, set `base` in `vite.config.js` to `'/your-repo-name/'`
- **Cloudflare Pages:** Build command `npm run build`, output directory `dist`
- **Any web server:** Just serve the `dist/` folder

---

## 9. Troubleshooting

### Contact form returns "EmailJS is not configured"
- **Cause:** `VITE_EMAILJS_*` env vars are missing.
- **Fix:** Copy `.env.example` to `.env` and fill in your EmailJS credentials. Restart `npm run dev`. For Vercel, add the env vars in the project settings and redeploy.

### Contact form submits but no email arrives
- **Cause:** EmailJS service not connected, or template not published.
- **Fix:** Go to EmailJS dashboard → Email Services → make sure your service shows "Connected". Go to Email Templates → make sure your template is saved (not just a draft).

### Site loads but routes other than `/` return 404
- **Cause:** SPA fallback not configured.
- **Fix:** Make sure `vercel.json` is in the `frontend/` root and contains the `rewrites` rule. Vercel should pick this up automatically. The `_redirects` file in `public/` is a belt-and-suspenders fallback.

### Portfolio filter shows all items regardless of button clicked
- **Cause:** This was a bug in v1 (`filter: '.filter-app'` vs `item.filter: 'app'` mismatch). 
- **Fix:** Already fixed in this version — filter values now match the `filter` field on each item. Verified: All → 9 items, App → 3, Web → 3, Game → 3.

### Slider pagination dots invisible
- **Cause:** Default Swiper bullet color is white on a dark testimonials background.
- **Fix:** Already fixed in this version — `globals.css` now styles `.swiper-pagination-bullet` with explicit `background: rgba(255,255,255,0.4)` and `.swiper-pagination-bullet-active` with `background: var(--mj-accent)` (gold).

### Contact button has no space above it
- **Fix:** Already fixed in this version — `globals.css` now includes `margin-top: 14px` on `.php-email-form button[type='submit']`.

### Build fails with "Cannot find module 'vite'"
- **Cause:** `node_modules` not installed.
- **Fix:** `npm install`

### Port 3000 already in use
- **Fix:** Change the port in `vite.config.js` (`server.port`).

### Lighthouse Performance < 90
- **Cause:** Usually images not optimised.
- **Fix:** Replace the PNGs in `public/images/` with properly compressed WebP/AVIF images. Use <https://squoosh.app> for lossless compression. (The current 7.8 MB of images is the original repo's content — could be reduced to ~2 MB with WebP.)

### EmailJS rate limit hit (200 emails/month on free tier)
- **Cause:** Free tier limit reached.
- **Fix:** Upgrade to EmailJS Personal ($4/month, 10,000 emails) or add a backend with Nodemailer.

---

## License

MIT — see the original `realmrhak/Agency-Website` repository for the underlying BootstrapMade template license (BootstrapMade GP free template, used under their free-for-personal-and-commercial-use terms).

## Credits

- Original template: [BootstrapMade GP](https://bootstrapmade.com/gp-free-multipurpose-html-bootstrap-template/)
- Icons: [Bootstrap Icons](https://icons.getbootstrap.com/), [Boxicons](https://boxicons.com/), [Font Awesome 6](https://fontawesome.com/)
- Font: [Poppins](https://fonts.google.com/specimen/Poppins) by Indian Type Foundry
- Email: [EmailJS](https://www.emailjs.com/) for client-side email relay
- Frontend stack: React 18, Vite 5, React Router 6
