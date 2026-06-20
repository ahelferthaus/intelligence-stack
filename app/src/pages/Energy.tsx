import { BatteryCharging, Flame, PlugZap, RadioTower, Zap } from 'lucide-react';
import {
  GlassCard,
  MetricGrid,
  PageHero,
  PageSection,
  PageShell,
  Pill,
  SectionHeader,
} from '@/components/PagePrimitives';
import { companiesByCategory, energyStats } from '@/data/pwrx';

const energyPathways = [
  {
    title: 'Natural gas as the speed layer',
    icon: Flame,
    color: '#FF6B35',
    detail:
      'Gas turbines and pipelines are among the fastest dispatchable options for large, near-term data center loads.',
  },
  {
    title: 'Nuclear for 24/7 contracted power',
    icon: Zap,
    color: '#00D4FF',
    detail:
      'Large technology buyers value firm, around-the-clock supply, putting nuclear restarts, uprates, and long-term PPAs in focus.',
  },
  {
    title: 'Transmission as the unlock',
    icon: RadioTower,
    color: '#F59E0B',
    detail:
      'The grid has enough projects in queues, but interconnection, transmission, transformers, and construction capacity slow delivery.',
  },
  {
    title: 'Storage and demand management',
    icon: BatteryCharging,
    color: '#00E5A0',
    detail:
      'Batteries, controls, and efficiency software help smooth loads, but they do not eliminate the need for new generation.',
  },
];

export default function Energy() {
  const powerCompanies = [
    ...companiesByCategory['Power Generation / Utilities'],
    ...companiesByCategory['Natural Gas / Pipelines'],
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow="AI's energy problem"
        title="Power is the gating factor for the AI buildout."
        subtitle="Data centers are moving from a manageable grid load to a strategic electricity demand category. The practical answer is a mix of generation, pipelines, transmission, substations, and load management."
        accent="#FF6B35"
      >
        <MetricGrid metrics={energyStats} />
      </PageHero>

      <PageSection>
        <SectionHeader
          eyebrow="Power pathway"
          title="The grid must scale on multiple fronts at once"
          subtitle="No single technology solves the AI load problem. The market needs firm power, fast interconnection, grid upgrades, cooling efficiency, and credible long-term contracts."
          accent="#FF6B35"
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {energyPathways.map((pathway) => {
            const Icon = pathway.icon;
            return (
              <GlassCard key={pathway.title} className="p-6">
                <Icon size={30} style={{ color: pathway.color }} />
                <h2 className="font-display text-heading-2 text-[#E8EDF5] mt-4">
                  {pathway.title}
                </h2>
                <p className="font-body text-body-small text-[#8B9DB8] mt-3">
                  {pathway.detail}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </PageSection>

      <PageSection>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8">
          <SectionHeader
            eyebrow="Company exposure"
            title="Power, gas, and utility beneficiaries"
            subtitle="These companies sit closest to the new electricity demand curve created by AI data centers."
            accent="#FF6B35"
          />
          <GlassCard className="p-6">
            <div className="space-y-4">
              {powerCompanies.map((company) => (
                <div key={company.ticker} className="flex flex-col sm:flex-row sm:items-center gap-3 border-b border-[rgba(255,255,255,0.06)] pb-4 last:border-b-0 last:pb-0">
                  <Pill color="#FF6B35">{company.ticker}</Pill>
                  <div className="flex-1">
                    <p className="font-body text-[14px] font-semibold text-[#E8EDF5]">
                      {company.name}
                    </p>
                    <p className="font-body text-body-small text-[#8B9DB8]">
                      {company.role}
                    </p>
                  </div>
                  <p className="font-mono text-[12px] text-[#4A5E78]">
                    {company.marketCap}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </PageSection>

      <PageSection>
        <GlassCard className="p-6 md:p-8">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex-1">
              <SectionHeader
                eyebrow="Operating reality"
                title="AI load is dense, urgent, and hard to move."
                subtitle="A 100,000 GPU cluster can require power comparable to a small city after cooling and facility overhead. Because data centers are tied to fiber, land, water, tax incentives, and latency, the best answer is not simply moving every load somewhere else."
                accent="#FF6B35"
              />
            </div>
            <div className="w-full lg:w-[360px] rounded-xl border border-[rgba(255,107,53,0.2)] bg-[rgba(255,107,53,0.08)] p-6">
              <PlugZap className="text-[#FF6B35]" size={30} />
              <p className="font-mono text-[44px] font-bold text-[#FF6B35] mt-4">
                8-12%
              </p>
              <p className="font-body text-[#E8EDF5] font-semibold">
                Potential US electricity share from data centers by 2030
              </p>
              <p className="font-body text-body-small text-[#8B9DB8] mt-2">
                Current repo research estimate; not a live forecast.
              </p>
            </div>
          </div>
        </GlassCard>
      </PageSection>
    </PageShell>
  );
}
