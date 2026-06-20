import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const tabs = ['Semiconductors', 'Power & Grid', 'Hardware', 'Energy', 'Materials'];

const companiesByTab: Record<string, { ticker: string; name: string; role: string; mktCap: string; desc: string }[]> = {
  Semiconductors: [
    { ticker: 'NVDA', name: 'NVIDIA', role: 'AI GPU Monopoly', mktCap: '$3.2T', desc: 'Dominant AI chip designer with 80%+ market share in training accelerators.' },
    { ticker: 'AMD', name: 'AMD', role: 'GPU Competitor', mktCap: '$312B', desc: 'Emerging challenger in AI accelerators with MI300X series.' },
    { ticker: 'AVGO', name: 'Broadcom', role: 'Custom Silicon', mktCap: '$890B', desc: 'Custom AI chip designer for hyperscalers (Google TPU, Meta MTIA).' },
    { ticker: 'TSM', name: 'TSMC', role: 'Foundry King', mktCap: '$920B', desc: 'Manufactures 90%+ of advanced AI chips. CoWoS bottleneck.' },
    { ticker: 'ASML', name: 'ASML', role: 'EUV Lithography', mktCap: '$380B', desc: 'Sole supplier of EUV machines — irreplaceable monopoly.' },
    { ticker: 'AMAT', name: 'Applied Materials', role: 'Equipment', mktCap: '$185B', desc: 'Leading semiconductor equipment provider for fabs worldwide.' },
  ],
  'Power & Grid': [
    { ticker: 'VRT', name: 'Vertiv', role: 'Power & Cooling', mktCap: '$52B', desc: 'Critical power and thermal management for data centers.' },
    { ticker: 'ETN', name: 'Eaton', role: 'Electrical', mktCap: '$148B', desc: 'Power distribution and electrical components for data centers.' },
    { ticker: 'PWR', name: 'Quanta Services', role: 'Grid Construction', mktCap: '$42B', desc: 'Largest grid infrastructure contractor in North America.' },
    { ticker: 'GEV', name: 'GE Vernova', role: 'Power Generation', mktCap: '$52B', desc: 'Gas turbines and grid solutions for power-hungry AI loads.' },
    { ticker: 'EMR', name: 'Emerson', role: 'Automation', mktCap: '$68B', desc: 'Process automation and climate technologies for facilities.' },
    { ticker: 'CEG', name: 'Constellation', role: 'Nuclear Power', mktCap: '$82B', desc: 'Largest nuclear fleet in the US — powering AI data centers.' },
  ],
  Hardware: [
    { ticker: 'SMCI', name: 'Super Micro', role: 'AI Servers', mktCap: '$62B', desc: 'Leading AI server platform with liquid cooling integration.' },
    { ticker: 'DELL', name: 'Dell', role: 'Enterprise Servers', mktCap: '$98B', desc: 'Major AI server vendor with growing data center business.' },
    { ticker: 'HPE', name: 'Hewlett Packard', role: 'Servers', mktCap: '$24B', desc: 'Enterprise server and edge computing infrastructure.' },
    { ticker: 'ANET', name: 'Arista', role: 'Networking', mktCap: '$118B', desc: 'High-speed data center networking for AI clusters.' },
    { ticker: 'GLW', name: 'Corning', role: 'Fiber Optic', mktCap: '$42B', desc: 'Optical fiber and connectivity for data center networks.' },
    { ticker: 'APH', name: 'Amphenol', role: 'Connectors', mktCap: '$88B', desc: 'Electrical and fiber optic connectors for AI infrastructure.' },
  ],
  Energy: [
    { ticker: 'EQT', name: 'EQT Corp', role: 'Natural Gas', mktCap: '$16B', desc: 'Largest US natural gas producer — fueling AI power plants.' },
    { ticker: 'KMI', name: 'Kinder Morgan', role: 'Pipelines', mktCap: '$62B', desc: 'Largest natural gas pipeline network in North America.' },
    { ticker: 'WMB', name: 'Williams', role: 'Gas Infrastructure', mktCap: '$62B', desc: 'Natural gas gathering, processing, and transportation.' },
    { ticker: 'LNG', name: 'Cheniere', role: 'LNG Export', mktCap: '$62B', desc: 'US LNG export terminal operator serving global demand.' },
    { ticker: 'VST', name: 'Vistra', role: 'Power Generation', mktCap: '$42B', desc: 'Power generation with growing data center partnerships.' },
    { ticker: 'NRG', name: 'NRG Energy', role: 'Retail Power', mktCap: '$18B', desc: 'Electricity generation and retail power provider.' },
  ],
  Materials: [
    { ticker: 'FCX', name: 'Freeport-McMoRan', role: 'Copper Mining', mktCap: '$82B', desc: 'World\'s largest publicly traded copper producer.' },
    { ticker: 'SCCO', name: 'Southern Copper', role: 'Copper', mktCap: '$102B', desc: 'Major copper mining operations in Peru and Mexico.' },
    { ticker: 'CAT', name: 'Caterpillar', role: 'Construction', mktCap: '$198B', desc: 'Heavy equipment for data center and energy construction.' },
    { ticker: 'TT', name: 'Trane Technologies', role: 'HVAC', mktCap: '$88B', desc: 'Climate control solutions including data center cooling.' },
    { ticker: 'CARR', name: 'Carrier', role: 'HVAC/Cooling', mktCap: '$62B', desc: 'Fire, security, and HVAC systems for critical facilities.' },
    { ticker: 'ECL', name: 'Ecolab', role: 'Water Treatment', mktCap: '$72B', desc: 'Water treatment and hygiene for cooling systems.' },
  ],
};

