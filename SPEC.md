# SPEC — Personal Portfolio

## Purpose & Audience
- Purpose: professional job portfolio + "inquire" action + CV download.
- Visitors: HR recruiter + tech lead.
- Primary action: contact form sends email (sender email + message) to inbox via Formspree.

## Tech Stack & Hosting
- React + Vite + Tailwind CSS (v4).
- CMS: Decap CMS (file-based), editing JSON under `src/content/` via `/admin`.
- Hosting: Vercel/Netlify free tier; custom domain later.
- Form backend: Formspree free tier.
- CV hosted in repo as `public/Curriculum Vitae.pdf`; no Google Drive.

## Content & Projects
- Hero tagline: `Data Science Student building Data Pipelines & Automation` (no pipe separator).
- About: drafted from CV/LinkedIn data, approved by owner.
- Featured projects (repo-based, order matters):
  1. `analytics-layer-investor-reporting`
  2. `telegram-event-registration-n8n`
  3. `hospital-no-show-data-wrangling`
  4. Student Government competition-listings scraper (GitHub project; repo link optional/private).
- Projects are added/removed only when the owner finishes a new one (owner pushes).
- Empty state when 0 projects: message + CTA to add the first project.

## Form Behavior
- Fields: email + message only (no phone number).
- Error state text: `Gagal kirim, coba lagi`.
- Success: confirmation shown; submission delivered to inbox.

## Identity & Contact
- Display name: Leroy Christopher Gerson.
- Photo: professional photo (owner-supplied).
- Phone number: hidden, never displayed.
- Location: South Jakarta, Indonesia (DKI Jakarta).
- Languages: Indonesian (native), English (professional).
- Public email: leroy.christopher.g@gmail.com.
- LinkedIn: https://www.linkedin.com/in/leroy-gerson/
- GitHub: https://github.com/LeroyChris

## Out of Scope
- Authentication/authorization for visitors.
- Payments, testimonials, blog, analytics dashboard.
- Custom backend server; static build only.