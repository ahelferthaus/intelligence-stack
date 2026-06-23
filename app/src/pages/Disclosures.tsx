import { PageShell, PageHero, PageSection, SectionHeader, GlassCard } from '@/components/PagePrimitives';
import { DISCLAIMERS } from '@/data/disclaimers';

export default function Disclosures() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Disclosures"
        title="Important information."
        subtitle="This site is educational. The notices below govern how to read everything on it."
        accent="#8B9DB8"
      />

      <PageSection>
        <SectionHeader eyebrow="General" title="Educational use only" accent="#8B9DB8" />
        <GlassCard className="p-6 mt-6">
          <p className="font-body text-[14px] leading-relaxed text-[#C7D2E0]">{DISCLAIMERS.footer}</p>
        </GlassCard>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Risk"
          title="Risks of thematic investing"
          accent="#8B9DB8"
        />
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {DISCLAIMERS.thematicRisks.map((r) => (
            <GlassCard key={r} className="p-5">
              <p className="font-body text-[14px] text-[#C7D2E0] leading-relaxed">{r}</p>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader eyebrow="Companies & data" title="Examples and third-party data" accent="#8B9DB8" />
        <GlassCard className="p-6 mt-6">
          <p className="font-body text-[14px] leading-relaxed text-[#C7D2E0]">
            {DISCLAIMERS.illustrative}
          </p>
          <p className="font-body text-[14px] leading-relaxed text-[#C7D2E0] mt-4">
            {DISCLAIMERS.thirdPartyData} {DISCLAIMERS.forwardLooking}
          </p>
        </GlassCard>
      </PageSection>
    </PageShell>
  );
}
