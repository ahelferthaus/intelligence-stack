import { Database, MapPin, Server, ThermometerSun } from 'lucide-react';
import {
  GlassCard,
  MetricGrid,
  PageHero,
  PageSection,
  PageShell,
  Pill,
  SectionHeader,
} from '@/components/PagePrimitives';
import { dataCenterMarkets, dataCenterStats } from '@/data/pwrx';

const buildRequirements = [
  { title: 'Power access', icon: Server, detail: 'Large sites need utility coordination, substations, backup power, and firm capacity.' },
  { title: 'Thermal design', icon: ThermometerSun, detail: 'Higher rack densities require liquid cooling, chillers, water systems, and heat rejection.' },
  { title: 'Network proximity', icon: Database, detail: 'Fiber, latency, and cloud interconnect access shape which markets can scale.' },
  { title: 'Land and permitting', icon: MapPin, detail: 'Campus-scale projects compete for land, water, local approvals, and grid upgrades.' },
];

export default function DataCenters() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Data center explosion"
        title="AI turns data centers into strategic industrial infrastructure."
        subtitle="The market is no longer just about buildings with servers. AI campuses require power strategy, cooling strategy, grid relationships, fiber density, construction capacity, and long-term capital commitments."
        accent="#A855F7"
      >
        <MetricGrid metrics={dataCenterStats} />
      </PageHero>

      <PageSection>
        <div className="relative min-h-[520px] rounded-2xl overflow-hidden">
          <img
            src="/data-center-interior.png"
            alt="Data center interior"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040B14] via-[#040B14]/78 to-transparent" />
          <div className="relative max-w-[560px] p-6 md:p-10">
            <Pill color="#A855F7">Facility economics</Pill>
            <h2 className="font-display text-[30px] md:text-heading-1 text-[#E8EDF5] mt-5">
              The constraint has shifted from space to powered capacity.
            </h2>
            <p className="font-body text-body text-[#8B9DB8] mt-4">
              Traditional data centers were capacity planning problems. AI data centers are power, cooling, and construction coordination problems. The highest-value sites are those that can deliver power quickly and reliably.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Market map"
          title="Key data center regions and constraints"
          subtitle="Power-constrained markets are seeing premium pricing because demand is outpacing the ability to deliver powered land and interconnection."
          accent="#A855F7"
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {dataCenterMarkets.map((market) => (
            <GlassCard key={market.name} className="p-5">
              <div className="flex items-start gap-4">
                <MapPin className="text-[#A855F7] flex-shrink-0 mt-1" size={22} />
                <div>
                  <h2 className="font-display text-heading-3 text-[#E8EDF5]">
                    {market.name}
                  </h2>
                  <p className="font-body text-body-small text-[#8B9DB8] mt-2">
                    {market.note}
                  </p>
                  <p className="font-body text-body-small text-[#4A5E78] mt-2">
                    Constraint: {market.constraint}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Build checklist"
          title="What an AI campus needs before the first model runs"
          accent="#A855F7"
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {buildRequirements.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} className="p-5">
                <Icon className="text-[#A855F7]" size={28} />
                <h2 className="font-display text-heading-3 text-[#E8EDF5] mt-4">
                  {item.title}
                </h2>
                <p className="font-body text-body-small text-[#8B9DB8] mt-2">
                  {item.detail}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </PageSection>
    </PageShell>
  );
}
