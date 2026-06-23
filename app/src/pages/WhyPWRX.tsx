import { Link } from 'react-router-dom';
import { PageShell, PageHero, PageSection, SectionHeader, GlassCard } from '@/components/PagePrimitives';
import { ForwardLookingNote, IllustrativeNote } from '@/components/Compliance';
import { factsByLayer } from '@/data/facts';
import { getLayer } from '@/data/layers';

const energy = getLayer('energy');

export default function WhyPWRX() {
  const energyFacts = factsByLayer('energy');
  return (
    <PageShell>
      <PageHero
        eyebrow="Why PWRX"
        title="Power is the foundation."
        subtitle="At the base of the cake sits energy — generation, the grid, cooling, and the materials that carry electricity. “PWRX” is shorthand for that idea: that the most overlooked part of the AI story may be the power that makes everything above it possible."
        accent={energy.color}
      />

      <PageSection>
        <SectionHeader
          eyebrow="The idea"
          title="AI is, increasingly, an electricity problem"
          subtitle="Software scales almost for free. Power does not. As the AI buildout accelerates, the hard limits are showing up in the physical world — in how much electricity is available, how fast the grid can deliver it, and how long it takes to build new capacity."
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
          eyebrow="The lens"
          title="What “PWRX” stands for"
          subtitle="It is a way of looking at the AI transformation from the bottom up."
          accent={energy.color}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              h: 'Power + everything',
              b: 'PWRX = power (electricity, generation, the grid) multiplied across the whole AI stack. Every layer above ultimately draws on it.',
            },
            {
              h: 'Foundation-first',
              b: 'Rather than starting at the application layer everyone sees, this lens starts at the base — where the constraints are most physical and durable.',
            },
            {
              h: 'A teaching frame',
              b: 'PWRX is an educational lens for understanding the energy foundation of AI. It is a way to think, not a product pitch or a recommendation.',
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
          <h2 className="font-display text-heading-1 text-[#E8EDF5]">
            Where it sits in the cake
          </h2>
          <p className="font-body text-body text-[#8B9DB8] mt-3 max-w-[820px]">
            “Why PWRX” lives at the foundational energy layer — the widest slab at the base of the
            stack. Explore that layer to see the sub-themes and illustrative companies that sit on
            the power foundation.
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
