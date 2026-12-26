# QA Report — Aniruddh Saxena Portfolio (Final Phase)

Date: 26 December 2026
Scope: content-accuracy audit + technical QA of the existing site.
Visual identity, 3D avatar, animations and architecture were preserved.

## Content accuracy audit (what was changed)

Source of truth: supplied resume + project brief + live project websites
checked on 26 Dec 2026.

- **Resume section rewritten.** Removed “Results-driven self-taught Software
  Engineer”, “strong technical command over full-stack web architecture”,
  “proven track record”, “cloud infrastructure”, “innovation-led technology
  teams” and similar. Replaced with a factual profile: self-taught developer,
  Class XI (Humanities, CBSE) ongoing, Class X completed 2026, Craw Centre
  Cyber Security & AI **training** (explicitly “not a completed
  certification”, not employment).
- **InAmigos** is consistently described as a voluntary/unpaid internship of
  about 1.5 weeks. Its public link returned **404** when checked, so it is
  marked unavailable and not linked.
- **FinSab verified as far as possible.** The live site
  (finsab.netlify.app, HTTP 200) is a project/download site for an Android
  APK, version 1.0, installed outside app stores. It *describes* expense
  tracking, budgets, multiple wallets, offline use with sync, CSV export,
  charts and light/dark themes, and lists **AI insights as “coming soon”**.
  The Android app was **not** installed or independently tested, so the
  portfolio now presents these as “described on the project site” features
  with an explicit accuracy note in the case study — not as verified
  production functionality.
- **Other projects:** VELTRONCEL, NOX Developers and ATSBV live sites were
  reachable (HTTP 200) and their visible sections are described as “as shown
  on the live site”. Removed unverified claims (“continuous deployment”,
  “zero-lag”, “low-latency”, business outcomes). No clients, users or revenue
  are claimed anywhere. Personal vs voluntary-internship work is labelled.
- **Languages:** neutral “English, Hindi, Japanese” — no fluency/native
  claims. Typing speed is labelled “per resume”.
- **Skills:** descriptions softened to learning/practice where appropriate
  (Azure, Burp Suite labs, Linux, SQL). No percentages, rankings or
  certifications.
- **Privacy/security:** no date of birth anywhere; no API keys, credentials,
  tracking or analytics; zero third-party requests (libraries and fonts are
  local); all `target="_blank"` links use `rel="noopener noreferrer"`.
- **SEO:** title, meta description, Open Graph + Twitter cards, favicon and
  JSON-LD reviewed. `assets/og.png` verified at 1200×630. No canonical URL
  was added because no custom domain has been confirmed — add one after
  deployment if a domain is chosen.

## A. Tests actually executed and passed

Automated headless-Chromium suite (Playwright) against the site served
locally. Final run: **78/78 checks passed**, including:

- Viewports **1440, 1280, 1024, 390, 375 and 320 px**: no horizontal
  overflow, hero name not clipped, project cards inside the viewport, 3D
  canvas present, self-hosted fonts loaded, zero console errors, zero
  failed local requests.
- Navigation to all six sections; 6 project cards; 13 skill nodes; skill
  panel updates.
- Case-study dialog: opens via keyboard, focus moves to the close button,
  Escape closes it; FinSab accuracy note and “AI coming soon” present.
- Keyboard Tab reaches focusable elements with a visible focus outline.
- Mobile drawer (375 px): opens, `aria-expanded` correct, Escape closes,
  navigation closes it.
- Content checks: no DOB, no exaggerated phrases, neutral languages,
  voluntary-internship wording, training-not-certification wording, no
  resume download, `rel="noopener noreferrer"` on all external links.
- Contact form against a local test endpoint: empty/invalid submissions are
  blocked with field errors; an HTTP 500 endpoint response shows the honest
  error state (no fake success); success text appears only after an HTTP
  200 response and says the *form service accepted* the message (it does not
  claim inbox delivery).
- Reduced-motion emulation: content visible, loader hidden, no errors.
- WebGL blocked (canvas context forced to null): SVG fallback avatar shows.
- Live-link checks (curl, 26 Dec 2026): VELTRONCEL, FinSab, NOX, ATSBV and
  GitHub returned 200; InAmigos returned 404.

Screenshots were captured and visually inspected at desktop, mobile, 320 px,
dialog, menu, reduced-motion and fallback states during this and the
previous phase.

## B. Tests executed and failed, with fixes applied

1. **320 px horizontal overflow (39 px).** Cause: hero title minimum size
   plus grid children refusing to shrink below min-content (identity card,
   constellation). Fix: smaller hero clamp minimum, `min-width:0` on grid
   children, `overflow-x:clip` on `html`, and compact stacking under
   400 px. Re-tested: overflow 0 at 320 px.
2. **Mobile drawer broken (previous phase).** Cause: leftover GSAP transform
   on the header made the fixed drawer position relative to the header.
   Fix: `clearProps` after the nav intro animation. Re-tested: drawer,
   Escape and navigation all pass.
3. **Hero name wrapping/clipping (previous phase).** Cause: Syne’s wide
   letterforms at the original clamp size. Fix: retuned clamp + `nowrap`.
   Re-tested at all six viewports: not clipped.
4. **CDN unreachable in test environment (previous phase).** The SVG
   fallback correctly appeared, but Three.js/GSAP/fonts are now vendored
   locally so the site has no CDN dependency at all.
5. One intermediate run showed a console error that was the test’s own
   intentional form-endpoint HTTP 500; the check now excludes that
   test-induced response, and the error-state behaviour itself passed.

## C. Tests not possible in the local environment

