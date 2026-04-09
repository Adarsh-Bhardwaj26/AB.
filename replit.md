# Adarsh Bhardwaj — Portfolio

Cinematic, immersive dark-themed portfolio website for Adarsh Bhardwaj (Full Stack Developer & ML Enthusiast).

## Architecture

**Monorepo** managed by pnpm workspaces.

| Artifact | Path | Port | Purpose |
|---|---|---|---|
| `portfolio` | `artifacts/portfolio` | `$PORT` | Main portfolio site (React + Vite) |
| `api-server` | `artifacts/api-server` | 8080 | Express API server |
| `mockup-sandbox` | `artifacts/mockup-sandbox` | 8081 | Component preview server |

## Portfolio Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS v4** (utility styling)
- **Framer Motion** (animations)
- **Three.js** (WebGL particle embers, graceful fallback)
- **Lucide React** (icons)

## Key Features

### Lighting System (z-index layering)
```
z-0   StarField     — subtle twinkling star canvas
z-0   TorchLight    — hanging scroll-driven torch + cursor flashlight + Three.js particles
z-10  Content       — all 6 sections (always full opacity)
z-40  DarknessLayer — darkness overlay with CSS-mask cursor hole + moonlight glow
z-[60] LeverSwitch  — interactive toggle
z-[70] NavBar       — navigation
```

### Torch ON mode
- Deep blue radial torch glow follows scroll position (hanging torch)
- Cursor flashlight beam follows mouse with inertia lerp (0.08)
- Three.js blue particles drift upward
- Full vignette around edges

### Torch OFF mode
- DarknessLayer rises to `opacity: 0.97` covering all content
- CSS `mask-image` with radial gradient hole at cursor position reveals content beneath
- Ice-blue moonlight glow (with organic flicker) adds luminance at hole
- All content remains at full opacity behind darkness — cursor illuminates it

### Navigation
- Fixed at z-[70], always visible above darkness
- IntersectionObserver highlights active section
- Mobile hamburger with AnimatePresence slide
- Smooth scroll to sections via `scrollIntoView`

## Sections
1. **Hero** — name, tagline, CTA buttons (View Projects, Get in Touch)
2. **About** — bio, skill highlights, code panel
3. **Education** — B.Tech VIT Bhopal, CGPA 8.66, certifications
4. **Projects** — 3 projects with GitHub links
5. **Skills** — 4 categories with animated progress bars
6. **Contact** — email, LinkedIn, GitHub social links

## Personal Info
- Email: adarshbhardwajlnc@gmail.com
- LinkedIn: https://www.linkedin.com/in/adarsh-bhardwaj26/
- GitHub: https://github.com/Adarsh-Bhardwaj26

## Running Locally

```bash
pnpm install
pnpm --filter @workspace/portfolio run dev
```
