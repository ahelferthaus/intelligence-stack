import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const insights = [
  'Single AI clusters require 100–500+ MW',
  'Grid interconnection queues: 2,000+ GW backlog',
  'Natural gas: 40–60% of new generation',
  'Nuclear restart potential: 5–10 GW',
  'Transmission investment needed: $300–600B',
];

function CountUp50() {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          const start = performance.now();
          const animate = (now: number) => {
            const p = Math.min((now - start) / 1500, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * 50));
            if (p < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref}>{val}</span>;
}

export default function EnergyPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.energy-left',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
      gsap.fromTo(
        '.energy-right',
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
      gsap.utils.toArray<HTMLElement>('.energy-bullet').forEach((bullet, i) => {
        gsap.fromTo(
          bullet,
          { opacity: 0, x: 20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="energy-preview" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Column - Video + Big Number */}
          <div className="energy-left w-full lg:w-[55%] relative opacity-0">
            <div className="relative rounded-2xl overflow-hidden">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto rounded-2xl"
                style={{ maxWidth: '90%' }}
              >
                <source src="/energy-flow-video.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-mono text-data-large text-[#FF6B35] text-[64px] md:text-[80px] font-bold drop-shadow-lg">
                  <CountUp50 /> GW
                </p>
                <p className="font-body text-body text-[#E8EDF5] mt-2 drop-shadow">
                  New generation needed by 2030
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Text */}
          <div className="energy-right w-full lg:w-[45%] opacity-0">
            <p className="font-mono text-overline uppercase text-[#FF6B35] mb-4">
              Section 04
            </p>
            <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
              AI's Energy Problem
            </h2>
            <p className="font-body text-body-large text-[#8B9DB8] mt-4">
              Data centers already consume 4% of US electricity. By 2030, that
              could reach 8–12%. The grid isn't ready. Natural gas, nuclear, and
              massive transmission upgrades are the only path forward.
            </p>

            <ul className="mt-8 space-y-4">
              {insights.map((insight) => (
                <li
                  key={insight}
                  className="energy-bullet flex items-start gap-3 opacity-0"
                >
                  <span className="w-2 h-2 rounded-full bg-[#FF6B35] mt-2 flex-shrink-0" />
                  <span className="font-body text-[#E8EDF5]">{insight}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/energy"
              className="inline-block mt-10 font-body text-[14px] font-medium text-[#FF6B35] border border-[#FF6B35]/40 px-8 py-3 rounded-lg hover:bg-[rgba(255,107,53,0.12)] hover:border-[#FF6B35] transition-all duration-200"
            >
              Explore the Energy Crisis
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