- **FinSab Android app functionality** — not installed/tested; features are
  therefore labelled as described on its website.
- **Real Netlify Forms submission** — no deployed Netlify site was available
  in this environment (see D).
- **Real-device performance** (physical phones/laptops, GPU frame rates) —
  headless Chromium with software WebGL was used. Mitigations in place:
  capped device-pixel-ratio (1.25 mobile / 1.75 desktop), reduced particle
  counts on mobile, animation pauses when the hero is off-screen or the tab
  is hidden, single static frame under reduced motion.
- **Screen-reader pass** — semantic HTML, labels, focus management and live
  regions are implemented and keyboard-tested, but no NVDA/VoiceOver session
  was run.
- **Social-preview rendering** on WhatsApp/X/LinkedIn — metadata and the
  1200×630 image are in place; platform caches can only be checked after
  deployment.

## D. Tests requiring live deployment

1. Deploy to Netlify, enable **Forms → form detection**, redeploy once.
2. Submit a real test message from the live site; confirm it appears under
   **Forms → contact** and that the email notification arrives. Until this
   is done, form delivery is **deployment-dependent and unverified** — an
   HTTP 200 from the endpoint means the form service accepted the
   submission, not that it reached the inbox.
3. Open every project link from the live portfolio (desktop + phone),
   including re-checking the InAmigos link; update `js/projects.js` if it
   returns.
4. Check the social preview with a sharing debugger once a public URL
   exists; add a canonical URL only if a custom domain is confirmed.

## E. Addendum — contact form moved to Muse Mail (2026-12-26)

At Aniruddh's request the Netlify Forms setup was removed. The form now
posts through FormSubmit's AJAX alias endpoint to Muse Mail
(aniruddhcoder@muse.ai), with the visitor's email as Reply-To and a
honeypot field; Muse notifies Aniruddh about new submissions and does not
reply without being asked. This supersedes the Netlify Forms items in
sections C and D above: no host form-detection setting is needed on any
static host.

Verified 2026-12-26: FormSubmit activation email received in Muse Mail
and confirmed; two labelled test submissions were then delivered to the
Muse Mail inbox with name, email and message intact. A final test from
the deployed public URL is still recommended after deployment, since the
tests above used a localhost origin.

## F. Addendum — animation upgrade, menu fix, resume PDF, The Goal (2026-12-26)

Ani's live feedback from aniruddhcoder.vercel.app: animations not felt on
phone, mobile menu overlay overlapping content, resume should not be
dumped on the page (download button instead — reverses the earlier rule),
and the site should reflect his goal of joining Meta as a full-stack
developer, honestly framed as aspiration.

Changes: motion throughout (split-letter hero with glow wave, readable
role rotator, marquee, animated grid/glow background, scroll progress
bar, six varied IO reveal effects, counters, card tilt/shine, chip and
skill-node cascades, timeline/roadmap line drawing, button shine,
form focus sweeps, 3D avatar scroll/tap reactions); mobile menu is now
a solid full-screen overlay with staggered links; resume section is
short copy + "You can download my resume from here" button linking to a
new styled one-page PDF (`assets/Aniruddh-Saxena-Resume.pdf`, no DOB);
new "The Goal" roadmap section (Now / Learning next / The dream).
Contact form endpoint unchanged.

Verified in headless Chromium at 390px (iPhone UA) and 1440px: no
horizontal overflow, all 40 reveal elements trigger and end visible,
counters reach 6/4/54/3, menu is solid rgb(5,5,5) full-screen and
closes on link tap, zero console errors; with JS disabled and with
prefers-reduced-motion, no content stays invisible. Screenshots in
`../test/upgrade/`.

## G. Addendum — The Artful Developers, InAmigos removed, smoothness (2026-12-26)

Ani's feedback: his company The Artful Developers was missing and must be
the main highlighted thing; remove InAmigos completely; remove the
footer "Built with..." credit; animations even smoother.

Changes: hero founder badge ("Founder — The Artful Developers", links to
the new section, also first role in the rotator and lead marquee item);
new "01 — The Studio" section right after the hero with animated AD logo
mark (counter-rotating rings, floating mark), big gradient typography,
honest copy and three service cards (Web Experiences / Python Automation
/ Cybersecurity & AI — no invented clients, revenue, team or dates);
Studio added to nav, footer, About identity card, Journey timeline
("Founder — The Artful Developers", no invented dates), meta/OG/JSON-LD
and the regenerated one-page resume PDF. InAmigos removed everywhere:
project card + artwork, timeline entry, resume copy and PDF; stats now
5 featured projects / 4 live. Footer credit line removed; copyright now
"© Aniruddh Saxena · The Artful Developers. All rights reserved."
Smoothness pass: transform/opacity-only motion, longer expo/soft
cubic-bezier easings, rAF-throttled scroll (progress + nav combined)
and pointer handlers (art glow, magnetic buttons, card tilt), gentler
tilt/magnetic angles, GSAP scrub smoothing, slower marquee, ambient
hero/studio glow drift; reduced-motion and no-JS paths preserved.
Contact form endpoint unchanged.

Verified in headless Chromium at 390px (iPhone UA) and 1440px: no
horizontal overflow, all 49 reveal elements trigger and end visible,
counters reach 5/4/54/3, 5 project cards, no "InAmigos" text on page,
footer has no built-with credit, menu solid full-screen with 8 links
(last link captured at opacity 0.999 mid-fade — timing artifact),
zero console errors; JS-disabled and reduced-motion leave nothing
invisible. Resume PDF re-verified: 1 page A4, no InAmigos, no DOB.
Screenshots in `../test/artful/`.
