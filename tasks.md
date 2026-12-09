# Portfolio overhaul — roadmap

Baseline (current design): https://claude.ai/artifact/16yQS2nKXSn2TxtCpRgd1C
Order: M1 → M3 → M2 → M4

## M1 — Update information
Goal: everything on the page is current and accurate.
- [x] Collect career updates since Mar 2025 (roles, dates, achievements, tech used)
- [x] Add new job(s) to `src/data/history.json` + logos in `assets/history/`
  - Yester Ltd (Jun–Dec 2026) shown with a text badge (no logo)
  - New skills added without icons (initials tiles): TypeScript, Vue, Quarkus, MariaDB, AWS, Claude Code
- [x] Rewrite existing job bullets to show impact (what, scale, result) — wording polished, no new facts
- [x] Update the hero intro in `Hero.tsx` (years of experience, current focus, "open to work")
- [ ] Review `projects.json`: update Spell Tapper status, replace "Test assignment" descriptions, decide on unused projects (Dad Joke app, Game Jam tower defense, Tarfs page)
  - [x] Removed Ticketing-system; Conferencial now "Small technical assignment I did."
  - [ ] Spell Tapper status (still "WIP"?)
  - [ ] Unused projects: show or delete their images (Dad Joke app, Game Jam tower defense, Tarfs page)
- [x] Verify contact links (email, LinkedIn, GitHub)

## M3 — Skill categories + AI / agentic skills
Goal: skills read as a structured profile, not a loose list of icons.
- [x] Restructure `skillset.json` into categories: Frontend, Backend, Data & Messaging (Postgres, Kafka…), DevOps & Cloud (Docker, Kubernetes…), Game Dev (Godot, C#, C++), AI & Agentic
- [x] AI & Agentic entries: e.g. LLM APIs (Claude), agentic pipelines / multi-agent workflows, MCP servers & tool use, Claude Code / AI-assisted dev, prompt & context engineering (confirm exact list)
- [x] Support skills without an icon (text chip / generated glyph), since AI skills have no standard logos
  - Icon-less tiles superseded by text chips
- [x] Update `Experience.tsx` to render the categories (grouped panels or tabs)
  - Skills now live in a separate Skills section with 7 categories
- [ ] Optional: a project showcasing an agentic pipeline

## M2 — Cyberpunk redesign
Goal: the overall neon-noir feel and palette, with no names, logos, fonts or UI copied from the game.
- [x] Iterate on the design in the artifact first; approve the look before touching the repo
- [x] Palette in `src/vars.css`: near-black/deep purple base, neon magenta + cyan, one sharp yellow accent
  - No yellow accent: the final palette is magenta / cyan / violet
- [x] Type: a techy display font for headings + a clean body font
- [x] Section styling: angled/clipped panel corners, neon-glow borders, scanline/grid overlays
- [x] Minor animations: glitch-in on the hero title, glow pulse on hover, scroll-reveal on sections; all off under `prefers-reduced-motion`
- [x] Redesign project cards + Projects section
  - Grouped into Apps and Games
- [x] Animated circuitry / grid background, kept light and cheap
  - Drifting grid
- [x] Rework Navbar, Hero, Experience, Projects and Contact `.module.scss` files to match
- [ ] Mobile pass at 360 / 600 / 830 px
  - Needs a visual check in a browser

### AI tooling section (redesign artifact: https://claude.ai/artifact/BR8jpnYCuspwut8i8L9pmG)
Lanes, smallest to largest: Skills → Agents → MCP servers → Agentic pipelines.
- [x] Ship with only the lanes that have entries: Skills (spec, Daily focus system) and Agents (cpp-gui-builder, cpp-gui-reviewer, web-designer)
- [x] **Hide MCP servers and Agentic pipelines for now.** Show them once each has a few entries. They should look roughly like the current design: line drawing header, one-line description, count badge, cards (reference: artifact version `1796651726-ccb2`)
- [ ] **Future: make every entry clickable** to open its details: the code for skills and MCP servers, the agent's logic/instructions for agents, and a pipeline schema/diagram for agentic pipelines
- [x] Add GitHub links to skill and agent cards once they're published
  - Cards are now built from github.com/PlatypusIV/AI-tooling by `scripts/sync-tooling.mjs` (frontmatter `portfolio:` block); builder/reviewer pairs and the daily/weekly/monthly skills share one card

## M4 — Overall improvements
### Recruiter features
- [ ] Hero CTA buttons: "Contact me" + "Download CV" (CV PDF in `public/`)
- [x] Clear "open to work" status + role/location line
  - Status pill + role line in the hero
- [ ] Re-enable or replace the About section with a short summary
### SEO & sharing
- [ ] Meta description, Open Graph/Twitter tags + share image, proper `<title>` ("Herbert-Ken Ümera — Fullstack Engineer")
- [ ] Favicon matching the new design
### Performance & accessibility
- [x] Convert big PNGs (hero 1.7 MB, Tabletop 2.7 MB, hero bg 1 MB…) to WebP and resize them; lazy-load images below the fold
  - Used images went from about 6 MB to 296 KB
- [ ] Loading animation for assets, or drop it once the images are light
- [x] Meaningful alt text, a keyboard-accessible menu button (`<button>`, not `<img onClick>`), focus styles, colour contrast
### Code cleanup
- [x] Remove dead code and unused assets (commented About/links, unused images)
  - Dad Joke, Game Jam and Tarfs screenshots moved to `archive/projects/`
- [x] Fix the global `section { flex-direction: column-reverse }` leak in `Hero.module.scss`
- [x] Fix the `${isMenuOpen && style.menuOpen}` "false" class in `Navbar.tsx`
- [ ] Upgrade dependencies (React 19, Vite latest), set `engines`/`.nvmrc` to Node 22+
- [ ] GitHub Actions workflow to build + deploy to GitHub Pages
