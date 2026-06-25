import { Link } from 'react-router-dom';
import { PageShell, PageHero, GlassCard, Pill } from '@/components/PagePrimitives';
import FiveLayerCake from '@/components/FiveLayerCake';
import CompanyCard from '@/components/CompanyCard';
import { IllustrativeNote, ForwardLookingNote } from '@/components/Compliance';
import { cakeLayers } from '@/data/layers';
import { factsByLayer } from '@/data/facts';
import { companiesByLayer } from '@/data/companies';
import { getTheme } from '@/data/themes';

export default function TheCake() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The framework"
        title="The AI transformation, layer by layer."
        subtitle="Artificial intelligence is often described as a five-layer “cake.” Each layer rests on the one beneath it — and it all begins with energy. Use the stack to jump to a layer, then read how the AI transformation creates opportunity at each one."
      >
        <FiveLayerCake hrefBase="/the-cake" />
      </PageHero>

      {cakeLayers.map((layer) => {
        const layerFacts = factsByLayer(layer.id);
        const layerCompanies = companiesByLayer(layer.id);
        return (
          <section key={layer.id} id={layer.id} className="px-6 py-16 scroll-mt-24">
            <div className="section-divider mb-14" />
            <div className="max-w-[1120px] mx-auto">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-mono text-[13px]" style={{ color: layer.color }}>
                  {String(layer.index).padStart(2, '0')}
                </span>
                <Pill color={layer.color}>Layer {layer.index}</Pill>
                {layer.id === 'energy' && <Pill color={layer.color}>Foundation</Pill>}
              </div>
              <h2 className="font-display text-[28px] md:text-heading-1 font-bold text-[#E8EDF5] mt-4">
                {layer.fullName}
              </h2>
              <p className="font-body text-body-large mt-2" style={{ color: layer.color }}>
                {layer.tagline}
              </p>
              <p className="font-body text-body text-[#8B9DB8] mt-4 max-w-[820px]">{layer.thesis}</p>

              <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 mt-8">
                <div>
                  <h3 className="font-mono text-overline uppercase text-[#8B9DB8]">
                    What&apos;s in this layer
                  </h3>
                  <ul className="mt-3 grid sm:grid-cols-2 gap-2">
                    {layer.subThemes.map((s) => (
                      <li key={s} className="flex gap-2 font-body text-[14px] text-[#C7D2E0]">
                        <span style={{ color: layer.color }}>▪</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <GlassCard className="p-5" style={{ borderColor: `${layer.color}33` }}>
                  <p className="font-mono text-overline uppercase" style={{ color: layer.color }}>
                    Key constraint
                  </p>
                  <p className="font-body text-[15px] font-semibold text-[#E8EDF5] mt-2">
                    {layer.constraint.label}
                  </p>
                  <p className="font-body text-[13px] text-[#8B9DB8] mt-2">
                    {layer.constraint.detail}
                  </p>
                </GlassCard>
              </div>

              {layerFacts.length > 0 && (
                <>
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {layerFacts.map((f) => (
                      <div key={f.id} className="glass-card p-4">
                        <p className="font-mono text-[22px] font-bold" style={{ color: layer.color }}>
                          {f.metric}
                        </p>
                        <p className="font-body text-[13px] text-[#E8EDF5] mt-1">{f.label}</p>
                        <p className="font-body text-[12px] text-[#8B9DB8] mt-1">{f.detail}</p>
                        <p className="font-mono text-[10px] text-[#4A5E78] mt-2">Source: {f.source}</p>
                      </div>
                    ))}
                  </div>
                  <ForwardLookingNote className="mt-3" />
                </>
              )}

              {layer.id === 'energy' && (
                <GlassCard className="p-6 mt-8" style={{ borderColor: `${layer.color}40` }}>
                  <p className="font-mono text-overline uppercase" style={{ color: layer.color }}>
                    Why energy is the foundation
                  </p>
                  <p className="font-body text-body text-[#C7D2E0] mt-2 max-w-[820px]">
                    Power sits at the base of the cake — and it is the layer many investors overlook.
                    Of the seven themes, only energy and infrastructure has stayed correlated with
                    compute — which is what makes the foundation worth understanding first.
                  </p>
                  <Link
                    to="/energy-foundation"
                    className="inline-block mt-4 font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-6 py-2.5 rounded-lg hover:bg-[rgba(0,212,255,0.12)] transition-all"
                  >
                    Why energy is the foundation &rarr;
                  </Link>
                </GlassCard>
              )}

              <h3 className="font-mono text-overline uppercase text-[#8B9DB8] mt-10">
                Illustrative companies
              </h3>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {layerCompanies.map((c) => (
                  <CompanyCard key={c.ticker} company={c} />
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#4A5E78] self-center">
                  Themes:
                </span>
                {layer.themeCodes.map((code) => {
                  const t = getTheme(code);
                  return t ? (
                    <Pill key={code} color={t.color}>
                      {t.name}
                    </Pill>
                  ) : null;
                })}
              </div>
              <IllustrativeNote className="mt-4" />
            </div>
          </section>
        );
      })}

      <section className="px-6 pb-24 pt-8">
        <div className="max-w-[1120px] mx-auto text-center">
          <Link
            to="/ai-transformation"
            className="inline-block accent-sweep text-white font-body text-[14px] font-semibold px-8 py-3.5 rounded-lg hover:scale-[1.03] hover:brightness-110 transition-all duration-200 uppercase tracking-[0.08em]"
          >
            How AI ties the layers together
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
