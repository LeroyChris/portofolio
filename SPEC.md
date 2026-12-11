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
- Single page sections: Hero, About, Projects, Experience, Skills, Education & Achievements, Contact, Footer.
- Hero tagline: `Data Science Student building Data Pipelines & Automation` (no pipe separator).
- About: drafted from CV/LinkedIn data, approved by owner. Shows languages.
- Experience: split into Professional and Organization.
- Skills: grouped (Data Engineering · Programming & Analytics · Automation & Visualization).
- Education: Cakrawala University + GPA + honors. Achievements: scholarship + certifications.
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

## Design System
- Source: getdesign.md catalog — Spotify (free), saved in `DESIGN.md`.
- Dark-first: near-black canvas, surface/card shades, single Spotify Green (`#1ed760`) accent.
- Pill buttons, circular avatar, `rounded-lg` cards with hairline border, uppercase captions.
- Tokens defined in `src/index.css` under Tailwind v4 `@theme inline`; light/dark via `.dark` on `<html>`.
- Section coverage informed by reference site andifauzanh.my.id (projects, experience split, skills groups, education, achievements, contact CTA).

## Language & Theme
- EN/ID toggle in header switches all UI chrome (`src/i18n.js`) and bilingual content
  (`{ en, id }` objects in `src/content/`). Default language: ID.
- Light/dark toggle in header; preference + language persisted in `localStorage`,
  applied pre-paint via inline script in `index.html`. Default: dark.
- Header logo: lowercase initials monogram (`lg.`) with green period, from `profile.name`.

## Out of Scope
- Authentication/authorization for visitors.
- Payments, testimonials, blog, analytics dashboard.
- Custom backend server; static build only.