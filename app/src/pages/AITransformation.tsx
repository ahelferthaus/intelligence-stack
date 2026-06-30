import { Link } from 'react-router-dom';
import { PageShell, PageHero, PageSection, SectionHeader, GlassCard } from '@/components/PagePrimitives';
import { KeyTakeaways, ForwardLookingNote } from '@/components/Compliance';
import { facts } from '@/data/facts';

const pick = (ids: string[]) => ids.map((id) => facts.find((f) => f.id === id)).filter(Boolean) as typeof facts;

const narrative = [
  {
    title: 'The production function changed',
    body: 'For most of the software era, growth came from code: write once, distribute at near-zero marginal cost. AI changes the equation. Training and running large models consumes enormous amounts of electricity and specialized hardware. A useful way to put it: the input is electrons, and the output is intelligence. That makes AI as much an industrial story as a software one — it begins with atoms before it becomes bits.',
  },
  {
    title: 'The constraint keeps moving down the stack',
    body: 'Early in the buildout, the scarce resource was GPUs. Then it became advanced packaging and high-bandwidth memory. Increasingly, the binding constraint is power — generation, the grid, and the multi-year lead times for transformers and turbines. As each bottleneck eases, the next one downstream becomes the story. Following where scarcity moves is one way to understand where attention — and capital — flows next.',
  },
  {
    title: 'From chat to action: agentic AI',
    body: 'The first wave of generative AI was conversational — a person asking a model a question. The next wave is agentic: software that takes actions, runs tools, and operates continuously. That shift moves demand from occasional queries to always-on inference, which compounds the need for compute, data infrastructure, and the power beneath them.',
  },
  {
    title: 'Why it matters for thematic investors',
    body: 'Because the transformation runs through physical layers, its effects are broad — they reach semiconductors, data centers, electrical equipment, utilities, and materials, not just software. The five-layer cake is a way to see those connections and to ask, at each layer, what is scarce, what is being built, and which kinds of companies are positioned around it.',
  },
];

export default function AITransformation() {
  const strip = pick(['cost-of-compute', 'dc-electricity-2030', 'token-growth', 'enterprise-adoption']);
  return (
    <PageShell>
      <PageHero
        eyebrow="The AI transformation"
        title="From bits to atoms."
        subtitle="AI is no longer only a story about software. It is now a story about the heavy infrastructure required to scale intelligence — chips, power, cooling, networks, data centers, and materials. This page explains that shift in plain terms, organized around the same five layers used throughout the site."
        accent="#6366F1"
      />

      <PageSection>
        <div className="space-y-10 max-w-[860px]">
          {narrative.map((n) => (
            <div key={n.title}>
              <h2 className="font-display text-[24px] md:text-heading-1 font-bold text-[#E8EDF5]">
                {n.title}
              </h2>
              <p className="font-body text-body text-[#8B9DB8] mt-3 leading-relaxed">{n.body}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="Where value surfaces"
          title="Infrastructure first, then the economy built on top"
          subtitle="Past technology buildouts followed a pattern: the heavy infrastructure goes in first, and the applications that pay for it arrive afterward. With AI, the first commercial waves are already visible — and each one leans back on the layers beneath it."
          accent="#6366F1"
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              h: 'Advertising & recommendation',
              b: 'The first place machine learning paid for itself at scale — ranking, targeting, and content recommendation — now being reshaped again by generative tools.',
            },
            {
              h: 'Cloud & data processing',
              b: 'The meter that turns AI demand into recurring revenue: renting compute, storage, and managed services rather than building them in-house.',
            },
            {
              h: 'Assistants & chat',
              b: 'Conversational interfaces sold to consumers and enterprises — the most visible face of AI, and a fast-growing subscription base.',
            },
            {
              h: 'Autonomy & robotics',
              b: 'AI leaving the screen: driver-assistance, warehouse and industrial robotics, and other forms of “physical AI” that perceive and act.',
            },
            {
              h: 'Agentic software',
              b: 'Tools that do not just answer but take actions, run other tools, and operate continuously — the beginning of the agentic era of enterprise software.',
            },
            {
              h: 'Still the least-developed layer',
              b: 'Applications are the youngest part of the stack and, many argue, the largest long-run opportunity — but also the most uncertain about where durable value will accrue.',
            },
          ].map((c) => (
            <GlassCard key={c.h} className="p-6" style={{ borderColor: '#6366F12e' }}>
              <h3 className="font-display text-[18px] font-bold text-[#E8EDF5]">{c.h}</h3>
              <p className="font-body text-[14px] text-[#8B9DB8] mt-2 leading-relaxed">{c.b}</p>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader
          eyebrow="By the numbers"
          title="A sense of scale"
          subtitle="A few third-party figures that illustrate the size and speed of the buildout."
          accent="#6366F1"
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {strip.map((f) => (
            <GlassCard key={f.id} className="p-5">
              <p className="font-mono text-[26px] font-bold text-[#6366F1]">{f.metric}</p>
              <p className="font-body text-[13px] font-semibold text-[#E8EDF5] mt-2">{f.label}</p>
              <p className="font-body text-body-small text-[#8B9DB8] mt-1">{f.detail}</p>
              <p className="font-mono text-[10px] text-[#4A5E78] mt-3">Source: {f.source}</p>
            </GlassCard>
          ))}
        </div>
        <ForwardLookingNote className="mt-4" />
      </PageSection>

      <PageSection>
        <KeyTakeaways
          accent="#6366F1"
          items={[
            'AI’s growth increasingly depends on physical inputs — energy, chips, and infrastructure — not software alone.',
            'The binding constraint moves over time: from chips, to memory, to power and materials.',
            'Agentic AI shifts demand from occasional queries to always-on inference, compounding infrastructure needs.',
            'Because the effects are physical, they spread across many sectors — which is what makes this a thematic story.',
          ]}
        />
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/the-cake"
            className="inline-block accent-sweep text-white font-body text-[14px] font-semibold px-8 py-3.5 rounded-lg hover:scale-[1.03] hover:brightness-110 transition-all duration-200 uppercase tracking-[0.08em]"
          >
            Explore the five layers
          </Link>
          <Link
            to="/thematic-framework"
            className="inline-block font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3.5 rounded-lg hover:bg-[rgba(0,212,255,0.12)] transition-all"
          >
            What is thematic investing?
          </Link>
        </div>
      </PageSection>
    </PageShell>
  );
}
