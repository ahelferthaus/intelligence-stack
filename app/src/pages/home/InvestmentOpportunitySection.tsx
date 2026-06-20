import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const downstreamCards = [
  { category: 'Power', example: 'CEG, VST, NRG', color: '#FF6B35' },
  { category: 'Steel', example: 'Nucor, Steel Dynamics', color: '#94A3B8' },
  { category: 'Copper', example: 'FCX, SCCO', color: '#F59E0B' },
  { category: 'Construction', example: 'PWR, CAT', color: '#A855F7' },
  { category: 'HVAC', example: 'TT, CARR, VRT', color: '#38BDF8' },
  { category: 'Semi Equipment', example: 'AMAT, LRCX, ASML', color: '#00E5A0' },
  { category: 'Utilities', example: 'ETN, EMR', color: '#FBBF24' },
  { category: 'Pipelines', example: 'KMI, WMB', color: '#F472B6' },
  { category: 'Water', example: 'ECL', color: '#00D4FF' },
];

export default function InvestmentOpportunitySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Animate SVG paths
      gsap.utils.toArray<SVGPathElement>('.sankey-path').forEach((path, i) => {
        const length = path.getTotalLength ? path.getTotalLength() : 1000;
        gsap.fromTo(
          path,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            duration: 2,
            delay: i * 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.downstream-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="investment-opportunity" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <p className="font-mono text-overline uppercase text-[#00D4FF] mb-4">
          Section 06
        </p>
        <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
          Every AI Dollar Creates Demand Elsewhere
        </h2>

        {/* Sankey SVG */}
        <div className="mt-16 relative">
          <svg viewBox="0 0 800 300" className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
            {/* Source node */}
            <rect x="20" y="100" width="120" height="100" rx="8" fill="rgba(0,212,255,0.2)" stroke="#00D4FF" strokeWidth="1.5" />
            <text x="80" y="140" textAnchor="middle" fill="#E8EDF5" fontSize="13" fontWeight="600" fontFamily="Inter">AI Investment</text>
            <text x="80" y="160" textAnchor="middle" fill="#00D4FF" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono">$1</text>

            {/* Paths from source */}
            <path className="sankey-path" d="M 140 120 Q 220 120 280 90" fill="none" stroke="#00D4FF" strokeWidth="20" strokeLinecap="round" opacity="0.6" />
            <path className="sankey-path" d="M 140 150 Q 220 150 280 150" fill="none" stroke="#00E5A0" strokeWidth="18" strokeLinecap="round" opacity="0.6" />
            <path className="sankey-path" d="M 140 180 Q 220 180 280 210" fill="none" stroke="#FF6B35" strokeWidth="22" strokeLinecap="round" opacity="0.6" />

            {/* Middle nodes */}
            <rect x="280" y="60" width="120" height="60" rx="8" fill="rgba(0,212,255,0.15)" stroke="#00D4FF" strokeWidth="1" />
            <text x="340" y="85" textAnchor="middle" fill="#E8EDF5" fontSize="11" fontWeight="600">GPU</text>
            <text x="340" y="100" textAnchor="middle" fill="#00D4FF" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">$0.30</text>

            <rect x="280" y="120" width="120" height="60" rx="8" fill="rgba(0,229,160,0.15)" stroke="#00E5A0" strokeWidth="1" />
            <text x="340" y="145" textAnchor="middle" fill="#E8EDF5" fontSize="11" fontWeight="600">Server</text>
            <text x="340" y="160" textAnchor="middle" fill="#00E5A0" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">$0.20</text>

            <rect x="280" y="180" width="120" height="60" rx="8" fill="rgba(255,107,53,0.15)" stroke="#FF6B35" strokeWidth="1" />
            <text x="340" y="205" textAnchor="middle" fill="#E8EDF5" fontSize="11" fontWeight="600">Data Center</text>
            <text x="340" y="220" textAnchor="middle" fill="#FF6B35" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">$0.35</text>

            {/* Paths to destination */}
            <path className="sankey-path" d="M 400 90 Q 480 90 540 70" fill="none" stroke="#00D4FF" strokeWidth="14" strokeLinecap="round" opacity="0.5" />
            <path className="sankey-path" d="M 400 90 Q 480 110 540 130" fill="none" stroke="#FBBF24" strokeWidth="10" strokeLinecap="round" opacity="0.5" />

            <path className="sankey-path" d="M 400 150 Q 480 140 540 130" fill="none" stroke="#00E5A0" strokeWidth="12" strokeLinecap="round" opacity="0.5" />
            <path className="sankey-path" d="M 400 150 Q 480 170 540 190" fill="none" stroke="#38BDF8" strokeWidth="10" strokeLinecap="round" opacity="0.5" />

            <path className="sankey-path" d="M 400 210 Q 480 200 540 190" fill="none" stroke="#FF6B35" strokeWidth="18" strokeLinecap="round" opacity="0.5" />
            <path className="sankey-path" d="M 400 210 Q 480 240 540 250" fill="none" stroke="#F472B6" strokeWidth="12" strokeLinecap="round" opacity="0.5" />

            {/* Destination nodes */}
            <rect x="540" y="40" width="120" height="60" rx="8" fill="rgba(0,212,255,0.15)" stroke="#00D4FF" strokeWidth="1" />
            <text x="600" y="65" textAnchor="middle" fill="#E8EDF5" fontSize="11" fontWeight="600">Networking</text>
            <text x="600" y="80" textAnchor="middle" fill="#00D4FF" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">$0.15</text>

            <rect x="540" y="100" width="120" height="60" rx="8" fill="rgba(0,229,160,0.15)" stroke="#00E5A0" strokeWidth="1" />
            <text x="600" y="125" textAnchor="middle" fill="#E8EDF5" fontSize="11" fontWeight="600">Power/Cooling</text>
            <text x="600" y="140" textAnchor="middle" fill="#00E5A0" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">$0.40</text>

            <rect x="540" y="160" width="120" height="60" rx="8" fill="rgba(255,107,53,0.15)" stroke="#FF6B35" strokeWidth="1" />
            <text x="600" y="185" textAnchor="middle" fill="#E8EDF5" fontSize="11" fontWeight="600">Energy/Fuel</text>
            <text x="600" y="200" textAnchor="middle" fill="#FF6B35" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">$0.60</text>

            <rect x="540" y="220" width="120" height="60" rx="8" fill="rgba(244,114,182,0.15)" stroke="#F472B6" strokeWidth="1" />
            <text x="600" y="245" textAnchor="middle" fill="#E8EDF5" fontSize="11" fontWeight="600">Materials</text>
            <text x="600" y="260" textAnchor="middle" fill="#F472B6" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">$0.20</text>
          </svg>
        </div>

        {/* Second-Order Effects Grid */}
        <div className="mt-16">
          <p className="font-display text-heading-1 text-[#E8EDF5] mb-8">
            Second-Order Beneficiaries
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {downstreamCards.map((card) => (
              <div
                key={card.category}
                className="downstream-card glass-card p-4 hover:-translate-y-1 transition-all duration-300 opacity-0"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: card.color }}
                  />
                  <span className="font-body text-[14px] font-semibold text-[#E8EDF5]">
                    {card.category}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#8B9DB8]">
                  {card.example}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/investment"
            className="inline-block font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3 rounded-lg hover:bg-[rgba(0,212,255,0.12)] hover:border-[#00D4FF] transition-all duration-200"
          >
            Dive Deeper into the Opportunity
          </Link>
        </div>
      </div>
    </section>
  );
}
