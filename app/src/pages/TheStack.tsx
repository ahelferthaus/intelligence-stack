import { ArrowDown, Layers, Network, Zap } from 'lucide-react';
import {
  GlassCard,
  MetricGrid,
  PageHero,
  PageSection,
  PageShell,
  Pill,
  SectionHeader,
} from '@/components/PagePrimitives';
import { keyStats, stackLayers } from '@/data/pwrx';

export default function TheStack() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The AI Infrastructure Stack"
        title="AI starts in software, but the bottlenecks are physical."
        subtitle="The stack runs from applications and models down to chips, networks, facilities, cooling, power, fuel, and raw materials. Each layer creates demand for the layer beneath it."
      >
        <MetricGrid metrics={keyStats} />
      </PageHero>

      <PageSection>
        <SectionHeader
          eyebrow="Layer map"
          title="Nine layers of the AI buildout"
          subtitle="The top layers capture user demand. The lower layers determine how fast that demand can actually be served."
        />
        <div className="mt-10 space-y-3">
          {stackLayers.map((layer, index) => (
            <div key={layer.name}>
              <GlassCard className="p-5 hover:-translate-y-1 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${layer.color}1f`, color: layer.color }}
                  >
                    {index < 2 ? <Layers size={22} /> : index < 4 ? <Network size={22} /> : <Zap size={22} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-display text-heading-2 text-[#E8EDF5]">
                        {layer.name}
                      </h2>
                      <Pill color={layer.color}>{layer.theme}</Pill>
                    </div>
                    <p className="font-body text-body-small text-[#8B9DB8] mt-2">
                      {layer.description}
                    </p>
                  </div>
                  <p className="font-mono text-[12px] text-[#4A5E78] md:text-right md:w-[190px]">
                    {layer.companies}
                  </p>
                </div>
              </GlassCard>
              {index < stackLayers.length - 1 && (
                <ArrowDown className="mx-auto my-2 text-[#4A5E78]" size={18} />
              )}
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
          <SectionHeader
            eyebrow="Why it matters"
            title="The deeper you go, the more capital intensive the cycle becomes."
            subtitle="Model demand turns into GPU orders. GPU orders turn into networking, server, cooling, power, and construction demand. At the bottom of the stack, years-long permitting, grid, and commodity constraints control the pace."
          />
          <GlassCard className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ['Fastest scaling layer', 'Models and applications can scale faster than power plants, substations, and data center campuses.'],
                ['Most visible bottleneck', 'Compute is the headline bottleneck, but power and cooling often determine what can be deployed.'],
                ['Largest second-order demand', 'Power distribution, natural gas, copper, construction, and water systems compound the direct AI spend.'],
                ['Portfolio implication', 'A physical AI basket should reach beyond software and mega-cap semiconductors.'],
              ].map(([title, body]) => (
                <div key={title} className="rounded-lg border border-[rgba(0,212,255,0.08)] p-4">
                  <h3 className="font-body text-[14px] font-semibold text-[#E8EDF5]">
                    {title}
                  </h3>
                  <p className="font-body text-body-small text-[#8B9DB8] mt-2">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </PageSection>
    </PageShell>
  );
}
