import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { number: '$2.5T', label: 'Est. AI Infrastructure Investment Through 2030', trend: '+34% YoY', raw: 2.5, prefix: '$', suffix: 'T' },
  { number: '50', label: 'New Power Generation Needed (US)', trend: '3x current', raw: 50, prefix: '', suffix: ' GW' },
  { number: '$300B', label: 'Hyperscaler CapEx 2025E', trend: '+50% YoY', raw: 300, prefix: '$', suffix: 'B' },
  { number: '12%', label: 'Projected Data Center Share of US Grid by 2030', trend: 'From 4%', raw: 12, prefix: '', suffix: '%' },
  { number: '$200M', label: 'Cost per EUV Lithography Machine', trend: '—', raw: 200, prefix: '$', suffix: 'M' },
  { number: '3–5x', label: 'Every $1 GPU Creates Downstream Demand', trend: 'Multiplier', raw: 4, prefix: '', suffix: 'x' },
];

const facts = [
  'A single H100 GPU draws 700W — more than a typical microwave.',
  '100,000 GPU clusters require 70–150 MW of power.',
  'Grid interconnection queues exceed 2,000 GW nationally.',
  "TSMC's CoWoS packaging capacity is doubling every year.",
];

function CountUp({ target, prefix, suffix, duration = 1.5 }: {
  target: number; prefix: string; suffix: string; duration?: number;
}) {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = (now - start) / 1000;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCurrent(eased * target);
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  const display = target >= 100
    ? Math.round(current).toString()
    : target >= 10
    ? Math.round(current).toString()
    : current.toFixed(1);

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}

export default function ByTheNumbersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [factIdx, setFactIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFactIdx((prev) => (prev + 1) % facts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stat-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.12,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="by-the-numbers" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <p className="font-mono text-overline uppercase text-[#00D4FF] mb-4">
          The Scale
        </p>
        <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
          By The Numbers
        </h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="stat-card glass-card p-6 text-left hover:-translate-y-1 hover:border-[rgba(0,212,255,0.2)] hover:shadow-card-glow transition-all duration-300 opacity-0"
            >
              <p className="font-mono text-data-large text-[#00D4FF]">
                <CountUp
                  target={stat.raw}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="font-body text-body-small text-[#8B9DB8] mt-2">
                {stat.label}
              </p>
              {stat.trend !== '—' && (
                <p className="font-mono text-caption text-[#22C55E] mt-2 flex items-center gap-1">
                  <span>↑</span> {stat.trend}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Did You Know Rotator */}
        <div className="mt-16 text-center">
          <p className="font-mono text-overline uppercase text-[#4A5E78] mb-3">
            Did You Know?
          </p>
          <p
            key={factIdx}
            className="font-body text-body-large text-[#8B9DB8] transition-opacity duration-500"
          >
            {facts[factIdx]}
          </p>
        </div>
      </div>
    </section>
  );
}
