import { Link } from 'react-router-dom';
import { PageShell, PageHero, PageSection, SectionHeader, GlassCard } from '@/components/PagePrimitives';
import { KeyTakeaways, IllustrativeNote, ForwardLookingNote } from '@/components/Compliance';
import { DISCLAIMERS } from '@/data/disclaimers';

const ACCENT = '#FF8A4C';

// Market-structure facts (not performance). Sourced + attributed inline.
// COMPLIANCE: figures move over time — re-verify each against the cited primary
// source (and refresh the "as of" dates) immediately before any publication.
const indexFacts = [
  {
    metric: '~40%',
    label: 'Share of the S&P 500 held by its 10 largest companies',
    detail: 'A record near 40.7% at the end of 2025, up from a 18–23% range that held from 1990 to 2015 — meaning a broad-market index is, increasingly, a concentrated bet on a handful of past winners.',
    source: 'S&P Dow Jones Indices, 2025',
    sourceUrl: 'https://www.spglobal.com/spdji/en/indices/equity/sp-500-top-10-index/',
  },
  {
    metric: '~36% vs ~3%',
    label: 'Information Technology vs. Energy — GICS sector weight in the S&P 500',
    detail: 'Technology is the largest sector and energy among the smallest — a near-mirror image of the early 1980s, when energy was the largest. (Broader "tech," counting names GICS files under Communication Services and Consumer Discretionary, is larger still.)',
    source: 'S&P Dow Jones Indices, GICS sector weights (as of mid-2026)',
    sourceUrl: 'https://www.spglobal.com/spdji/en/documents/performance-reports/dashboard-us-sector.pdf',
  },
  {
    metric: '~53 of 500',
    label: 'Original 1957 members still in the S&P 500 today',
    detail: 'Down from 86 as recently as the index’s 50th anniversary in 2007 (per S&P); the rest were replaced through mergers, decline, and creative destruction — a reminder that index membership reflects the past, and the future composition is always being rewritten.',
    source: 'S&P Dow Jones Indices (50th-anniversary review, 2007) and later compilations',
    sourceUrl: 'https://www.spglobal.com/spdji/en/indices/equity/sp-500/',
  },
];

const whyConsider = [
  {
    h: 'Forward-looking by design',
    b: 'A theme starts from a hypothesis about what will matter — and studies the companies positioned around that change. Sector and index definitions, by contrast, describe what a company does today and how large it already is.',
  },
  {
    h: 'Unconstrained by sector or geography',
    b: 'A structural change like AI cuts across utilities, semiconductors, real estate, industrials, and software at once. A thematic lens can follow the trend wherever it leads instead of being boxed into a single GICS sector.',
  },
  {
    h: 'Diversifies concentration risk',
    b: 'A market-cap index now leans heavily on a few mega-caps. A thematic sleeve held alongside a core can broaden exposure across an entire value chain — including the less-obvious layers beneath the famous names.',
  },
  {
    h: 'A satellite, not a substitute',
    b: 'Thematic exposure is typically used as a focused complement to a diversified core — a way to express a long-run conviction deliberately, sized appropriately, and balanced against its risks.',
  },
];

