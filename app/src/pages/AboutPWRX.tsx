import { CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  GlassCard,
  PageHero,
  PageSection,
  PageShell,
  Pill,
  SectionHeader,
} from '@/components/PagePrimitives';
import { pwrxAllocation, pwrxCharacteristics } from '@/data/pwrx';

export default function AboutPWRX() {
  return (
    <PageShell>
      <PageHero
        eyebrow="PWRX concept"
        title="A portfolio concept for the physical layer of AI."
        subtitle="PWRX is framed as diversified exposure to the companies enabling AI infrastructure: semiconductors, power equipment, servers, energy, materials, networking, cooling, and grid construction."
      >
        <GlassCard className="p-6 max-w-[780px]">
          <div className="flex flex-col md:flex-row gap-5 md:items-center">
            <div className="h-16 w-16 rounded-xl accent-sweep flex items-center justify-center font-display text-[24px] font-bold text-white">
              PX
            </div>
            <div>
              <Pill>PWRX ETF concept</Pill>
              <p className="font-body text-body text-[#8B9DB8] mt-3">
                Educational concept only. The current repo describes positioning and portfolio construction logic, not a live product.
              </p>
            </div>
          </div>
        </GlassCard>
      </PageHero>

      <PageSection>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8">
          <SectionHeader
            eyebrow="Construction"
            title="Designed to avoid a single-stock AI bet"
            subtitle="The concept spreads exposure across the chain that turns AI demand into physical capacity."
          />
          <GlassCard className="p-6">
            <div className="space-y-4">
              {pwrxAllocation.map((segment) => (
                <div key={segment.label}>
                  <div className="flex justify-between gap-4">
                    <p className="font-body text-[14px] font-semibold text-[#E8EDF5]">
                      {segment.label}
                    </p>
                    <p className="font-mono text-[13px] text-[#8B9DB8]">
                      {segment.value}%
                    </p>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-[rgba(255,255,255,0.06)]">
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
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Characteristics"
          title="What makes the concept distinct"
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {pwrxCharacteristics.map((characteristic) => (
            <GlassCard key={characteristic} className="p-5 flex gap-3">
              <CheckCircle2 className="text-[#00D4FF] flex-shrink-0 mt-0.5" size={20} />
              <p className="font-body text-body-small text-[#E8EDF5]">
                {characteristic}
              </p>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <GlassCard className="p-6 md:p-8">
          <ShieldCheck className="text-[#F59E0B]" size={34} />
          <h2 className="font-display text-heading-1 text-[#E8EDF5] mt-4">
            Important context
          </h2>
          <p className="font-body text-body text-[#8B9DB8] mt-3 max-w-[840px]">
            The pages in this local app use the research content currently present in the repository. They are educational site content and should not be treated as investment advice, live holdings, or live market data.
          </p>
        </GlassCard>
      </PageSection>
    </PageShell>
  );
}
