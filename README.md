# Vipulsai Atmakuri — Interactive Resume

A single-page, futuristic SaaS-style portfolio. Dark mode, WebGL fluid visuals,
particle "neural engine", and a 3D interactive bento grid.

## Stack

| Concern    | Tech |
|------------|------|
| Framework  | Next.js 14 (App Router) |
| Styling    | Tailwind CSS |
| Motion     | Framer Motion (scroll + layout) |
| 3D / WebGL | React Three Fiber + Three.js (custom GLSL shaders) |
| 3D hover   | vanilla-tilt.js |

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build && npm start   # production
```

## Where the interesting code lives

- `components/HeroAurora.tsx` — Hero backdrop. Drifting aurora gradients, a
  breathing central glow, rotating **conic-gradient orbital rings**, and a
  sparse twinkling particle field. All motion is slow / easeInOut.
- `components/ParticleField.tsx` — "Neural Engine". ~8k-point GPU cloud on a
  travelling-wave surface; scroll progress feeds the shader to morph amplitude.
- `components/NeuralEngine.tsx` — philosophy paragraph that lights up **word by
  word** as it scrolls into view (Framer Motion `useScroll` / `useTransform`).
- `components/SkillsCard.tsx` — glass 3D card with **vanilla-tilt** parallax
  layers (`translateZ`) and a scroll-driven rotate-into-view.
- `components/ProjectsGrid.tsx` + `FluidBackdrop.tsx` — animated bento grid with
  a canvas metaball generative-art background per feature card.

## Content

All resume content is centralised in `lib/resume.ts` — edit that one file to
update copy, projects, skills, certifications and links.
