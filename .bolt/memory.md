# Project memory

## Product intent & audience

- Personal portfolio site for Dr. Biruk Tesfaye Alemu — Ethiopian academic, researcher, entrepreneur, business leader, climate action advocate.
- Nine-section structure (Home, About, Academic Background, Research & Publications, International Experience, Business Portfolio, Projects & Achievements, Partnerships, Contact).
- Audience: international universities, researchers, development orgs, investors, business partners, government agencies — must feel internationally credible and premium.
- Goals: SEO for his full name (incl. structured data), easy future updates to publications/projects, fully responsive.
- Explicit client direction: content/text/images/links must never be rewritten or removed — only presentation and interaction layers may change.

## Brand personality & voice

- Authoritative yet warm; positions him as a bridge between academic research and practical business/development impact.
- Themes: innovation, sustainability, climate action, Africa-focused development.
- Messaging pillars: academic excellence, executive leadership, entrepreneurship, global engagement.

## Visual design & UX direction

- Palette: deep emerald + charcoal (climate/growth connotation, avoids generic corporate blue); premium treatment with glassmorphism, soft gradients, layered compositions, generous whitespace.
- Typography: Playfair Display headings, Inter body; strong text hierarchy with masked word-by-word reveals.
- Motion system built on Framer Motion + smooth momentum scrolling: cinematic hero entrance sequence (badge → masked name reveal → headline → badges → portrait unblur → floating stat cards), staggered card entrances, scroll-triggered fade-and-rise, parallax hero, self-drawing academic timeline, 3D-tilting world map, image zoom/reveal on hover.
- Interactions: custom cursor (desktop only), magnetic buttons, scroll-progress bar, floating back-to-top button, glass nav with sliding active pill, staggered mobile menu, card hover lift/glow.
- Motion respects `prefers-reduced-motion`; animations GPU-friendly for mobile.
- Hero: full-screen dark cinematic treatment with professional photo and animated role badges.
- Contact section includes a premium social icon row (WhatsApp, Telegram, Instagram, Facebook, YouTube, LinkedIn) with hover animations, touch feedback, tooltips, accessible labels.

## Decisions, constraints & rationale

- Framework: Vite + React; lucide-react icons only; `@/` path alias; no extra UI/icon packages unless requested.
- Framer Motion adopted (user-approved); split into its own chunk for bundle-size and caching.
- Supabase used for contact form persistence; frontend env vars configured.
- Six companies listed (Africa Climate Action PLC, Anchor Financial Technology, Biruk Mechanized Farm, Frontier Integrated Farm, Frontier Honey and Wax Processing, Biruk Poultry Farm) — card layout ready for real logos/links.
- Client supplied real assets; only targeted updates allowed ("don't touch other things"):
  - Real professional photo in hero and About imagery (replaces placeholder).
  - Africa Climate Actions PLC: official logo, website link `https://africaclimateactions.com`, business-card email `info@africaclimateactions.com`, phone `+251-98384-2627` (also shown in contact area).
- Social icons (user-requested): WhatsApp is wired to direct chat via `+251-98384-2627`; the other five icons are placeholders that route to the contact form until real account links arrive — deliberately no guessed usernames. Real handles will be supplied by client next.
- Custom cursor intentionally disabled on touch devices.

## Open questions & assumptions

- Real social media account URLs pending from client; placeholder icons must be swapped once provided.
- Placeholder assets still outstanding: company logos/links for the other five companies, publication details.
- Client hasn't yet reviewed animation pacing; some animations may need tuning after a live scroll-through.
- Contact form backend/env config to be confirmed in production deployment.
- Countries list on the map is provisional (12 markers) — may need client confirmation.
- Future publications/projects need an easy content-update path (possibly data-driven or CMS later) — not yet decided.
- Business-card details (email/phone) came from uploaded card scans — worth confirming these are the preferred public contact details.