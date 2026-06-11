# Sanika Chandrakar Portfolio — PRD

## Source
- Cloned from https://github.com/sanikachandrakar/sanika_portfolio.git into `/app`.
- Stack: React (CRA) + FastAPI + MongoDB. Admin dashboard with JWT auth (already present).

## Original Problem Statement (Jan 2026 iteration)
1. Rename navigation "Case Studies" → "About Me", anchor link to new About section.
2. Remove existing "Case Studies" section/page (heading, subtext, cards).
3. Add a new "About Me" section in the same place using the site's design system.
4. Place an attached photograph beautifully (rounded corners, responsive).
5. Insert provided headline, bio paragraphs, and bulleted "What I bring to the table".
6. (Permitted, no-extra-cost) update SEO meta/title and footer year to 2026.

## What's Implemented (Jun 11, 2026)
- Header desktop + mobile nav: "Case Studies" link removed; new "About Me" anchor → `#about` (data-testid: `nav-about-me-desktop`, `nav-about-me-mobile`).
- Footer Quick Links: "Case Studies" replaced with "About Me" (`#about`).
- Removed `/case-studies` route from `App.js`; deleted `frontend/src/pages/CaseStudies.jsx`.
- New `AboutSection.jsx` rebuilt from scratch with eyebrow, large serif Cormorant Garamond headline, bio paragraphs (DM Sans), and bulleted "What I bring to the table" list.
- Photograph displayed at `/images/sanika-1.jpeg` (placeholder — user mentioned attaching a new photo but no asset was received in this session; swap by replacing `aboutMe.image` in `frontend/src/data/mock.js` or `/app/frontend/public/images/sanika-1.jpeg`).
- Photo styled with rounded-3xl, accent glow border, shadow, photo-zoom hover, responsive 5/12 column on lg+.
- Content sourced from new `aboutMe` object in `frontend/src/data/mock.js` (verbatim from prompt).
- SEO title + meta description updated in `frontend/public/index.html`.
- Footer year already uses `new Date().getFullYear()` → resolves to 2026 automatically.

## User Persona
Sanika Chandrakar — brand strategist & social media specialist showcasing her work to founders/businesses.

## Architecture
- Frontend (CRA, hot-reload) on :3000, proxied via REACT_APP_BACKEND_URL.
- Backend (FastAPI, prefix `/api`) on :8001, MongoDB local (`mongodb://localhost:27017`, db `sanika_portfolio`).
- Routes: `/`, `/admin` (admin dashboard). `/case-studies` removed.

## Backlog / Next Action Items
- P0: User to attach the desired new photograph (or share URL). Replace `/app/frontend/public/images/sanika-1.jpeg` or update `aboutMe.image` in `mock.js`.
- P1: Cleanup unused `caseStudies` array in `mock.js` if no longer referenced (currently still present, harmless).
- P2: Optional polish — favicon/OG image update for sharing.

## Testing
- Visual screenshot verified: nav renames, About Me section renders end-to-end with headline, photo, bio paragraphs, bulleted list. Lint clean.
- Backend `/api/` returns 200.
