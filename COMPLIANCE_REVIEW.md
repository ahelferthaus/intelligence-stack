# Compliance Review Packet — The Intelligence Stack

**Status:** Private, not publicly hosted. **Public hosting is gated on Westwood compliance sign-off.**
This document orients a reviewer and records the controls already built in. It summarizes publicly
documented norms (incl. SEC Marketing Rule 206(4)-1) and is **not legal advice** — final wording and
approval rest with Westwood compliance/legal.

## 1. What this site is

An **educational** website explaining the AI transformation and thematic investing, organized around
a **5-layer "cake"** (Energy → Compute → Data → Models → Applications) with a companion lens of **7
innovation themes**. It is a teaching resource, not fund marketing. There is no account opening, no
performance, and no solicitation.

## 2. Controls built in

- **No performance of any kind.** No returns, alpha, backtests, model/target/projected performance
  anywhere on the site. The Methodology page states this explicitly.
- **No fund/account specifics.** No AUM, holdings, weights, fees, or client materials. (The internal
  TIG/PWRX strategy data, SpaceX deal materials, and backtests were excluded entirely — see §5.)
- **Companies are illustrative only.** Each company entry shows only what the company does and why it
  illustrates a layer — no ratings, scores, sentiment, price targets, or guidance. Every company
  exhibit carries an "illustrative purposes only, not a recommendation" note.
- **No third-party-commentator attribution.** The framework is presented as Westwood's own
  educational synthesis (the "five-layer cake" itself traces to public industry framing). No outside
  newsletter/analyst is named or quoted.
- **Balanced.** The Thematic Framework and Disclosures pages include explicit **risks of thematic
  investing** (concentration, volatility/idiosyncratic risk, timing/narrative risk, no guarantee of
  benefit).
- **Sourced & dated facts.** Every statistic is attributed to a named third party with a date, and
  contested figures are hedged as ranges (see §4). A forward-looking caveat appears under projections.

## 3. Where the disclaimers live (three-tier)

1. **Persistent footer** (site-wide) — full educational/not-advice/illustrative/forward-looking/
   past-performance/risk language. Source string: `app/src/data/disclaimers.ts` → `footer`.
2. **Per-exhibit micro-disclaimer** — under every company list/grid (`IllustrativeNote`), on The Cake
   (each layer), Companies, Thematic Framework, Methodology, and Why PWRX.
3. **Forward-looking caveat** — under any projection/fact strip (`ForwardLookingNote`).
4. **Dedicated `/disclosures` page** — consolidates the above plus the thematic-risk list and a
   third-party-data "as is" note.

All disclaimer copy is centralized in `app/src/data/disclaimers.ts` for easy edit/approval.

## 4. Third-party facts used (verify live before publishing)

Defined in `app/src/data/facts.ts`. Each carries `source` + `sourceUrl`:
- Data-center electricity ~415 TWh (2024) → ~945 TWh (2030) — **IEA, *Energy and AI*, 2025**
- US data centers ~9–17% of US electricity by 2030 (range) — **EPRI, *Powering Intelligence***
- ~2.3 TW in US interconnection queues, >4-yr median wait — **LBNL via RMI, 2025**
- CoWoS advanced packaging + HBM as tightest chip bottlenecks — **SemiAnalysis / Epoch AI, 2025**
- ~$630B+ 2026 hyperscaler capex (range) — **CNBC/Reuters, 2026**
- ~$5.2T AI-ready compute capex by 2030 — **McKinsey, "The cost of compute," 2025**
- 88% of orgs use AI in ≥1 function; agentic early — **McKinsey, State of AI 2025**
- ~7× YoY token growth — **Google (Pichai, Google I/O), 2026**
- GenAI ~7% (~$7T) potential GDP lift over a decade — **Goldman Sachs Research, 2023**
- Three Mile Island restart / Microsoft PPA — **Data Center Dynamics / IEEE Spectrum, 2024–25**

> Recommendation: a human should click each `sourceUrl` to confirm the current figure before any
> public release, since several are revised periodically.

## 5. Deliberately excluded (internal-only)

Nothing from the internal Thematic/TIG materials was published: no fund performance, backtests, alpha
figures, holdings/overlays, AUM, client proposals/FAQs, distribution notes, Morningstar valuations,
or SpaceX deal materials. The 5-layer framework and company examples were rebuilt from public,
citable sources in Westwood's own voice.

## 6. Reviewer checklist

- [ ] Confirm there is no performance/return/backtest content anywhere.
- [ ] Confirm company mentions read as illustrations, not recommendations, and the per-exhibit
      disclaimer is present and adequate.
- [ ] Approve/redline the footer + `/disclosures` wording (`app/src/data/disclaimers.ts`).
- [ ] Confirm the risk disclosures are sufficient and prominent.
- [ ] Spot-check the third-party facts against their live sources (§4).
- [ ] Confirm firm naming/registration language is acceptable (e.g., "registration does not imply a
      certain level of skill" if/when the firm is named as adviser).
- [ ] Decide hosting: keep private, internal host, or public — and on what URL.

## 7. How to review

Run locally per `SHARING.md` (`run.bat`, or `npm run build && npm run preview`). Pages to review:
`/` (home), `/the-cake`, `/ai-transformation`, `/thematic-framework`, `/methodology`, `/companies`,
`/why-pwrx`, `/timeline`, `/disclosures`.
