<div align="center">

<img src="src/components/logo.png" alt="QWay Healthcare Logo" width="120" />

# 🏥 QWay Healthcare

### **AI-Driven Revenue Governance Built for Healthcare Complexity**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-Private-red?style=for-the-badge)]()

<br />

<p align="center">
  <b>Fewer Denials · Faster Reimbursement · Predictable Cash Flow</b>
</p>

<p align="center">
  <a href="#-about-the-company">About</a> ·
  <a href="#-website-architecture">Architecture</a> ·
  <a href="#-revenue-cycle-flow">RCM Flow</a> ·
  <a href="#-tech-stack">Tech Stack</a> ·
  <a href="#-getting-started">Get Started</a> ·
  <a href="#-deployment">Deploy</a>
</p>

</div>

---

## 📑 Table of Contents

- [🏢 About the Company](#-about-the-company)
- [📊 By The Numbers](#-by-the-numbers)
- [🌐 Website Architecture](#-website-architecture)
- [💰 Revenue Cycle Flow](#-revenue-cycle-flow)
- [🧠 AI Governance Engine](#-ai-governance-engine)
- [🏛️ Who We Serve](#-who-we-serve)
- [🏗️ Tech Stack](#-tech-stack)
- [🎨 Design System](#-design-system)
- [📂 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [🌍 Deployment](#-deployment)
- [🔒 Security & Compliance](#-security--compliance)
- [📫 Contact](#-contact)
- [📄 License](#-license)

---

## 🏢 About the Company

**QWay Healthcare** is a leading AI-enabled healthcare revenue authority headquartered in **Cranbury, New Jersey** with operational offices in **Chennai, India**. We specialize in transforming the financial health of healthcare organizations dealing with constant unpredictability in their revenue cycles.

We prevent denial-driving errors **before** claims are submitted, increase clean claim rates, accelerate reimbursement, and stabilize cash flow — **without adding headcount.**

> *"The result: **measurable control** instead of constant reaction."*

### Core Capabilities

- 🤖 **AI-Powered Medical Coding** — ICD-10, CPT, HCPCS auto-assignment
- 🛡️ **Clean Claim Governance** — Pre-submission scrubbing
- 📡 **EDI Enrollment & Clearinghouse** — Payer connectivity
- 💸 **Old A/R Recovery & Denial Management** — Aged receivables recovery
- 📋 **Provider Credentialing** — CAQH management at scale
- 🏥 **EHR Support & Integration** — Workflow automation

---

## 📊 By The Numbers

| Metric | Value |
|:---|:---|
| 📋 Charts Coded Annually | **15M+** |
| 💰 A/R Transactions Annually | **$180B+** |
| 📄 Credentialing Applications | **500K+** |
| 👨‍⚕️ Providers Supported | **6,000+** |
| ✅ Clean Claim Rate | **99.2%** |
| ⚡ Denial Reduction | **-65%** |
| ⏱️ A/R Collection Cycle | **< 28 Days** |
| 📈 Average Client ROI | **3.5x** |

---

## 🌐 Website Architecture

> A high-performance, single-page React application with hash-based routing, scroll-driven animations, and an editorial healthcare design system.

```mermaid
graph TB
    subgraph CLIENT["🖥️ CLIENT BROWSER"]
        direction TB
        ENTRY["📄 index.html<br/>─────────────<br/>Single Entry Point"]
        MAIN["⚛️ main.tsx<br/>─────────────<br/>React DOM Root"]
        APP["🎛️ App.tsx<br/>─────────────<br/>Router · Scroll Engine<br/>Animation Controller"]
    end

    subgraph PAGES["📑 PAGE ROUTES"]
        direction LR
        HOME["🏠 Home<br/>─────────<br/>Hero → HowWeHelp<br/>→ WhoWeServe → About<br/>→ Whitepaper → Testimonials<br/>→ Contact"]
        SERVICES["⚙️ Services<br/>─────────<br/>#services"]
        SPECIALTIES["🏥 Specialties<br/>─────────<br/>#specialties"]
        RESOURCES["📚 Resources<br/>─────────<br/>#resources"]
        ABOUT_PAGE["👥 About Us<br/>─────────<br/>#about"]
        LEGAL["📜 Legal<br/>─────────<br/>#privacy · #terms"]
    end

    subgraph SHARED["🧩 SHARED COMPONENTS"]
        direction LR
        NAV["🧭 Nav<br/>Live Clock · Scroll Effects"]
        FOOTER["📍 Footer<br/>Links · Locations"]
        MARKDOWN["📝 MarkdownRenderer<br/>Dynamic Content Parser"]
        SCROLL_REVEAL["✨ ScrollRevealParagraph<br/>Intersection Observer"]
    end

    subgraph DESIGN["🎨 DESIGN SYSTEM"]
        direction LR
        CSS["🎨 index.css<br/>Tailwind v4 · Custom Tokens<br/>Animations · Typography"]
        TILT["🔮 use3DTilt<br/>Interactive Card Effects"]
        CN["🔧 cn.ts<br/>Class Merge Utility"]
    end

    subgraph DATA["💾 DATA LAYER"]
        direction LR
        WEBSITE_DATA["📊 websiteData.ts<br/>Services · Solutions<br/>Specialties · Blog Posts"]
    end

    ENTRY --> MAIN --> APP
    APP --> NAV
    APP --> HOME
    APP --> SERVICES
    APP --> SPECIALTIES
    APP --> RESOURCES
    APP --> ABOUT_PAGE
    APP --> LEGAL
    APP --> FOOTER
    SERVICES --> MARKDOWN
    SERVICES --> WEBSITE_DATA
    SPECIALTIES --> WEBSITE_DATA
    RESOURCES --> WEBSITE_DATA
    HOME --> SCROLL_REVEAL
    SHARED --> CSS
    SHARED --> TILT
    SHARED --> CN

    style CLIENT fill:#0D1B2A,stroke:#1467B3,stroke-width:3px,color:#F1F1F1
    style PAGES fill:#1B2838,stroke:#FF6900,stroke-width:2px,color:#F1F1F1
    style SHARED fill:#1B2838,stroke:#1467B3,stroke-width:2px,color:#F1F1F1
    style DESIGN fill:#0D1B2A,stroke:#1467B3,stroke-width:2px,color:#F1F1F1
    style DATA fill:#0D1B2A,stroke:#FF6900,stroke-width:2px,color:#F1F1F1
```

---

## 💰 Revenue Cycle Flow

> QWay Healthcare's 5-stage AI-governed revenue cycle pipeline — from patient intake to cash recovery.

```mermaid
flowchart LR
    A["📋 <b>STAGE 01</b><br/>──────────────<br/>Patient Intake<br/><i>Eligibility · Prior Auth<br/>Demographics Capture</i><br/>──────────────<br/>✅ 99.8% Match Rate"]
    B["🛡️ <b>STAGE 02</b><br/>──────────────<br/>Charge & Code<br/><i>CPC/CCS Coding<br/>DRG/HCC Verification</i><br/>──────────────<br/>✅ 99.1% Accuracy"]
    C["📡 <b>STAGE 03</b><br/>──────────────<br/>Submission Gateway<br/><i>EDI Clearinghouse<br/>Rejection Resolution</i><br/>──────────────<br/>✅ 99.2% Clean Claims"]
    D["💸 <b>STAGE 04</b><br/>──────────────<br/>A/R & Reconcile<br/><i>Aged A/R Recovery<br/>Payment Posting</i><br/>──────────────<br/>✅ < 28 Days Cycle"]
    E["⚡ <b>STAGE 05</b><br/>──────────────<br/>Denial Resolver<br/><i>Appeal Routing<br/>Root-Cause Analytics</i><br/>──────────────<br/>✅ 85.2% Recovery"]

    A ==>|"AI Validated"| B
    B ==>|"Pre-Scrubbed"| C
    C ==>|"EDI Transmitted"| D
    D ==>|"Flagged"| E
    E -.->|"Feedback Loop"| A

    style A fill:#063E70,stroke:#1467B3,stroke-width:3px,color:#F1F1F1
    style B fill:#063E70,stroke:#1467B3,stroke-width:3px,color:#F1F1F1
    style C fill:#063E70,stroke:#1467B3,stroke-width:3px,color:#F1F1F1
    style D fill:#063E70,stroke:#FF6900,stroke-width:3px,color:#F1F1F1
    style E fill:#063E70,stroke:#FF6900,stroke-width:3px,color:#F1F1F1
```

---

## 🧠 AI Governance Engine

> How QWay's AI layer intercepts errors across the entire revenue cycle.

```mermaid
flowchart TB
    subgraph AI_CORE["🤖 AI GOVERNANCE ENGINE"]
        direction TB
        NLP["🔤 NLP Parser<br/>Clinical Note Extraction"]
        CODE_AI["⚙️ Code AI<br/>ICD-10 · CPT · HCPCS<br/>Auto-Assignment"]
        PREDICT["📈 Predictive Model<br/>Denial Probability Scoring"]
        AUDIT["🔍 Audit Bot<br/>Real-time Compliance Check"]
    end

    subgraph INPUTS["📥 INPUTS"]
        direction TB
        CHARTS["📋 Patient Charts"]
        CLAIMS["📄 Claim Forms"]
        PAYER["🏛️ Payer Rules DB"]
    end

    subgraph OUTPUTS["📤 OUTPUTS"]
        direction TB
        CLEAN["✅ Clean Claims<br/>99.2% First-Pass Rate"]
        ALERTS["⚠️ Risk Alerts<br/>Pre-Submission Flags"]
        REPORTS["📊 Analytics Dashboard<br/>Real-time KPI Tracking"]
    end

    CHARTS --> NLP
    CLAIMS --> CODE_AI
    PAYER --> PREDICT
    NLP --> CODE_AI
    CODE_AI --> AUDIT
    PREDICT --> AUDIT
    AUDIT --> CLEAN
    AUDIT --> ALERTS
    AUDIT --> REPORTS

    style AI_CORE fill:#0D1B2A,stroke:#1467B3,stroke-width:3px,color:#F1F1F1
    style INPUTS fill:#1B2838,stroke:#FF6900,stroke-width:2px,color:#F1F1F1
    style OUTPUTS fill:#1B2838,stroke:#1467B3,stroke-width:2px,color:#F1F1F1
```

---

## 🏛️ Who We Serve

```mermaid
mindmap
  root(("🏥<br/>QWay<br/>Healthcare"))
    🏢 Hospitals & Health Systems
      Multi-facility RCM
      Enterprise coding
      DRG optimization
    👨‍⚕️ Physician Groups
      Practice management
      Specialty billing
      Provider credentialing
    💻 EHR & Tech Companies
      Integration support
      Workflow automation
      Compliance audits
    📋 Credentialing
      500K+ applications
      Payer enrollment
      CAQH management
```

---

## 🏗️ Tech Stack

| Layer | Technology |
|:---|:---|
| **Framework** | React 19.2 + TypeScript 5.9 |
| **Styling** | Tailwind CSS v4 + custom CSS animations |
| **Build Tool** | Vite 7.3 with `vite-plugin-singlefile` |
| **Routing** | Custom hash-based router (no external dependency) |
| **Deployment** | Vercel & Netlify (zero-config) |
| **Compliance** | HIPAA-aware, HSTS preload, CSP headers |

### Key Technical Features

| Feature | Implementation |
|:---|:---|
| ⚡ **Zero-Config SPA** | Hash-based routing with no external router dependency |
| 🎬 **Scroll Animations** | `IntersectionObserver`-driven reveal & mask-up transitions |
| 🔮 **3D Tilt Effects** | Custom `use3DTilt` hook for interactive card perspectives |
| 📊 **Animated Counters** | `requestAnimationFrame`-powered eased counting with cubic bezier |
| 🎨 **Editorial Design** | Custom typography system with display, serif-italic, and mono fonts |
| 🏗️ **Single-File Build** | `vite-plugin-singlefile` for self-contained HTML deployment |
| 🔒 **Security Headers** | CSP, HSTS, X-Frame-Options via Netlify & Vercel configs |
| 🌊 **Parallax Blobs** | CSS custom property `--scroll-y` driven background elements |
| 📱 **Fully Responsive** | Mobile-first grid layouts with breakpoint-aware components |
| 🎯 **Live Clock** | Real-time IST clock in navigation ticker bar |

---

## 🎨 Design System

The website uses a premium editorial design language inspired by healthcare authority and trust.

| Token | Value | Usage |
|:---|:---|:---|
| 🔵 **Primary Blue** | `#1467B3` | Brand primary, CTAs, data accents |
| 🟠 **Accent Orange** | `#FF6900` | Highlights, emphasis, energy |
| ⬛ **Ink** | `#121C27` | Body text, headings |
| ⬜ **Paper** | `#F5F0EB` | Background surfaces |
| 🦴 **Bone** | `#F1F1F1` | Light backgrounds, cards |
| 🔷 **Deep Navy** | `#063E70` | Dark sections, footer |

**Typography:** Display (bold sans), Serif Italic (editorial accents), Mono (data/metrics)

---

## 📂 Project Structure

```
QwayHealthCare/
│
├── 📄 index.html                    # Entry point
├── 📦 package.json                  # Dependencies & scripts
├── ⚙️ vite.config.ts                # Vite + React + Tailwind + SingleFile
├── 🔧 tsconfig.json                 # TypeScript configuration
├── 🚀 vercel.json                   # Vercel deployment & security headers
├── 🚀 netlify.toml                  # Netlify deployment & security headers
├── 📝 colors_extracted.md           # Brand color reference
│
├── 📁 src/
│   ├── ⚛️ App.tsx                    # Root component · Router · Scroll engine
│   ├── ⚛️ main.tsx                   # React DOM mount
│   ├── 🎨 index.css                 # Global styles · Tailwind · Animations
│   │
│   ├── 📁 components/
│   │   ├── 🧭 Nav.tsx               # Fixed navbar · Live clock · Mobile menu
│   │   ├── 🦸 Hero.tsx              # Hero banner · Animated counters · Marquee
│   │   ├── 💡 HowWeHelp.tsx         # Service methodology showcase
│   │   ├── 👥 WhoWeServe.tsx        # Client segments (Hospitals, Physicians, EHR)
│   │   ├── 📊 About.tsx             # Interactive dashboard · Tab system · Charts
│   │   ├── 📰 WhitepaperCTA.tsx     # Whitepaper download call-to-action
│   │   ├── ⭐ Testimonials.tsx      # Client testimonials carousel
│   │   ├── 📞 Contact.tsx           # Contact form · Consultation request
│   │   ├── 📍 Footer.tsx            # Site footer · Links · Locations
│   │   ├── ⚙️ ServicesSolutions.tsx  # Full services page · RCM flow pipeline
│   │   ├── 🏥 Specialties.tsx       # Medical specialty breakdown
│   │   ├── 📚 Resources.tsx         # Blog · Articles · Insights
│   │   ├── 👤 AboutPage.tsx         # Detailed company about page
│   │   ├── 📜 Legal.tsx             # Privacy policy · Terms of service
│   │   ├── 📝 MarkdownRenderer.tsx  # Dynamic markdown content parser
│   │   ├── ✨ ScrollRevealParagraph.tsx  # Word-by-word scroll reveal
│   │   └── 🖼️ *.png / *.jpg         # Optimized image assets
│   │
│   └── 📁 utils/
│       ├── 🔧 cn.ts                 # clsx + tailwind-merge utility
│       ├── 🔮 use3DTilt.ts          # Mouse-tracking 3D tilt hook
│       └── 📊 websiteData.ts        # Centralized content data store
│
└── 📁 dist/                         # Production build output
    └── 📄 index.html                # Self-contained single-file bundle
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/Sudarsan003-max/QwayHealthCare.git

# Navigate to project directory
cd QwayHealthCare

# Install dependencies
npm install
```

### Available Scripts

| Script | Description |
|:---|:---|
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build a production single-file HTML bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 🌍 Deployment

This project is configured for **zero-config deployment** on both Vercel and Netlify with enterprise-grade security headers.

```mermaid
flowchart LR
    subgraph DEV["👨‍💻 DEVELOPMENT"]
        CODE["📝 Code Changes"]
        GIT["📦 Git Push"]
    end

    subgraph CI["⚙️ CI/CD PIPELINE"]
        BUILD["🔨 Vite Build<br/>React + Tailwind + SingleFile"]
        TEST["✅ Type Check<br/>TypeScript Validation"]
    end

    subgraph DEPLOY["🚀 DEPLOYMENT"]
        VERCEL["▲ Vercel<br/>Edge Network<br/>Security Headers"]
        NETLIFY["◆ Netlify<br/>CDN<br/>Security Headers"]
    end

    subgraph SECURITY["🔒 SECURITY LAYER"]
        CSP["Content Security Policy"]
        HSTS["HSTS Preload"]
        XFRAME["X-Frame-Options: DENY"]
    end

    CODE --> GIT --> BUILD
    BUILD --> TEST
    TEST --> VERCEL
    TEST --> NETLIFY
    VERCEL --> SECURITY
    NETLIFY --> SECURITY

    style DEV fill:#0D1B2A,stroke:#1467B3,stroke-width:2px,color:#F1F1F1
    style CI fill:#1B2838,stroke:#FF6900,stroke-width:2px,color:#F1F1F1
    style DEPLOY fill:#063E70,stroke:#1467B3,stroke-width:2px,color:#F1F1F1
    style SECURITY fill:#1B2838,stroke:#FF0000,stroke-width:2px,color:#F1F1F1
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Sudarsan003-max/QwayHealthCare)

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Sudarsan003-max/QwayHealthCare)

---

## 🔒 Security & Compliance

QWay Healthcare maintains **HIPAA-compliant** web infrastructure with the following security headers:

| Header | Value | Purpose |
|:---|:---|:---|
| `X-Frame-Options` | `DENY` | Prevents clickjacking attacks |
| `X-Content-Type-Options` | `nosniff` | Blocks MIME type sniffing |
| `X-XSS-Protection` | `1; mode=block` | Cross-site scripting guard |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Controls referrer information |
| `Strict-Transport-Security` | `max-age=63072000; preload` | Forces HTTPS for 2 years |
| `Content-Security-Policy` | Custom CSP rules | Controls resource loading |
| `Permissions-Policy` | Camera, mic, geo disabled | Restricts browser APIs |

---

## 📫 Contact

| Region | Location |
|:---|:---|
| 🇺🇸 **US Headquarters** | Cranbury, New Jersey |
| 🇮🇳 **Operations Office** | Chennai, India |

**Online**

- 🌐 **Website:** [qwayhealthcare.com](https://qwayhealthcare.com)
- 💻 **GitHub:** [Sudarsan003-max](https://github.com/Sudarsan003-max)

**Get in Touch**

Request a free billing & coding audit, custom ROI report, or HIPAA-compliant SLA consultation through the website contact form.

---

## 📄 License

This project is private and proprietary. © 2025 QWay Healthcare. All rights reserved.

<div align="center">

<br />

<img src="https://img.shields.io/badge/HIPAA-Compliant-008000?style=for-the-badge" />
<img src="https://img.shields.io/badge/SOC_2-Type_II-1467B3?style=for-the-badge" />
<img src="https://img.shields.io/badge/99.2%25-Clean_Claim_Rate-FF6900?style=for-the-badge" />

<br />
<br />

**Built with ❤️ for Healthcare**

</div>
