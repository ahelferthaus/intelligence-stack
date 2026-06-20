import { useRef, useEffect, useState } from 'react';
import {
  Zap, Cpu, Droplets, Network, Factory, ArrowUpRight,
  HardHat, Database, Flame
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const infrastructureCards = [
  { icon: Zap, label: 'Electricity', stat: '8–12% of US grid by 2030' },
  { icon: Cpu, label: 'Semiconductors', stat: '$300–400B TAM by 2027' },
  { icon: Droplets, label: 'Cooling', stat: '100MW clusters need rivers of coolant' },
  { icon: Network, label: 'Networking', stat: '800G switches, fiber everywhere' },
  { icon: Factory, label: 'Power Generation', stat: '50 GW new capacity needed' },
  { icon: ArrowUpRight, label: 'Transmission', stat: '$300–600B investment needed' },
  { icon: HardHat, label: 'Construction', stat: '$50B+ annual spend' },
  { icon: Database, label: 'Data Centers', stat: '4% → 12% of US electricity' },
  { icon: Flame, label: 'Natural Gas', stat: '40–60% of new generation' },
];

export default function AIIsPhysicalSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '250vh',
        pin: true,
        scrub: 1,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '250vh',
          scrub: 1,
        },
      });

      tl.fromTo('.aiphysical-overline', { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 0)
        .fromTo('.aiphysical-headline', { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 0.02)
        .fromTo('.aiphysical-desc', { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 0.04)
        .fromTo(
          '.infra-card',
          { opacity: 0, scale: 0.8, rotateX: 15 },
          { opacity: 1, scale: 1, rotateX: 0, stagger: 0.02, ease: 'power2.out' },
          0.08
        )
        .to('.infra-card', { opacity: 0.3, duration: 0.1 }, 0.4)
        .to('.infra-card', { opacity: 1, duration: 0.1 }, 0.5)
        .fromTo('.typewriter-text', { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, 0.6)
        .to('.typewriter-text', { opacity: 0 }, 0.85)
        .fromTo('.typewriter-text-2', { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, 0.88);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai-is-physical"
      className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center py-24 overflow-hidden"
    >
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-[1000px] mx-auto px-6 text-center">
        {/* Section Header */}
        <p className="aiphysical-overline font-mono text-overline uppercase text-[#00D4FF] mb-4 opacity-0">
          Section 01
        </p>
        <h2 className="aiphysical-headline font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5] opacity-0">
          AI Is Physical
        </h2>
        <p className="aiphysical-desc font-body text-body-large text-[#8B9DB8] mt-4 max-w-[640px] mx-auto opacity-0">
          People think AI is software. Actually, AI is the largest infrastructure
          buildout in modern history.
        </p>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-16">
          {infrastructureCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className={`infra-card glass-card p-6 text-left transition-all duration-300 cursor-pointer opacity-0 ${
                  hoveredIdx !== null && hoveredIdx !== i
                    ? 'opacity-30'
                    : hoveredIdx === i
                    ? 'border-[rgba(0,212,255,0.2)] -translate-y-1 shadow-card-glow'
                    : ''
                }`}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                <Icon
                  className={`text-[#00D4FF] mb-3 transition-transform duration-300 ${
                    hoveredIdx === i ? 'scale-110' : ''
                  }`}
                  size={40}
                />
                <h3 className="font-display text-heading-2 text-[#E8EDF5]">
                  {card.label}
                </h3>
                <p
                  className={`font-mono text-data mt-2 transition-colors duration-300 ${
                    hoveredIdx === i ? 'text-[#00D4FF]' : 'text-[#4A5E78]'
                  }`}
                >
                  {card.stat}
                </p>
              </div>
            );
          })}
        </div>

        {/* Typewriter text overlays */}
        <div className="mt-12 min-h-[80px] flex items-center justify-center">
          <p className="typewriter-text font-display text-[24px] md:text-display-2 text-[#E8EDF5] text-center opacity-0">
            "Most people think AI lives in the cloud"
          </p>
          <p className="typewriter-text-2 font-display text-[24px] md:text-display-2 text-[#00D4FF] text-center opacity-0 absolute">
            "It lives in power plants, factories, and miles of cable"
          </p>
        </div>
      </div>
    </section>
  );
}
