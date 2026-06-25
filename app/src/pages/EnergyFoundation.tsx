import { Link } from 'react-router-dom';
import { PageShell, PageHero, PageSection, SectionHeader, GlassCard } from '@/components/PagePrimitives';
import { ForwardLookingNote, IllustrativeNote } from '@/components/Compliance';
import { factsByLayer } from '@/data/facts';
import { getLayer } from '@/data/layers';

const energy = getLayer('energy');

export default function EnergyFoundation() {
  const energyFacts = factsByLayer('energy');
  return (
    <PageShell>
      <PageHero
        eyebrow="The foundation"
        title="Why energy is the foundation."
        subtitle="At the base of the cake sits energy — generation, the grid, cooling, and the materials that carry electricity. It is the most overlooked part of the AI story: everything above it ultimately runs on power."
        accent={energy.color}
      />

      <PageSection>
        <SectionHeader
          eyebrow="The idea"
          title="AI is, increasingly, an electricity problem"
          subtitle="Software scales almost for free. Power does not. As the AI buildout accelerates, the hard limits are showing up in the physical world — how much electricity is available, how fast the grid can deliver it, and how long it takes to build new capacity."
          accent={energy.color}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {energyFacts.map((f) => (
            <GlassCard key={f.id} className="p-5" style={{ borderColor: `${energy.color}2e` }}>
              <p className="font-mono text-[24px] font-bold" style={{ color: energy.color }}>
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
        <SectionHeader
          eyebrow="Foundation-first"
          title="Why we start at the bottom"
          subtitle="Reading the AI transformation from the power up — rather than from the apps down."
          accent={energy.color}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              h: 'Power underpins everything',
              b: 'Electricity, generation, and the grid sit beneath every layer of the AI stack. Each layer above ultimately draws on the power foundation.',
            },
            {
              h: 'The constraints are physical',
              b: 'Unlike software, the base layer is bounded by turbines, transformers, interconnection queues, and materials — constraints that take years, not weeks, to resolve.',
            },
            {
              h: 'A teaching frame',
              b: 'Starting at the energy layer is a way to see where the AI transformation is most constrained — and therefore most consequential. It is an educational lens, not investment advice.',
            },
          ].map((c) => (
            <GlassCard key={c.h} className="p-6" style={{ borderColor: `${energy.color}2e` }}>
              <h3 className="font-display text-[18px] font-bold text-[#E8EDF5]">{c.h}</h3>
              <p className="font-body text-[14px] text-[#8B9DB8] mt-2 leading-relaxed">{c.b}</p>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <GlassCard className="p-6 md:p-8" style={{ borderColor: `${energy.color}40` }}>
          <h2 className="font-display text-heading-1 text-[#E8EDF5]">Where it sits in the cake</h2>
          <p className="font-body text-body text-[#8B9DB8] mt-3 max-w-[820px]">
            The energy foundation is the widest slab at the base of the stack. Explore that layer to
            see the sub-themes and illustrative companies that sit on the power foundation.
          </p>
          <Link
            to="/the-cake#energy"
            className="inline-block mt-5 font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-6 py-2.5 rounded-lg hover:bg-[rgba(0,212,255,0.12)] transition-all"
          >
            Go to the energy layer &rarr;
          </Link>
        </GlassCard>
        <IllustrativeNote className="mt-6" />
      </PageSection>
    </PageShell>
  );
}