export default function ThematicCase() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The case"
        title="The case for a thematic allocation."
        subtitle="Why investors may want to consider a thematic-oriented sleeve alongside a traditional core. A broad-market index tells you what has already won. A thematic allocation is an attempt to invest around where the index is going — not only where it has been."
        accent={ACCENT}
      />

      <PageSection>
        <SectionHeader
          eyebrow="The core idea"
          title="An index is a rear-view mirror"
          subtitle="Market-capitalization weighting is mechanical: a company's weight rises as its price rises. By construction, the index gives the most space to the companies that have already appreciated the most — it encodes yesterday's outcomes, not tomorrow's."
          accent={ACCENT}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              h: 'Weights follow past prices',
              b: 'In a cap-weighted index, winners are continually given a larger share and laggards a smaller one. It is a disciplined way to own the market — but it is inherently backward-looking about where weight should sit.',
            },
            {
              h: 'Concentration creeps in',
              b: 'When a few names dominate, "the index" quietly becomes a concentrated position in those names. Diversification on the label can mask concentration in the holdings.',
            },
            {
              h: 'Leadership rotates',
              b: 'A generation ago the largest companies were names like GE, Exxon, Cisco, and Intel. Today it is a different set entirely. The leaders change; the rear-view mirror only shows the last set.',
            },
          ].map((c) => (
            <GlassCard key={c.h} className="p-6" style={{ borderColor: `${ACCENT}2e` }}>
              <h3 className="font-display text-[18px] font-bold text-[#E8EDF5]">{c.h}</h3>
              <p className="font-body text-[14px] text-[#8B9DB8] mt-2 leading-relaxed">{c.b}</p>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="What the numbers show"
          title="How much the index reflects the past"
          subtitle="A few third-party figures on how a broad-market index is weighted today, and how much its composition has changed over time."
          accent={ACCENT}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {indexFacts.map((f) => (
            <GlassCard key={f.label} className="p-5" style={{ borderColor: `${ACCENT}2e` }}>
              <p className="font-mono text-[24px] font-bold" style={{ color: ACCENT }}>
                {f.metric}
              </p>
              <p className="font-body text-[13px] font-semibold text-[#E8EDF5] mt-2">{f.label}</p>
              <p className="font-body text-body-small text-[#8B9DB8] mt-1">{f.detail}</p>
              <p className="font-mono text-[10px] text-[#4A5E78] mt-3">Source: {f.source}</p>
            </GlassCard>
          ))}
        </div>
        <ForwardLookingNote className="mt-4" />
      </PageSection>

      <PageSection>
        <GlassCard className="p-6 md:p-10" style={{ borderColor: `${ACCENT}40` }}>
          <p className="font-mono text-overline uppercase" style={{ color: ACCENT }}>
            The thematic premise
          </p>
          <h2 className="font-display text-[26px] md:text-display-1 font-bold text-[#E8EDF5] mt-3 max-w-[760px]">
            A glimpse of the future state of index weights
          </h2>
          <p className="font-body text-body-large text-[#C7D2E0] mt-5 max-w-[820px] leading-relaxed">
            If a cap-weighted index reflects the weights of the past, a thematic allocation is an
            attempt to position around the weights of the future. Energy was once roughly a third of
            the market and is now a sliver; technology made the opposite journey. Those shifts did
            not happen overnight — they played out over years as a structural change pulled capital,
            revenue, and eventually index weight toward a new set of companies.
          </p>
          <p className="font-body text-body-large text-[#C7D2E0] mt-4 max-w-[820px] leading-relaxed">
            Thematic investing tries to study that migration early. Rather than waiting for the index
            to re-weight after the fact, it asks: which structural change is large and durable, and
            which companies — across every layer of its value chain — are positioned around it before
            that re-weighting is complete? The five-layer cake is exactly this kind of map for the AI
            transformation: it traces the change from the power plant to the prompt, so the
            less-obvious foundational layers are visible alongside the familiar names at the top.
          </p>
          <p className="font-body text-[13px] text-[#8B9DB8] mt-5 max-w-[820px] leading-relaxed">
            This is a forward-looking premise, and forward-looking premises carry real risk: a theme
            can be early, crowded, or simply wrong. The goal is not to predict the future precisely,
            but to be deliberately exposed to a change one believes is structural — with eyes open to
            what could go against it.
          </p>
        </GlassCard>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Why consider it"
          title="What a thematic allocation can add"
          subtitle="Used thoughtfully and sized appropriately, a thematic sleeve can play a distinct role alongside a diversified core."
          accent={ACCENT}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {whyConsider.map((c) => (
            <GlassCard key={c.h} className="p-6" style={{ borderColor: `${ACCENT}2e` }}>
              <h3 className="font-display text-[18px] font-bold text-[#E8EDF5]">{c.h}</h3>
              <p className="font-body text-[14px] text-[#8B9DB8] mt-2 leading-relaxed">{c.b}</p>
            </GlassCard>
          ))}
        </div>
        <IllustrativeNote className="mt-6" />
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Be clear-eyed"
          title="The risks of a thematic approach"
          subtitle="A forward-looking allocation is only as good as the discipline around it. The same features that make thematic investing compelling are the source of its risks."
          accent={ACCENT}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {DISCLAIMERS.thematicRisks.map((r) => (
            <GlassCard key={r} className="p-5">
              <p className="font-body text-[14px] text-[#C7D2E0] leading-relaxed">{r}</p>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <KeyTakeaways
          accent={ACCENT}
          items={[
            'A cap-weighted index weights companies by past appreciation — it is backward-looking by construction.',
            'Index concentration and sector leadership both change over time; today’s weights are not tomorrow’s.',
            'Thematic investing tries to position around the future composition of the market, not only its present one.',
            'It is best used as a sized, diversified complement to a core — and always weighed against its risks.',
          ]}
        />
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/the-cake"
            className="inline-block accent-sweep text-white font-body text-[14px] font-semibold px-8 py-3.5 rounded-lg hover:scale-[1.03] hover:brightness-110 transition-all duration-200 uppercase tracking-[0.08em]"
          >
            See the value chain
          </Link>
          <Link
            to="/thematic-framework"
            className="inline-block font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3.5 rounded-lg hover:bg-[rgba(0,212,255,0.12)] transition-all"
          >
            What is thematic investing?
          </Link>
        </div>
      </PageSection>
    </PageShell>
  );
}
