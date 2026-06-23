# The Intelligence Stack — web app

Educational thematic-investing site (React 19 + Vite + TypeScript + Tailwind + Three.js/GSAP).
Forked from the PWRX site. See the project guide in `../CLAUDE.md` and the reviewer notes in
`../SHARING.md` / `../COMPLIANCE_REVIEW.md`.

## Develop

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build    # type-check (tsc -b) + production build to dist/
npm run preview  # serve the production build at 127.0.0.1:4173
npm run lint
```

## Where things live

- `src/data/` — the content model:
  - `layers.ts` — the 5-layer cake (energy → applications)
  - `themes.ts` — the 7 innovation themes (companion lens)
  - `companies.ts` — illustrative example companies (no scores/sentiment/targets)
  - `facts.ts` — third-party-sourced, dated stats
  - `timeline.ts`, `disclaimers.ts` — timeline events; compliance language
- `src/components/FiveLayerCake.tsx` — the signature cake visualization.
- `src/components/Compliance.tsx` — `IllustrativeNote`, `ForwardLookingNote`, `KeyTakeaways`, `DisclaimerBlock`.
- `src/pages/` — one file per route; `src/pages/home/` holds the landing sections (galaxy hero, cake, explore).

Guardrails (see `../CLAUDE.md`): no performance / holdings / advice; companies are illustrative
only; no Jordi Visser attribution; public hosting is gated on compliance sign-off.
