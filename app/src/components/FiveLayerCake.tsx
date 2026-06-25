import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { layersTopDown } from '@/data/layers';

gsap.registerPlugin(ScrollTrigger);

type Props = {
  // Each layer links to `${hrefBase}#${id}`.
  hrefBase?: string;
  // Show the "Foundation" tag on the foundational energy layer.
  showFoundationTag?: boolean;
  className?: string;
};

// The signature visual: a tapered "cake" of five layers, widest at the
// foundational energy base and narrowing toward the applications layer at the
// top — warm (amber) at the bottom, cool (cyan) at the top. Layers reveal
// bottom-to-top on scroll; the energy base keeps a soft pulse.
export default function FiveLayerCake({
  hrefBase = '/the-cake',
  showFoundationTag = true,
  className = '',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const slabs = gsap.utils.toArray<HTMLElement>('.cake-layer');
      // Reveal from the base upward (DOM is top -> bottom, so reverse).
      slabs.reverse().forEach((slab, i) => {
        gsap.fromTo(
          slab,
          { opacity: 0, y: 36, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power3.out',
            delay: i * 0.09,
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={`relative w-full max-w-[820px] mx-auto ${className}`}>
      <div className="flex flex-col items-center gap-3">
        {layersTopDown.map((layer) => {
          const isEnergy = layer.id === 'energy';
          // Tapered width — energy (index 1) is widest, applications narrowest.
          const widthPct = 100 - (layer.index - 1) * 7;
          return (
            <Link
              key={layer.id}
              to={`${hrefBase}#${layer.id}`}
              className="cake-layer group relative block rounded-2xl border px-5 py-4 md:px-7 md:py-5 transition-transform duration-300 hover:-translate-y-0.5"
              style={{
                width: `${widthPct}%`,
                background: `linear-gradient(100deg, ${layer.color}26 0%, ${layer.color}0f 55%, rgba(8,16,30,0.55) 100%)`,
                borderColor: `${layer.color}38`,
                boxShadow: `inset 0 1px 0 ${layer.color}1f, 0 14px 44px -28px ${layer.color}`,
              }}
            >
              {/* hover glow */}
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ boxShadow: `0 0 46px -6px ${layer.glow}` }}
                aria-hidden
              />
              {/* persistent pulse for the energy foundation */}
              {isEnergy && (
                <div
                  className="cake-pulse pointer-events-none absolute -inset-x-2 -bottom-2 h-10 rounded-full blur-xl"
                  style={{ background: layer.glow }}
                  aria-hidden
                />
              )}

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 md:gap-4 min-w-0">
                  <span
                    className="font-mono text-[12px] mt-1 shrink-0"
                    style={{ color: layer.color }}
                  >
                    {String(layer.index).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-display text-[17px] md:text-[21px] font-bold text-[#E8EDF5]">
                        {layer.name}
                      </h3>
                      {isEnergy && showFoundationTag && (
                        <span
                          className="font-mono text-[10px] uppercase tracking-[0.1em] rounded-full px-2 py-0.5"
                          style={{ color: layer.color, backgroundColor: `${layer.color}24` }}
                        >
                          Foundation
                        </span>
                      )}
                    </div>
                    <p className="font-body text-[13px] md:text-[14px] text-[#8B9DB8] mt-1">
                      {layer.tagline}
                    </p>
                    {/* constraint reveals on hover (desktop) */}
                    <p className="font-body text-[12px] text-[#6B7F9C] mt-2 max-h-0 overflow-hidden transition-all duration-300 md:group-hover:max-h-16">
                      <span style={{ color: layer.color }}>Key constraint — </span>
                      {layer.constraint.label}
                    </p>
                  </div>
                </div>
                <div className="hidden sm:flex flex-col items-end gap-1 shrink-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5E78]">
                    Examples
                  </span>
                  <span className="font-mono text-[11px] text-[#8B9DB8] text-right max-w-[190px] leading-relaxed">
                    {layer.exampleTickers.slice(0, 5).join(' · ')}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5E78]">
        electrons&nbsp;→&nbsp;intelligence
      </p>
    </div>
  );
}
