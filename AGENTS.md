# Repository Instructions

## Project Facts
- This is a Vite React 19 + TypeScript portfolio app, not a Next.js app despite some UI dependencies.
- Portfolio content is dummy data for now; do not treat names, employers, projects, links, emails, or metrics as real personal data.
- The live app is assembled directly in `src/App.tsx`; `src/pages/Home.tsx` is leftover Vite starter code and is not routed.
- Most visible portfolio copy lives in `src/content/portfolio.json`; section components under `src/sections/` render that JSON.

## Commands
- Install with `npm install`; `package-lock.json` is the lockfile in use.
- Dev server: `npm run dev` (Vite is configured for port `3000`).
- Production verification: `npm run build` runs `tsc -b` before `vite build`.
- Lint: `npm run lint` runs `eslint .`.
- There is no test script configured.

## Tooling And Paths
- Use the `@/*` import alias for `src/*`; it is configured in both `vite.config.ts` and TypeScript configs.
- Vite `base` is `./`, so keep deploy/runtime asset paths relative unless intentionally changing deployment behavior.
- Tailwind config is `tailwind.config.js`; the design uses custom `charcoal`, `parchment`, `amber`, zero-radius corners, and pixel/mono fonts.
- `src/components/ui/` contains shadcn/Radix-style primitives; app-specific components are in `src/components/` and sections are in `src/sections/`.
- `src/index.css` defines the `GeistPixelGrid` font from `/fonts/GeistPixel-Grid.woff2` and global reduced-motion handling for glitch animation.

## Implementation Notes
- Header navigation and CTA links scroll to section IDs from `portfolio.json`; keep IDs and JSON hrefs in sync.
- GSAP powers section entrance/glitch animations via hooks such as `useScrollEntrance` and `useHeroCanvas`; preserve reduced-motion behavior when changing animations.
