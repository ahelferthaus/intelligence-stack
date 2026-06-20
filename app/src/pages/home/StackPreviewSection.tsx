import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const layers = [
  { name: 'Applications', color: '#00D4FF', companies: 'MSFT, GOOGL, META', desc: 'The AI interfaces and products billions of users interact with daily. From ChatGPT to Copilot — the application layer captures the most value.' },
  { name: 'Models', color: '#6366F1', companies: 'OpenAI, Anthropic, Gemini', desc: 'The foundation models and LLMs that power AI capabilities. Massive compute requirements drive infrastructure demand downstream.' },
  { name: 'Compute', color: '#00E5A0', companies: 'NVDA, AMD, AVGO', desc: 'GPUs, TPUs, and custom silicon that train and run AI models. The most concentrated and highest-margin layer of the stack.' },
  { name: 'Networking', color: '#FBBF24', companies: 'ANET, AVGO', desc: 'High-speed interconnects, 800G switches, and fiber optics that connect distributed compute clusters at blazing speeds.' },
  { name: 'Data Centers', color: '#A855F7', companies: 'DLR, EQIX', desc: 'The physical facilities housing millions of servers. Purpose-built AI data centers require 10–100x the power of traditional facilities.' },
  { name: 'Cooling', color: '#38BDF8', companies: 'VRT, TT, CARR', desc: 'Liquid cooling, HVAC systems, and thermal management. AI clusters generate enormous heat — cooling is mission-critical.' },
  { name: 'Power Distribution', color: '#F59E0B', companies: 'ETN, EMR', desc: 'Transformers, switchgear, and power distribution equipment that delivers clean electricity to sensitive electronics.' },
  { name: 'Power Generation', color: '#FF6B35', companies: 'CEG, VST, GEV', desc: 'Utilities and power generators providing the massive electricity needed. Natural gas, nuclear, and renewables all play a role.' },
  { name: 'Fuel / Raw Materials', color: '#F472B6', companies: 'EQT, KMI, FCX', desc: 'Natural gas pipelines, copper mining, and critical materials. The foundational commodities powering the entire stack.' },
];

export default function StackPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stack-bar').forEach((bar, i) => {
        gsap.fromTo(
          bar,
          { width: '0%', opacity: 0 },
          {
            width: '100%',
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.08,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="stack-preview" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[700px] mx-auto px-6">
        {/* Section Header */}
        <p className="font-mono text-overline uppercase text-[#00D4FF] mb-4">
          Section 02 — The Stack
        </p>
        <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
          Nine Layers. One Revolution.
        </h2>
        <p className="font-body text-body-large text-[#8B9DB8] mt-4 max-w-[640px]">
          From the AI applications you use to the fuel powering them — every layer
          represents billions in investment and trillions in opportunity.
        </p>

        {/* Stack Bars */}
        <div className="mt-16 space-y-2">
          {layers.map((layer) => (
            <Link
              key={layer.name}
              to="/the-stack"
              className="stack-bar group block relative h-[56px] rounded-lg overflow-hidden transition-all duration-300 hover:h-[72px]"
              style={{
                background: `linear-gradient(90deg, ${layer.color}20 0%, ${layer.color}08 100%)`,
                borderLeft: `3px solid ${layer.color}`,
              }}
            >
              <div className="absolute inset-0 flex items-center justify-between px-4">
                <span className="font-body text-[14px] font-semibold text-white">
                  {layer.name}
                </span>
                <span className="font-mono text-[11px] text-[#4A5E78]">
                  {layer.companies}
                </span>
              </div>
              {/* Tooltip on hover */}
              <div className="absolute right-0 top-0 h-full w-0 group-hover:w-[280px] transition-all duration-300 overflow-hidden bg-[#08101E]/95 backdrop-blur-sm border-l border-[rgba(0,212,255,0.15)] rounded-r-lg">
                <div className="p-3 min-w-[280px]">
                  <p className="font-body text-[12px] text-[#8B9DB8] leading-relaxed">
                    {layer.desc}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/the-stack"
            className="inline-block font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3 rounded-lg hover:bg-[rgba(0,212,255,0.12)] hover:border-[#00D4FF] transition-all duration-200"
          >
            Explore the Full Stack
          </Link>
        </div>
      </div>
    </section>
  );
}
