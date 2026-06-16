# CLAUDE.md

## Stack

- **Vue 3** (Composition API, `<script setup lang="ts">`) + **TypeScript 6.0**
- **Vite 8** (build tool, `@vitejs/plugin-vue`, `vite-plugin-vue-devtools`)
- **Vue Router 5** (hash-mode history)
- Pure CSS (no Tailwind/UI lib) — custom properties for theming, fonts from Google Fonts
- No backend — static SPA

## Folder layout

```
src/
  assets/         — main.css (global styles, CSS vars, utility classes)
  components/     — reusable .vue components (StarfieldCanvas, ProjectCard, TypingText, etc.)
  composables/    — shared stateful logic (useTheme, useStarfield, useScrollReveal)
  data/           — static portfolio data + TS interfaces (portfolio.ts)
  router/         — Vue Router config (5 routes, hash history)
  views/          — route-level page components (HomeView, ProjectsView, SkillsView, AboutView, ContactView)
public/           — static assets (favicon.ico, profile.jpg)
dist/             — Vite build output
```

## Running the project

```bash
npm run dev        # Vite dev server with HMR
npm run build      # type-check + Vite production build
npm run preview    # preview production build locally
npm run type-check # vue-tsc --build (no emit)
npm run format     # Prettier on src/
```

Node version: `^20.19.0 || >=22.12.0`

## Conventions

### TypeScript
- Strict indexed access (`noUncheckedIndexedAccess: true`)
- Path alias `@/` maps to `src/`, configured in both `tsconfig.app.json` and `vite.config.ts`

### Vue components
- All components use `<script setup lang="ts">` with scoped `<style scoped>`
- Props passed from router views to components via `:theme` prop (theme object from `useTheme` composable)
- Route-level components are in `views/`; reusable pieces in `components/`

### Styling
- CSS custom properties for all colors (`--bg`, `--surface`, `--primary`, `--text`, etc.) — set reactively by `App.vue` via the `useTheme` composable
- Global utility classes in `main.css`: `.glass`, `.btn-primary`, `.btn-ghost`, `.pill`, `.section-label`, `.section-heading`, `.fade-up`, `.container`
- Component styles are scoped; layout/theme utilities are global
- BEM-ish naming for component internals (e.g. `sidebar__link`, `topbar__logo`)
- Responsive breakpoint at 900px (sidebar → mobile overlay), 768px (container padding), plus large-screen scaling at 1800px/2400px
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (code/mono)

### Composables
- `useTheme()` — theme state, auto day/night cycling, manual override, CSS var generation
- `useStarfield()` — canvas-based starfield animation
- `useScrollReveal()` — IntersectionObserver-based scroll reveal

### Data
- All portfolio content lives in `src/data/portfolio.ts` with explicit TS interfaces (`Personal`, `Project`, `SkillCategory`, `Experience`, etc.)
- Themes are defined in the `useTheme` composable as a `THEMES` record (midnight, dawn, morning, day, evening, night)

### Formatting
- Prettier: no semicolons, single quotes, 100-char print width
