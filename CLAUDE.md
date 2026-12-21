# Rahul Jain Portfolio — Project Context (v6 — Locked Dec 2026)

This file gives any LLM/agent immediate, accurate context for working on Rahul Jain's live portfolio and creative resume. Read this first.

## What this is

Personal portfolio website and creative resume dossier for **Rahul Jain** — Video Editor, Graphics & Motion Designer based in Jabalpur, Madhya Pradesh, India.

- **Live Portfolio:** `https://rahul-portfolio-2026.vercel.app/`
- **Live Resume:** `https://rahul-portfolio-2026.vercel.app/resume.html`
- **GitHub Repo:** `https://github.com/borntoflyrjbc/rahul-portfolio-2026.git` (`main` branch auto-deploys to Vercel)
- **Owner Contact:** `borntoflyrj@gmail.com` · `+91 99936 81478`

## Tech stack

- **Framework:** React 19 + Vite 6 + TypeScript
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"` + `@theme` syntax in `src/index.css`)
- **Animation & 3D:** Framer Motion (`motion/react`), custom WebGL2 GLSL 300 ES shaders (`HeroAtmosphereShader`, `VisualsCinemaSimulator`), HTML5 60fps Canvas (`AudioMasteringSimulator`, `AvatarPresenterSimulator`), and pointer-tracked CSS 3D transforms (`TiltCard3D`)
- **Icons:** `lucide-react` + bespoke inline brand/craft SVGs
- **Fonts:** `Clash Display` + `Satoshi` (Fontshare CDN) + `JetBrains Mono` (Google Fonts)

## File structure

```text
src/
  App.tsx                        ← Single-file portfolio architecture (~5,942 lines)
  index.css                      ← Tailwind v4 @theme, keyframes, modal-open cursor rules
  main.tsx                       ← Vite React root mount
public/
  resume.html                    ← 25-card Motion-Studio Bento Resume (Dark/Light + exact 2-page A4 PDF)
  Rahul_Jain_Resume.pdf          ← Static 2-page A4 PDF mirror of resume.html
  Rahul_Jain_Portfolio_Resume.pdf← Static 2-page A4 PDF mirror of resume.html
  logos/                         ← Local brand assets
index.html                       ← Preconnects + <link rel="prefetch" href="/resume.html" />
```

**Single-file rule:** Keep all React portfolio components inside `src/App.tsx`. Do NOT split into multiple files and do NOT add external UI component libraries (`shadcn`, `MUI`, etc.).

## Hard Governance Bans (`0` Matches Permitted Across `src/`, `public/`, `index.html`, `dist/`)

1. **Forbidden terms:** `XML` (except `<link type="image/svg+xml">`), `vibe coding`, `Python/TypeScript scripting`, `Figma`, `Sketch`, `DaVinci Resolve`, `Veo` (always write **`Google Omni Flash`**, or `Omni Flash` in compact single-line resume pills).
2. **No AI version numbers:** Always write `Seedance`, `Kling`, `Google Omni Flash`, `Runway`, `ElevenLabs`, `Midjourney`, `Suno`, `Hedra` (strip `2.5`, `Gen-3`, `v6/v7`, etc.).
3. **No hard project count caps (`139+ Works`):** Never show `139+` or numeric project counts in Hero badges, filter tabs, or `Load More Work` / `View Full Archive` buttons.
4. **Exact 4 Work Experience entities:**
   - `Degree 360, Delhi · Project: West Central Railway (WCR)` (`May 2026 – Present`) — `Video Editor & Motion Graphics Artist` (NEVER show `Degree 360` in Hero; NEVER write `Degree 360 | Remote`).
   - `Business Culture, Jabalpur` (`2023 – Present`) — `Video Editor, Graphics & Motion Designer`.
   - `CIN News Network, Jabalpur` (`Nov 2020 – Aug 2023`) — `Social Media Manager` (strictly `CIN`, never `CI`).
   - `Cubedots India, Indore` (`Jan 2019 – Jun 2020`) — `UI/UX & Graphic Designer`.
5. **Header Navigation (Strictly 5 1-to-1 Links + `Resume` CTA):**
   - `About` (`#about`), `Expertise` (`#services`), `Showreel` (`#showreel`), `My Work` (`#creative-works`), `Contact` (`#contact`) + top-right `Resume` (`/resume.html`). Never add `AI Studio` or duplicate `Showcase` links in the header.

## Sections & Architecture Map (`src/App.tsx`)

