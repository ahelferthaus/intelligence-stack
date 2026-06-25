import { Link } from 'react-router-dom';
import FiveLayerCake from '@/components/FiveLayerCake';
import { facts } from '@/data/facts';
import { DISCLAIMERS } from '@/data/disclaimers';

const PREVIEW_FACT_IDS = ['dc-electricity-2030', 'cost-of-compute', 'enterprise-adoption'];

export default function CakeSection() {
  const previewFacts = PREVIEW_FACT_IDS.map((id) => facts.find((f) => f.id === id)).filter(
    (f): f is (typeof facts)[number] => Boolean(f)
  );

  return (
    <section id="the-cake" className="relative w-full px-6 py-24">
      <div className="section-divider mb-20" />
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center max-w-[760px] mx-auto">
          <p className="font-mono text-overline uppercase text-[#22D3EE] mb-4">
            The framework — five layers
          </p>
          <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
            The AI transformation, layer by layer
          </h2>
          <p className="font-body text-body-large text-[#8B9DB8] mt-4">
            Artificial intelligence is often described as a five-layer “cake.” Each layer rests on
            the one beneath it — and it all begins with energy. We use this stack to understand
            where the AI transformation creates opportunity, from the power plant to the prompt.
          </p>
        </div>

        <div className="mt-14">
          <FiveLayerCake hrefBase="/the-cake" />
        </div>

        {/* A few third-party-sourced facts to ground the framework */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {previewFacts.map((f) => (
            <div key={f.id} className="glass-card p-5">
              <p className="font-mono text-[26px] font-bold text-[#22D3EE]">{f.metric}</p>
              <p className="font-body text-[13px] font-semibold text-[#E8EDF5] mt-2">{f.label}</p>
              <p className="font-body text-body-small text-[#8B9DB8] mt-1">{f.detail}</p>
              <p className="font-mono text-[10px] text-[#4A5E78] mt-3">Source: {f.source}</p>
            </div>
          ))}
        </div>
        <p className="font-body text-[12px] leading-relaxed text-[#9FB0C4] mt-4 text-center max-w-[760px] mx-auto">
          {DISCLAIMERS.forwardLooking}
        </p>

        <div className="mt-12 text-center">
          <Link
            to="/the-cake"
            className="inline-block accent-sweep text-white font-body text-[14px] font-semibold px-8 py-3.5 rounded-lg hover:scale-[1.03] hover:brightness-110 transition-all duration-200 uppercase tracking-[0.08em]"
          >
            Explore the five layers
          </Link>
        </div>
      </div>
    </section>
  );
}
