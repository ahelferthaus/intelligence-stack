import { PageShell, PageHero, PageSection, SectionHeader, GlassCard } from '@/components/PagePrimitives';
import { IllustrativeNote } from '@/components/Compliance';

const defineSteps = [
  {
    n: '01',
    h: 'Start with a statement of intent',
    b: 'Define the theme in plain language — what structural change it captures and why it matters. The AI transformation, for example, is the shift of computing into a physical, energy-intensive buildout.',
  },
  {
    n: '02',
    h: 'Break it into sub-themes',
    b: 'Decompose the theme into the concrete activities that express it — for AI, that includes power generation, semiconductors, data centers, models, and applications.',
  },
  {
    n: '03',
    h: 'Map the value chain',
    b: 'Lay the sub-themes out as a value chain — our five-layer cake — so the dependencies between them are visible, from energy at the base to applications at the top.',
  },
  {
    n: '04',
    h: 'Identify illustrative companies',
    b: 'For each layer, identify companies whose primary business illustrates that layer. These are teaching examples, chosen to explain the framework — not a screen, ranking, or recommendation.',
  },
];

const mapCriteria = [
  'Primary business: what the company mainly does, not a secondary segment.',
  'Position in the value chain: which layer its core activity belongs to.',
  'Role within the layer: the specific function it performs (e.g., generation, packaging, networking).',
  'Relevant themes: which of the seven innovation themes the company expresses.',
];

export default function Methodology() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Methodology"
        title="How we think about themes."
        subtitle="Good thematic education is transparent about its method. This page explains how we define a theme and how we map a company to a layer — and, just as importantly, what this framework is not."
        accent="#A855F7"
      />

      <PageSection>
        <SectionHeader eyebrow="Method" title="How we define a theme" accent="#A855F7" />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {defineSteps.map((s) => (
            <GlassCard key={s.n} className="p-6">
              <p className="font-mono text-[24px] font-bold text-[#A855F7]">{s.n}</p>
              <h3 className="font-display text-[18px] font-bold text-[#E8EDF5] mt-2">{s.h}</h3>
              <p className="font-body text-[14px] text-[#8B9DB8] mt-2 leading-relaxed">{s.b}</p>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Mapping"
          title="How we place a company in a layer"
          subtitle="Companies are assigned to a single primary layer using a few consistent criteria."
          accent="#A855F7"
        />
        <ul className="mt-8 space-y-3 max-w-[820px]">
          {mapCriteria.map((c) => (
            <li key={c} className="flex gap-3 font-body text-[15px] text-[#C7D2E0]">
              <span className="text-[#A855F7] mt-1">▪</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection>
        <SectionHeader eyebrow="Boundaries" title="What this framework is not" accent="#A855F7" />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            'Not a performance claim. We show no returns, alpha, or backtests — this is education, not a track record.',
            'Not a recommendation. Company examples illustrate the framework; they are not advice to buy or sell, and do not represent holdings.',
            'Not exhaustive. The examples are a teaching set, not a complete map of every company in a theme.',
          ].map((t) => (
            <GlassCard key={t} className="p-5">
              <p className="font-body text-[14px] text-[#C7D2E0] leading-relaxed">{t}</p>
            </GlassCard>
          ))}
        </div>
        <IllustrativeNote className="mt-6" />
      </PageSection>
    </PageShell>
  );
}
