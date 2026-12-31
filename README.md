# Digvijay Vaghela — Dual-Identity Portfolio (`Portfolio-Dv`)

Production URL: [digvijayvaghela.vercel.app](https://digvijayvaghela.vercel.app)

Dual-identity portfolio for **Digvijay Vaghela** uniting creative visual design (`/designer`) and full-stack software engineering (`/developer`), built with React 18, TypeScript, React Router v6, and Vite 6, paired with a Resend-powered Vercel serverless contact endpoint (`/api/contact`).

## Routes & Structure

- **`/`** — Interactive split-portrait Designer / Developer hero (desktop cursor glide & mobile touch drag/swipe) with compact featured showcases
- **`/designer`** — Studio97-inspired visual gallery of brand marks, posters, social creatives, and UI/UX concepts with category filtering and keyboard-accessible lightbox
- **`/developer`** — Alternating editorial showcases for live production projects (**VATSUMI**, **VK Bat House**, **The Social's**, **Flora Clean & Care**, **Studio97**, **Turtlelime**, and **Personal Portfolio**) with category filters (`Web Applications`, `E-commerce`, `Social Platforms`, `Business Websites`, `Portfolio Websites`)
- **`/developer/:slug`** — Direct case-study routes for each engineering project
- **`/portfolio`** — Personal profile, `40% Designer / 60% Coder` SVG chart, education (MCA / BCA), technical & design skill groups, and ATS-friendly resume download (`Digvijay_Vaghela_Full_Stack_Developer_Resume.pdf`)
- **`/contact`** — Direct contact details, icon-only social/contact links, and validated contact form (`POST /api/contact`)
- **`/blog`** — Preserved design blog routes (currently on hold, marked `noindex`)

## Local Development

```bash
npm ci
npm run typecheck
npm run dev
```

To enable real email delivery via Resend locally, copy `.env.example` to `.env.local` and set:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=digvijayvaghelaa04@gmail.com
```

### Production Build

```bash
npm run typecheck && npm run build
```

Outputs static assets into `dist/` (ignored in Git and built by Vercel on deployment).
