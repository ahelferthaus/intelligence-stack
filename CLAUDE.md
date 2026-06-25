# The Intelligence Stack — project guide

A thematic-investing **education** site (institutional, compliance-reviewed) **forked from the PWRX site**. It teaches the AI transformation organized around a **5-layer "cake"** value chain, with Adrian Helfert's (CIO Multi-Asset, Westwood) thematic definitions as a companion lens.

> Full plan + research log: `~/.claude/plans/prancy-sauteeing-sun.md`.

## Non-negotiable guardrails

1. **Compliance first (SEC Marketing Rule 206(4)-1).** This is a regulated asset manager's public-facing educational content. NO performance/returns/alpha/backtests/target numbers anywhere. NO fund AUM, holdings, weights, client materials. Named companies are **illustrative only**, never recommendations — every company exhibit gets an "illustrative purposes only, not a recommendation" disclaimer. Pair every opportunity with risks. Attribute every fact (source + date). **Public hosting is gated on Westwood compliance sign-off** — keep the repo private and preview locally only. **PWRX and WEBAX are registered funds — keep the educational site product-neutral: never name PWRX, WEBAX, or any fund/ticker as a product. Fund marketing is handled separately as fund advertising (Securities Act Rule 482 / Investment Company Act Rule 156; FINRA 2210 if a broker-dealer distributes). "Why PWRX" was reframed to "Why energy is the foundation."**
2. **No Jordi Visser attribution.** Never name "Jordi Visser" or "Digital Jordi" and never link/reproduce his writings. The 5-layer cake and its theses are presented as **Westwood's / Adrian's own framing** (the cake itself traces to Jensen Huang's public industry framing). The `Jordi/` folder elsewhere is internal source material only.
3. **Do not touch the original PWRX repo.** This is a separate fork; the `origin` remote was removed deliberately.

## The 5-layer cake (bottom → top, the site's spine)

1. **Energy, Hardware, Manufacturing & Commodities** — power, grid, cooling, materials. *Foundational layer; see the "Why energy is the foundation" page.*
2. **Chips, Compute, Storage & Networking** — GPUs, ASICs, HBM, optical.
3. **Data Infrastructure & Management** — data centers, storage, orchestration.
4. **Models & AI Platforms** — foundation models, inference, hyperscalers.
5. **Applications & Workflows** — agents, copilots, enterprise automation.

Companion lens: 7 innovation themes (Technology, Industrial, Energy & Infra, Health, Evolving Consumer, Financial, Space).

## Tech stack & how to run

- **React 19 + Vite 7 + TypeScript + Tailwind 3 + shadcn/ui**, `@react-three/fiber`/`three` (the **spiral-galaxy hero — preserve it**), GSAP + Lenis (scroll storytelling), recharts.
- Content is **data-driven** from `app/src/data/` (refactoring `pwrx.ts` → `layers.ts`, `themes.ts`, `companies.ts`, `facts.ts`, `disclaimers.ts`).
- Run locally: `cd app && npm install && npm run build && npm run preview` (serves `127.0.0.1:4173`), or double-click `run.bat`. Lint: `npm run lint`.
- Deploy workflow (`.github/workflows/deploy-pages.yml`) is **manual-only** by design (compliance gate). Vite base path = `/intelligence-stack/` under `GITHUB_PAGES=true`, else `./`.
