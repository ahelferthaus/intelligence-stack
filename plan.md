# PWRX — "Powering the AI Revolution" Master Plan

## Overview
Build a visually stunning institutional-quality interactive website explaining AI infrastructure and investment opportunities. Single-page scroll experience with multiple immersive sections. Dark theme. Apple/Bloomberg/BlackRock aesthetic.

## Skill: vibecoding-webapp-swarm (React + TypeScript + Tailwind + shadcn/ui)

---

## Stage 1 — Design System & Architecture (Design Team)
**Skill**: vibecoding-webapp-swarm (design phase)
**Agents**:
- `Design_Director` — Create comprehensive design.md with full design system
- `Content_Strategist` — Research AI infrastructure companies, create all copy
- `UX_Architect` — Plan component architecture, section flow, interactions

**Deliverables**:
- `design.md` — Color palette, typography, spacing, animations, interactions
- `content.md` — All copy, company data, statistics, section content
- `tech-spec.md` — Component inventory, animation table, package list

## Stage 2 — Asset Generation (Asset Team)
**Agents** (parallel):
- `Asset_Generator_Hero` — Hero background, particle effects imagery
- `Asset_Generator_Sections` — Section backgrounds, icons, decorative elements
- `Asset_Generator_Companies` — Company-related imagery, diagrams

**Deliverables**: All generated images saved to `/mnt/agents/output/assets/`

## Stage 3 — Foundation Development (Core Team)
**Agents**:
- `Core_Dev` — Initialize Next.js project, implement design system, core layout
- `Animation_Engineer` — GSAP scroll triggers, entrance animations, transitions

**Deliverables**: Working project shell with all animations, navigation, section scaffolding

## Stage 4 — Section Development (Section Teams) — PARALLEL BATCHES

### Batch 1 (parallel):
- `Section_Dev_Hero` — Hero section with animated background
- `Section_Dev_AI_Physical` — "AI Is Physical" section
- `Section_Dev_Stack` — Interactive AI Infrastructure Stack diagram

### Batch 2 (parallel):
- `Section_Dev_Companies` — Company cards with data
- `Section_Dev_Energy` — AI's Energy Problem visualizations
- `Section_Dev_DataCenters` — Data center explosion map/graphics

### Batch 3 (parallel):
- `Section_Dev_Investment` — Investment opportunity section
- `Section_Dev_Timeline` — Animated timeline
- `Section_Dev_Themes` — Investment themes interactive cards

### Batch 4:
- `Section_Dev_PWRX` — Why PWRX / ETF section
- `Section_Dev_Footer` — Footer, downloads, navigation

## Stage 5 — Integration & Polish (Integration Team)
**Agents**:
- `Integration_Lead` — Merge all sections, ensure smooth flow
- `QA_Engineer` — Test all interactions, responsive behavior
- `Performance_Optimizer` — Optimize loading, animations, images

## Stage 6 — Build & Deploy
- Build production bundle
- Deploy to production

## Design Principles
- Dark theme (#0A0A0F, #12121A, #1A1A24)
- Electric accent colors (cyan #00D4FF, amber #F59E0B, emerald #10B981)
- Professional institutional typography
- Scroll-triggered animations via GSAP ScrollTrigger
- Interactive elements: hover states, click expansions, animated diagrams
- No cheesy stock graphics — all generated or code-rendered visuals
- Bloomberg/BlackRock institutional credibility + Apple visual polish
