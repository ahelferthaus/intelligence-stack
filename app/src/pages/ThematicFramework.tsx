import { Link } from 'react-router-dom';
import { PageShell, PageHero, PageSection, SectionHeader, GlassCard } from '@/components/PagePrimitives';
import { IllustrativeNote } from '@/components/Compliance';
import CorrelationExhibit from '@/components/CorrelationExhibit';
import { themes } from '@/data/themes';
import { getLayer } from '@/data/layers';
import { DISCLAIMERS } from '@/data/disclaimers';

export default function ThematicFramework() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Thematic framework"
        title="What is thematic investing?"
        subtitle="Thematic investing is a forward-looking approach that focuses on long-term, structural trends rather than a single company or sector. The idea is to identify a durable change — like the AI transformation — and study the range of companies positioned around it."
        accent="#FF8A4C"
      />

      <PageSection>
        <SectionHeader
          eyebrow="The idea"
          title="Themes are cross-sector and long-term"
          subtitle="A theme is not the same as a sector."
          accent="#FF8A4C"
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              h: 'Structural, not cyclical',
              b: 'Themes track long-run shifts that play out over many years and tend to transcend the business cycle.',
            },
            {
              h: 'Cross-sector',
              b: 'A single theme can touch many industries at once — the AI transformation reaches semiconductors, utilities, real estate, and software alike.',
            },
            {
              h: 'A view of the future',
              b: 'Themes are, in effect, hypotheses about what will matter. That is their appeal — and the source of their risk.',
            },
          ].map((c) => (
            <GlassCard key={c.h} className="p-6">
              <h3 className="font-display text-[18px] font-bold text-[#E8EDF5]">{c.h}</h3>
              <p className="font-body text-[14px] text-[#8B9DB8] mt-2 leading-relaxed">{c.b}</p>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Our lens"
          title="Seven innovation themes"
          subtitle="We group innovation into seven themes. The AI transformation runs most visibly through Technology, Industrial, and Energy & Infrastructure Innovation — which is why the five-layer cake sits at the center of this site."
          accent="#FF8A4C"
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {themes.map((t) => (
            <GlassCard key={t.code} className="p-6" style={{ borderColor: `${t.color}2e` }}>
              <div className="flex items-center gap-3">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: t.color }}
                  aria-hidden
                />
                <h3 className="font-display text-[18px] font-bold text-[#E8EDF5]">{t.name}</h3>
              </div>
              <p className="font-body text-[14px] text-[#8B9DB8] mt-3 leading-relaxed">{t.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.examples.map((e) => (
                  <span
                    key={e}
                    className="font-mono text-[11px] rounded-full px-2.5 py-1"
                    style={{ color: t.color, backgroundColor: `${t.color}14` }}
                  >
                    {e}
                  </span>
                ))}
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5E78] mt-4">
                Touches: {t.cakeLayers.map((l) => getLayer(l).name).join(' · ')}
              </p>
            </GlassCard>
          ))}
        </div>
        <IllustrativeNote className="mt-6" />
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Evidence"
          title="Themes are diversifying choices"
          subtitle="If the seven themes all moved together, holding several wouldn't add much. They don't — and how they have decoupled is itself revealing."
          accent="#FF8A4C"
        />
        <div className="mt-8">
          <CorrelationExhibit />
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Be clear-eyed"
          title="The risks of thematic investing"
          subtitle="Themes are compelling stories — and stories carry their own risks. A balanced view matters."
          accent="#FF8A4C"
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {DISCLAIMERS.thematicRisks.map((r) => (
            <GlassCard key={r} className="p-5">
              <p className="font-body text-[14px] text-[#C7D2E0] leading-relaxed">{r}</p>
            </GlassCard>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/methodology"
            className="inline-block font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3.5 rounded-lg hover:bg-[rgba(0,212,255,0.12)] transition-all"
          >
            How we define a theme &rarr;
          </Link>
        </div>
      </PageSection>
    </PageShell>
  );
}