| Lines (approx.) | Component | Key Architecture Rules |
|---|---|---|
| `L24–L195` | `VERIFIED_VERTICAL_IDS` & `allWorks` | `140` total works (`81` YouTube videos: `57` verified `9:16` Shorts + `24` `16:9` films; `59` Cloudinary graphics). Top 3 pinned videos: `vVpMa_8Bibg` (`9:16`), `XGcGeLDLZmQ` (`9:16`), `6vH31i2EtS8` (`16:9`). |
| `L207–L540` | `HeroAtmosphereShader` & `TiltCard3D` | WebGL2 studio light-field shader (auto-pauses offscreen) + 3D spring-tilted card wrapper. |
| `L541–L745` | `Header` | Fixed scroll-aware glass header, 5 nav links + `/resume.html` CTA + mobile drawer. |
| `L749–L1399` | `Hero` | **Strictly video-free!** Interactive 3D Spatial Post-Production & Motion Suite (`Editorial Cut`, `Motion Graph`, `Color & Sound`), draggable playhead, live Bezier curve & Lumetri/LUFS meters, `6+ Yrs Experience · Broadcast & Brand Ready` badge. |
| `L1401–L1570` | `About` | Ambient YouTube background (`X0a5TWVw5Ns` mobile vertical / `HLwZQqF1xYE` desktop wide) + staggered `whileInView` 4 canonical career cards with live emerald status beacons. |
| `L1601–L1715` | `ToolsMarquee` | Seamless `mr-X` marquee of core creative software & IDEs (Premiere, AE, Ps, Ai, Audition, OBS, VS Code, Cursor IDE). |
| `L1843–L3734` | `AiToolsSection` (`#ai-studio`) | **2-col zero-overflow mobile bento tab dock** (`grid-cols-2 md:flex`) + **5 bespoke interactive instruments**: `01` Multi-Shot 3D AI Filmmaking Generator (`VisualsCinemaSimulator` WebGL2: Express Train / Product CGI / Sci-Fi World × 3 shots), `02` `AudioMasteringSimulator`, `03` `AvatarPresenterSimulator`, `04` `AutomationsTimelineSimulator`, `05` `AgenticPipelineSimulator`. |
| `L3736–L3914` | `ClientsSection` & `ServicesSection` | Dual-row client logo marquee (`mr-X`) + 8 expertise cards (`#services`). |
| `L3935–L4442` | `PersistentVideoModal` | **3-slot persistent pre-warmed YouTube overlay player (`VIDEO_POOL_SIZE = 3`)**: auto-preloads top 3 videos (`160ms` stagger, paused at Frame 2 `>0.08s`) + hover/touch/`Next`/mobile-viewport pre-warm (`<180ms` instant play). `pointer-events-none` on `<iframe>` (zero middle icons/distortion), top `Close` + `Prev/Next`, bottom `Play/Pause` + timeline scrub + timecode + `Mute` + `Replay`, zero-crop `9:16` / `16:9` box + runtime oEmbed fallback. |
| `L4444–L4565` | `ImageModal` | High-visibility uncropped graphics lightbox with top `Close` + `Prev/Next` + click-to-zoom (`1×` ↔ `1.55×`). |
| `L4567–L4880` | `VideoCard` & `CreativeWorks` | **Row-first balanced masonry (`masonryCols`)** so items `0, 1, 2` sit left-to-right across Desktop Row 1; native `1080×1920` `oar2.jpg` portrait thumbnails for `9:16` Shorts (`hqdefault.jpg` fallback); `#play-video-<id>` buttons; spring `layoutId` filter pills without numeric counts. |
| `L4914–L5399` | `Showreel3DRing` & `ShowcaseTriad` | Interactive 3D cylindrical video carousel (`#showreel`) + 3-row kinetic strip showcase opening into `PersistentVideoModal` / `ImageModal`. |
| `L5401–L5640` | `Contact`, `Footer`, `ScrollToTop`, `CustomCursor`, `ScrollProgress` | Contact cards, footer, custom desktop cursor ring (auto-hidden when `body.modal-open` is active). |

## Creative Bento Resume (`public/resume.html`)

- **Instant Load (`~320ms` cold / `<50ms` cached):** Prefetched from `index.html`, non-blocking print-swap font stylesheets, and `5 KB` preloaded face-cropped Cloudinary portrait (`w_220,h_220,c_fill,g_face,q_auto,f_auto`).
- **25-Card Motion-Studio Bento Layout:** Segmented obsidian-glass cards, custom inline SVG icons on all 6 Core Skills (zero `%` numbers, zero emojis), color-dot 4-tier `Tools & AI Stack` (`VS Code (Agentic AI & Automations)`), interactive cursor-tracked radial rim-light spotlight (`--mx`, `--my`), top timeline scan-beam, staggered scroll-reveal, and `Dark Studio` ↔ `Paper Light` toggle.
- **Exact 2-Page A4 PDF Lock:** `Save PDF` (`window.print()`) outputs **exact 2 A4 pages** (`overflowPx: 0` on both sheets, zero `-webkit-background-clip: text` print artifacts). When updating `public/resume.html`, also regenerate `public/Rahul_Jain_Resume.pdf` and `public/Rahul_Jain_Portfolio_Resume.pdf` via Playwright `page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })`.

## User communication & deployment workflow

- Communicate with Rahul in **casual, direct layman Hinglish** (Roman script). `"kar do"` = execute end-to-end without asking permission.
- Always test desktop (`1440×900`) and mobile (`390×844` & `320×568`) for `0px` horizontal overflow, `0` console/build errors, and `0` forbidden terms before running `git push origin main`.
