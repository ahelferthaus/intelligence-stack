import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Cpu, ArrowUpRight, Database, Droplets, Mountain } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const themes = [
  {
    name: 'Power & Generation',
    color: '#FF6B35',
    icon: Zap,
    stat: '50 GW needed',
    desc: 'New power generation capacity required to fuel AI data centers through 2030. Natural gas, nuclear, and renewables.',
  },
  {
    name: 'Semiconductors',
    color: '#00E5A0',
    icon: Cpu,
    stat: '$400B TAM',
    desc: 'From GPUs to custom AI silicon, the semiconductor layer captures the highest margins and most concentrated value.',
  },
  {
    name: 'Grid Infrastructure',
    color: '#F59E0B',
    icon: ArrowUpRight,
    stat: '$600B investment',
    desc: 'Transformers, switchgear, transmission lines — the electrical grid needs the largest upgrade in a century.',
  },
  {
    name: 'Data Centers',
    color: '#A855F7',
    icon: Database,
    stat: '8–12% of grid',
    desc: 'Hyperscale facilities consuming ever-greater portions of national electricity supply. Buildouts accelerating.',
  },
  {
    name: 'Cooling & HVAC',
    color: '#38BDF8',
    icon: Droplets,
    stat: 'Liquid cooling boom',
    desc: 'Traditional air cooling hits limits. Liquid cooling and advanced thermal management becoming essential.',
  },
  {
    name: 'Materials & Mining',
    color: '#F472B6',
    icon: Mountain,
    stat: 'Copper supercycle',
    desc: 'Electrification demands unprecedented copper, steel, and critical minerals for infrastructure buildout.',
  },
];

export default function InvestmentThemesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.theme-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.1,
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
    <section ref={sectionRef} id="investment-themes" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <p className="font-mono text-overline uppercase text-[#00D4FF] mb-4">
          Section 08
        </p>
        <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
          Investment Themes
        </h2>

        {/* Theme Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {themes.map((theme) => {
            const Icon = theme.icon;
            return (
              <div
                key={theme.name}
                className="theme-card glass-card p-6 h-[280px] flex flex-col hover:-translate-y-1 transition-all duration-300 opacity-0"
                style={{
                  borderColor: `${theme.color}15`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${theme.color}40`;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px ${theme.color}20`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${theme.color}15`;
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                <Icon
                  className="transition-transform duration-300 group-hover:scale-110"
                  size={32}
                  style={{ color: theme.color }}
                />
                <h3 className="font-display text-heading-1 text-[#E8EDF5] mt-4">
                  {theme.name}
                </h3>
                <p
                  className="font-mono text-data-large mt-2"
                  style={{ color: `${theme.color}40` }}
                >
                  {theme.stat}
                </p>
                <p className="font-body text-body-small text-[#8B9DB8] mt-2 line-clamp-3 flex-1">
                  {theme.desc}
                </p>
                <Link
                  to="/themes"
                  className="font-body text-[14px] mt-4 flex items-center gap-1 hover:underline"
                  style={{ color: theme.color }}
                >
                  Learn More →
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/themes"
            className="inline-block font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3 rounded-lg hover:bg-[rgba(0,212,255,0.12)] hover:border-[#00D4FF] transition-all duration-200"
          >
            Explore All Themes
          </Link>
        </div>
      </div>
    </section>
  );
}
