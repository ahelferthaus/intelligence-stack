import { ArrowUpRight, Cpu, Database, Droplets, Mountain, Zap } from 'lucide-react';
import {
  GlassCard,
  PageHero,
  PageSection,
  PageShell,
  Pill,
  SectionHeader,
} from '@/components/PagePrimitives';
import { themes } from '@/data/pwrx';

const themeIcons = [Zap, Cpu, ArrowUpRight, Database, Droplets, Mountain];

export default function Themes() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Investment themes"
        title="Six investable themes under the AI infrastructure supercycle."
        subtitle="The theme map moves from the chip layer into power, grid equipment, data centers, cooling, materials, and the industrial companies that make the buildout possible."
      />

      <PageSection>
        <SectionHeader
          eyebrow="Theme map"
          title="Where physical AI demand shows up"
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((theme, index) => {
            const Icon = themeIcons[index];
            return (
              <GlassCard key={theme.name} className="p-6 flex flex-col hover:-translate-y-1 transition-all duration-300">
                <Icon size={34} style={{ color: theme.color }} />
                <div className="mt-5">
                  <Pill color={theme.color}>{theme.stat}</Pill>
                </div>
                <h2 className="font-display text-heading-2 text-[#E8EDF5] mt-4">
                  {theme.name}
                </h2>
                <p className="font-body text-body-small text-[#8B9DB8] mt-3 flex-1">
                  {theme.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {theme.companies.map((ticker) => (
                    <span
                      key={ticker}
                      className="rounded-md border px-2.5 py-1 font-mono text-[11px]"
                      style={{ color: theme.color, borderColor: `${theme.color}33` }}
                    >
                      {ticker}
                    </span>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </PageSection>

      <PageSection>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8">
          <SectionHeader
            eyebrow="How to read it"
            title="The themes are linked, not separate silos."
            subtitle="A new AI data center may require semiconductors, servers, fiber, switchgear, UPS systems, cooling, gas supply, power purchase agreements, transmission, copper, construction equipment, and water treatment."
          />
          <GlassCard className="p-6">
            <div className="space-y-4">
              {themes.map((theme, index) => (
                <div key={theme.name} className="flex items-center gap-4">
                  <div
                    className="h-9 w-9 rounded-lg flex items-center justify-center font-mono text-[12px]"
                    style={{ color: theme.color, backgroundColor: `${theme.color}1f` }}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-body text-[14px] font-semibold text-[#E8EDF5]">
                      {theme.name}
                    </p>
                    <p className="font-body text-body-small text-[#8B9DB8]">
                      {theme.stat}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </PageSection>
    </PageShell>
  );
}
