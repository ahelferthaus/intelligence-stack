import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const allocationData = [
  { label: 'Semiconductors', value: 28, color: '#00E5A0' },
  { label: 'Power & Electrical', value: 23, color: '#FF6B35' },
  { label: 'Hardware/Servers', value: 17, color: '#FBBF24' },
  { label: 'Energy/Utilities', value: 17, color: '#F59E0B' },
  { label: 'Materials/Industrials', value: 10, color: '#F472B6' },
  { label: 'Networking', value: 5, color: '#38BDF8' },
];

const characteristics = [
  'Diversified across 9 infrastructure layers',
  'Equal-weighted to avoid concentration risk',
  'Quarterly rebalancing',
  'Institutional-grade portfolio construction',
];

function DonutChart() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const size = 320;
  const strokeWidth = 40;
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  let currentOffset = 0;
  const gap = 4;
  const segments = allocationData.map((segment, idx) => {
    const segmentLength = Math.max((segment.value / 100) * circumference - gap, 0);
    const offset = currentOffset;
    currentOffset += segmentLength + gap;
    return {
      ...segment,
      offset,
      length: segmentLength,
      index: idx,
    };
  });

  useEffect(() => {
    if (!svgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<SVGCircleElement>('.donut-segment').forEach((seg, idx) => {
        const data = segments[idx];
        gsap.fromTo(
          seg,
          { strokeDashoffset: circumference - data.offset },
          {
            strokeDashoffset: circumference - data.offset - data.length,
            duration: 1,
            delay: idx * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: svgRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, svgRef);

    return () => ctx.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      <svg
        ref={svgRef}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={strokeWidth}
        />
        {/* Segments */}
        {segments.map((seg) => (
          <circle
            key={seg.label}
            className="donut-segment"
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={hoveredIdx === seg.index ? strokeWidth + 8 : strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - seg.offset}
            style={{
              transition: 'stroke-width 0.3s ease',
            }}
            onMouseEnter={() => setHoveredIdx(seg.index)}
            onMouseLeave={() => setHoveredIdx(null)}
          />
        ))}
      </svg>
      {/* Center Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="font-display text-[24px] font-bold text-[#E8EDF5]">
          PWRX
        </span>
        {hoveredIdx !== null && (
          <span className="font-mono text-[12px] text-[#8B9DB8] mt-1 transition-opacity">
            {allocationData[hoveredIdx].label}: {allocationData[hoveredIdx].value}%
          </span>
        )}
      </div>
    </div>
  );
}

export default function WhyPWRXSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-left',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
      gsap.fromTo(
        '.why-right',
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why-pwrx" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Column */}
          <div className="why-left w-full lg:w-1/2 opacity-0">
            <p className="font-mono text-overline uppercase text-[#00D4FF] mb-4">
              PWRX ETF
            </p>
            <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
              Invest in the Physical Layer of AI
            </h2>
            <p className="font-body text-body-large text-[#8B9DB8] mt-6">
              PWRX provides diversified exposure to the companies enabling AI's
              physical infrastructure — from the semiconductors powering models to
              the utilities generating electricity. This is a decade-long supercycle.
              PWRX is designed to capture it.
            </p>

            <ul className="mt-8 space-y-4">
              {characteristics.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-[#00D4FF] mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="font-body text-[#E8EDF5]">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/about-pwrx"
                className="accent-sweep text-white font-body text-[14px] font-semibold px-8 py-3.5 rounded-lg hover:scale-[1.03] hover:brightness-110 transition-all duration-200 uppercase tracking-[0.08em] text-center"
              >
                Learn About PWRX
              </Link>
              <a
                href="#downloads"
                className="font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3.5 rounded-lg hover:bg-[rgba(0,212,255,0.12)] hover:border-[#00D4FF] transition-all duration-200 text-center"
              >
                Download Fact Sheet
              </a>
            </div>
          </div>

          {/* Right Column - Donut Chart */}
          <div className="why-right w-full lg:w-1/2 flex items-center justify-center opacity-0">
            <DonutChart />
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-16 text-center font-body text-body-small text-[#4A5E78] max-w-[600px] mx-auto">
          For educational purposes only. Not investment advice. Past performance
          does not guarantee future results.
        </p>
      </div>
    </section>
  );
}