export default function CompaniesPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('Semiconductors');

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.companies-tab',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const companies = companiesByTab[activeTab] || [];

  return (
    <section ref={sectionRef} id="companies-preview" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <p className="font-mono text-overline uppercase text-[#00D4FF] mb-4">
          Section 03 — The Players
        </p>
        <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
          The Companies Powering AI
        </h2>
        <p className="font-body text-body-large text-[#8B9DB8] mt-4 max-w-[640px]">
          From chip designers to power generators, a diverse ecosystem of companies
          is building the physical foundation of artificial intelligence.
        </p>

        {/* Tabs */}
        <div className="companies-tab flex flex-wrap items-center justify-center gap-6 mt-12 opacity-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-mono text-[12px] uppercase tracking-[0.08em] pb-2 transition-all duration-200 border-b-2 ${
                activeTab === tab
                  ? 'text-[#00D4FF] border-[#00D4FF]'
                  : 'text-[#8B9DB8] border-transparent hover:text-[#E8EDF5]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Company Cards Row */}
        <div className="mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {companies.map((company) => (
            <div
              key={company.ticker}
              className="company-card flex-shrink-0 w-[280px] h-[340px] glass-card p-5 flex flex-col hover:-translate-y-1 hover:border-[rgba(0,212,255,0.2)] hover:shadow-card-glow transition-all duration-300 snap-start"
            >
              <span className="inline-block self-start font-mono text-[12px] text-[#00D4FF] bg-[rgba(0,212,255,0.12)] px-3 py-1 rounded-full mb-4">
                {company.ticker}
              </span>
              <h3 className="font-display text-heading-1 text-[#E8EDF5]">
                {company.name}
              </h3>
              <p className="font-body text-body-small text-[#8B9DB8] mt-1 line-clamp-2">
                {company.role}
              </p>
              <p className="font-mono text-data-large text-[rgba(0,212,255,0.3)] mt-3">
                {company.mktCap}
              </p>
              <p className="font-body text-body-small text-[#4A5E78] mt-3 line-clamp-3 flex-1">
                {company.desc}
              </p>
              <Link
                to="/companies"
                className="font-body text-[14px] text-[#00D4FF] mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 hover:underline"
              >
                View Profile →
              </Link>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/companies"
            className="inline-block font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3 rounded-lg hover:bg-[rgba(0,212,255,0.12)] hover:border-[#00D4FF] transition-all duration-200"
          >
            View All Companies
          </Link>
        </div>
      </div>
    </section>
  );
}
