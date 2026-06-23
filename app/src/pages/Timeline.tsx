import { Clock, Rocket } from 'lucide-react';
import {
  GlassCard,
  PageHero,
  PageSection,
  PageShell,
  Pill,
  SectionHeader,
} from '@/components/PagePrimitives';
import { timelineEvents } from '@/data/timeline';

export default function Timeline() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Infrastructure timeline"
        title="From cloud computing to physical AI."
        subtitle="The AI infrastructure cycle did not start with ChatGPT. It began with cloud data centers, moved through accelerators and foundation models, and is now expanding into power, robotics, factories, and industrial automation."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            ['2010s', 'Cloud platforms create the base layer'],
            ['2020s', 'Foundation models turn compute into scarcity'],
            ['2030s', 'Physical AI pushes demand into the industrial economy'],
          ].map(([period, note]) => (
            <GlassCard key={period} className="p-5">
              <p className="font-mono text-[32px] font-bold text-[#00D4FF]">
                {period}
              </p>
              <p className="font-body text-body-small text-[#8B9DB8] mt-2">
                {note}
              </p>
            </GlassCard>
          ))}
        </div>
      </PageHero>

      <PageSection>
        <SectionHeader
          eyebrow="Milestones"
          title="The buildout path"
          subtitle="Each phase widens the bottleneck from software and chips into physical infrastructure."
        />
        <div className="mt-12 relative">
          <div className="hidden md:block absolute left-[22px] top-0 bottom-0 w-px bg-[rgba(0,212,255,0.22)]" />
          <div className="space-y-8">
            {timelineEvents.map((event) => (
              <div key={event.years} className="relative md:pl-16">
                <div className="hidden md:flex absolute left-0 top-4 h-11 w-11 rounded-full border border-[#00D4FF]/30 bg-[#08101E] items-center justify-center">
                  <Clock className="text-[#00D4FF]" size={18} />
                </div>
                <GlassCard className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]">
                    <div className="relative h-56 lg:h-full min-h-[240px]">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#040B14]/70 to-transparent" />
                    </div>
                    <div className="p-6">
                      <Pill>{event.years}</Pill>
                      <h2 className="font-display text-heading-2 text-[#E8EDF5] mt-4">
                        {event.title}
                      </h2>
                      <p className="font-body text-body text-[#8B9DB8] mt-3">
                        {event.detail}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection>
        <GlassCard className="p-6 md:p-8">
          <Rocket className="text-[#00E5A0]" size={34} />
          <h2 className="font-display text-heading-1 text-[#E8EDF5] mt-4">
            The next phase is not just more chatbots.
          </h2>
          <p className="font-body text-body text-[#8B9DB8] mt-3 max-w-[820px]">
            Agentic software, inference at scale, robotics, and industrial automation can expand AI from a digital product cycle into a physical infrastructure cycle. That is why the lower stack matters.
          </p>
        </GlassCard>
      </PageSection>
    </PageShell>
  );
}
