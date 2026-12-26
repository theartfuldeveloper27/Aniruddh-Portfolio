# Aniruddh Saxena — Cinematic 3D Developer Portfolio

A premium, dark, cinematic portfolio for **Aniruddh Saxena** (New Delhi) —
Software & Web Developer · Python Automation Engineer · Cybersecurity & AI Enthusiast.

> “I don’t just write code. I build digital experiences.”

## What’s inside

- **Cinematic 3D hero** — an original animated humanoid avatar built from
  Three.js primitives (metallic armour, crimson visor and core, orbital rings,
  floating shards, particles and embers), with mouse-responsive head/camera
  movement, an intro dolly, scroll parallax and an SVG fallback if WebGL is
  unavailable. No photograph is used.
- **Sections** — Hero, About (identity card + resume-based facts), Project
  Universe (6 projects with original illustrative artwork and case-study
  dialogs that separate verified facts from described features),
  interactive Technology Constellation (13 skills, no fake percentages),
  Experience & Learning Journey timeline, a full on-page Resume (no download
  button, no date of birth), Contact, and Footer.
- **Motion** — GSAP + ScrollTrigger reveals, split-letter hero typography,
  role rotator, magnetic buttons, custom cursor (desktop), pointer-glow
  project art. `prefers-reduced-motion` disables animation and renders a
  single static 3D frame.
- **Accessibility** — semantic HTML, skip link, keyboard-focus styles,
  aria-labelled controls, focus-managed mobile drawer and dialog, live-region
  form feedback, accessible contrast.
- **SEO / sharing** — title, meta description, Open Graph + Twitter cards
  (`assets/og.png`), favicon, JSON-LD Person schema.

## Project structure

```
index.html          All page content (semantic sections)
404.html            Custom not-found page
css/styles.css      Complete design system + responsive layouts
js/projects.js      Verified project data + original SVG artwork
js/main.js          Nav, projects/dialog, constellation, form, cursor, GSAP
js/hero3d.js        Three.js avatar scene + WebGL fallback
assets/favicon.svg  Favicon
assets/fonts/       Self-hosted fonts (Syne, Manrope, JetBrains Mono)
js/vendor/          Three.js + GSAP (vendored, no CDN dependency)
assets/og.png       1200×630 social preview image
netlify.toml        Netlify publish + cache/security headers
QA-REPORT.md        Accuracy audit + QA results (executed / failed-fixed /
                    not possible locally / requires live deployment)
```

Libraries (vendored locally in `js/vendor/`, no build step, no CDN dependency):
Three.js r128 (MIT), GSAP 3.12.5 + ScrollTrigger (GreenSock standard license).
Fonts are self-hosted in `assets/fonts/` (Syne, Manrope, JetBrains Mono —
all SIL Open Font License), so the page itself makes zero third-party requests.
The only exception is the contact form, which posts to FormSubmit so the
message can be emailed to Muse Mail (see Contact form below).

## Run locally

No installation or build is required. From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

(Alternatives: `npx serve .` or the VS Code “Live Server” extension.
Opening `index.html` directly via `file://` also works, but a local server is
recommended so paths behave exactly as in production.)

## Deploy

Deploy the folder as-is on any static host (Netlify, Vercel, GitHub Pages):
no build command, publish/output directory `.`. The contact form no longer
depends on the host, so no form-detection setting is needed anywhere.

## Contact form

Submitting the form sends the visitor's name, email and message to
**aniruddhcoder@muse.ai** (Muse Mail) through FormSubmit's AJAX endpoint
(via a FormSubmit alias endpoint, so the plain address is not in page source), with the visitor's
address as Reply-To and a honeypot field for basic spam filtering. Muse
then notifies Aniruddh about the new portfolio message; it does not reply
to the visitor without being asked.

Notes:

- A static site cannot send email by itself, so FormSubmit acts as the
  form-to-email bridge. Submissions pass through that service, which
  retains them for 30 days per its documentation.
- The FormSubmit form for this inbox was activated on 2026-12-26 and the
  code uses FormSubmit's random-string alias instead of the plain address,
  so the Muse Mail address is not exposed in page source.
- The form validates name/email/message in the browser and only shows
  success after the endpoint accepts the submission. On failure it offers
  the direct email address instead of faking success.
- No environment variables or API keys are required.

## Content accuracy notes

- Copy was audited against Aniruddh’s resume and brief: no invented
  employers, clients, certifications, statistics or proficiency ratings.
  FinSab’s features are presented as described on its project website;
  the Android app was not installed or independently verified, and its
  AI insights are listed there as coming soon.
- Live-link status was checked in December 2026: VELTRONCEL, FinSab,
  NOX Developers and ATSBV were reachable.
- Fable 5.2 — Free Community Edition is a free open-source local AI
  chat (runs via Ollama, model downloaded separately), published on
  GitHub. It is an unofficial community project, not affiliated with
  Anthropic. Counters: 6 featured projects, 4 project sites live
  online (Fable is a GitHub download, not a live site).
- The Artful Developers is Aniruddh's own development studio (he is its
  founder); it is highlighted in the hero and a dedicated Studio section,
  and the featured projects are presented as built under it. No clients,
  revenue, team size or founding year are claimed.
- Project artwork is original illustration, labelled as such — never
  presented as screenshots.
- The resume is a downloadable one-page PDF
  (`assets/Aniruddh-Saxena-Resume.pdf`); the page shows short copy plus a
  download button instead of the full text. No date of birth anywhere.
- "The Goal" section frames the full-stack/Meta ambition honestly:
  frontend + Python automation are current skills; backend/APIs and
  databases are labelled "learning next", not claimed expertise.

## Editing content

- Projects: edit the `PROJECTS` array in `js/projects.js`.
- Skills: edit the `SKILLS` array in `js/main.js`.
- Text sections: edit `index.html` directly.
- Colours/fonts: CSS custom properties at the top of `css/styles.css`.
