# Digvijay Vaghela — Personal Portfolio

Production website: [digvijayvaghela.vercel.app](https://digvijayvaghela.vercel.app)

Personal developer portfolio built with React, TypeScript, Vite, Tailwind CSS v4, and Motion, paired with a Vercel serverless contact endpoint powered by Resend.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), Motion, Lucide React
- **Features**: Light/dark theme toggle, interactive Jarvis portfolio assistant, `Ctrl+K` / `/` keyboard command palette, expandable project case studies, resume preview & PDF download modal, desktop scroll progress, mobile bottom dock
- **Backend / Serverless**: Vercel Function (`/api/contact`) using Resend with schema, payload-size, and HTML escaping safeguards
- **Telemetry**: `@vercel/analytics` and `@vercel/speed-insights`

## Website Sections

1. **Hero** — Introduction, rotating role titles, and quick CTAs
2. **Projects** — 7 live websites (flagged case studies for **VATSUMI** & **The Social's**, plus **Studio97**, **VK Bat House**, **Flora Clean & Care**, **Turtlelime**, and **Personal Portfolio**)
3. **Skills** — Categorized capabilities (`Frontend`, `Backend`, `Database & Storage`, `Tools`)
4. **Experience & Education** — **HN Techno** (*Junior Software Developer*, 2025–2026), **MCA** (2026), **BCA** (2023)
5. **About** — Concise developer profile and engineering focus
6. **Services** — React Frontend, Business & Portfolio Websites, E-Commerce Websites, Full-Stack Web Applications
7. **Contact** & **Footer** — Contact form (`POST /api/contact`), email, WhatsApp, LinkedIn, GitHub, Instagram, and minimal `DIGVIJAY VAGHELA` brand footer

## Project Structure

```text
├── api/
│   ├── _lib/
│   │   ├── config/          # Environment variable accessors
│   │   ├── controllers/     # HTTP validation, payload size check, responses
│   │   ├── services/        # HTML escaping and Resend email delivery
│   │   └── validators/      # Contact payload, length & email validation
│   └── contact.ts           # POST /api/contact Vercel serverless handler
├── public/                  # Favicons, Apple touch icon, and OG image
├── src/
│   ├── assets/
│   │   ├── documents/       # Resume PDF
│   │   └── images/          # Optimized WebP profile & real project screenshots
│   ├── components/
│   │   ├── common/          # PremiumBackground, ScrollProgress
│   │   ├── layout/          # Navbar, Footer, MobileDock
│   │   └── modals/          # CommandPalette, PortfolioAssistant, ResumeModal
│   ├── context/             # ThemeContext (light/dark mode persistence)
│   ├── data/                # Centralized content (portfolioData.ts)
│   ├── sections/            # Hero, Projects, Skills, Experience, About, Services, Contact
│   ├── services/            # Frontend API client (contactService.ts)
│   ├── styles/              # index.css, tailwind.css, theme.css
│   ├── utils/               # Jarvis assistant response logic (assistantLogic.ts)
│   ├── App.tsx              # Application composition
│   └── main.tsx             # Vite React entrypoint
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

```bash
npm ci
npm run dev
```

`npm run dev` serves the frontend on `http://localhost:5173` and mounts the local `/api/contact` middleware backed by `api/contact.ts`. To deliver real emails locally via Resend (either under `npm run dev` or `vercel dev`), copy `.env.example` to `.env.local` and set:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=digvijayvaghelaa04@gmail.com
```

### Production Build

```bash
npm run build
```

Builds static output into `dist/`.
