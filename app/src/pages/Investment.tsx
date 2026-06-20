import { ArrowRight, ChartSpline, CircleDollarSign } from 'lucide-react';
import {
  GlassCard,
  MetricGrid,
  PageHero,
  PageSection,
  PageShell,
  Pill,
  SectionHeader,
} from '@/components/PagePrimitives';
import { investmentTheses, keyStats, pwrxAllocation } from '@/data/pwrx';

const downstreamDemand = [
  ['GPU', '$1.00', '#00E5A0'],
  ['Networking', '$0.50', '#FBBF24'],
  ['Server', '$0.30', '#00D4FF'],
  ['Power / cooling', '$1.50', '#FF6B35'],
  ['Energy / fuel', '$2.00+', '#F472B6'],
];

export default function Investment() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Investment thesis"
        title="AI infrastructure is a multi-layer capital cycle."
        subtitle="The opportunity is not only the software interface or the GPU vendor. AI spending can create amplified demand across the physical supply chain that makes compute possible."
      >
        <MetricGrid metrics={keyStats} />
      </PageHero>

      <PageSection>
        <SectionHeader
          eyebrow="Core argument"
          title="Five reasons the cycle can last longer than a single chip generation"
        />
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-4">
          {investmentTheses.map((thesis, index) => (
            <GlassCard key={thesis.title} className="p-5">
              <p className="font-mono text-[12px] text-[#00D4FF]">
                0{index + 1}
              </p>
              <h2 className="font-display text-heading-3 text-[#E8EDF5] mt-4">
                {thesis.title}
              </h2>
              <p className="font-body text-body-small text-[#8B9DB8] mt-3">
                {thesis.detail}
              </p>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 items-start">
          <SectionHeader
            eyebrow="Demand multiplier"
            title="Every AI dollar pulls capital into adjacent layers"
            subtitle="The repo research frames the AI buildout as a second-order infrastructure story. The direct compute order is only the start; power, cooling, fuel, and materials add up quickly."
          />
          <GlassCard className="p-6">
            <div className="space-y-4">
              {downstreamDemand.map(([label, value, color], index) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-[120px]">
                    <Pill color={color}>{label}</Pill>
                  </div>
                  <div className="h-3 flex-1 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(100, 24 + index * 16)}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                  <p className="font-mono text-[13px] text-[#E8EDF5] w-[70px] text-right">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <p className="font-body text-body-small text-[#4A5E78] mt-5">
              Illustrative framework from the repository research notes, not a live financial model.
            </p>
          </GlassCard>
        </div>
      </PageSection>

      <PageSection>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8">
          <GlassCard className="p-6">
            <CircleDollarSign className="text-[#00D4FF]" size={32} />
            <h2 className="font-display text-heading-2 text-[#E8EDF5] mt-4">
              Portfolio construction implication
            </h2>
            <p className="font-body text-body text-[#8B9DB8] mt-3">
              A physical AI infrastructure portfolio needs exposure to semiconductors without becoming only a semiconductor portfolio. The proposed PWRX concept spreads exposure across the supply chain.
            </p>
          </GlassCard>
          <GlassCard className="p-6">
            <ChartSpline className="text-[#00E5A0]" size={32} />
            <h2 className="font-display text-heading-2 text-[#E8EDF5] mt-4">
              Example sector mix
            </h2>
            <div className="mt-5 space-y-3">
              {pwrxAllocation.map((segment) => (
                <div key={segment.label}>
                  <div className="flex justify-between gap-4 font-body text-body-small">
                    <span className="text-[#E8EDF5]">{segment.label}</span>
                    <span className="font-mono text-[#8B9DB8]">{segment.value}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-[rgba(255,255,255,0.06)]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${segment.value}%`, backgroundColor: segment.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
        <div className="mt-8 flex items-center gap-3 text-[#4A5E78]">
          <ArrowRight size={18} />
          <p className="font-body text-body-small">
            Educational concept only. This is not investment advice or a live fund allocation.
          </p>
        </div>
      </PageSection>
    </PageShell>
  );
}
