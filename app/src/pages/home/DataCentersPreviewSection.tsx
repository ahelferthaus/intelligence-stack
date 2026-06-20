import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const miniStats = [
  { value: '$200B', label: 'Hyperscaler CapEx 2024', sub: 'Google, Microsoft, Meta, Amazon' },
  { value: '$250–300B', label: 'Hyperscaler CapEx 2025E', sub: '+25–50% year-over-year' },
  { value: '#1', label: 'Northern Virginia', sub: 'Largest data center market globally' },
  { value: '15+', label: 'Power-Constrained Markets', sub: 'Markets seeing premium pricing' },
];

export default function DataCentersPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax on hero image
      if (heroRef.current) {
        gsap.to(heroRef.current, {
          yPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.dc-stat-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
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
    <section ref={sectionRef} id="data-centers-preview" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header */}
        <p className="font-mono text-overline uppercase text-[#A855F7] mb-4">
          Section 05
        </p>
        <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
          The Data Center Explosion
        </h2>

        {/* Hero Visual */}
        <div className="mt-12 relative h-[60vh] md:h-[80vh] rounded-2xl overflow-hidden">
          <div ref={heroRef} className="absolute inset-0 -top-[10%] -bottom-[10%]">
            <img
              src="/data-center-interior.png"
              alt="Data center interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 hero-glow" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040B14]/80 to-transparent" />

          {/* Overlay Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="font-mono text-data-large text-[#E8EDF5] text-[48px] md:text-[64px]">
              $50B+
            </p>
            <p className="font-body text-body-large text-[#E8EDF5] mt-2">
              Annual US construction by 2026
            </p>
            <p className="font-body text-body text-[#8B9DB8] mt-4 max-w-[600px]">
              Data center construction is becoming one of the largest infrastructure
              categories in the world.
            </p>
          </div>
        </div>

        {/* Mini Infographic Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {miniStats.map((stat) => (
            <div
              key={stat.label}
              className="dc-stat-card glass-card p-5 text-center hover:-translate-y-1 hover:border-[rgba(168,85,247,0.3)] transition-all duration-300 opacity-0"
            >
              <p className="font-mono text-data-large text-[#A855F7] text-[28px]">
                {stat.value}
              </p>
              <p className="font-body text-[14px] font-semibold text-[#E8EDF5] mt-2">
                {stat.label}
              </p>
              <p className="font-body text-body-small text-[#8B9DB8] mt-1">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/data-centers"
            className="inline-block font-body text-[14px] font-medium text-[#A855F7] border border-[#A855F7]/40 px-8 py-3 rounded-lg hover:bg-[rgba(168,85,247,0.12)] hover:border-[#A855F7] transition-all duration-200"
          >
            View Global Data Center Map
          </Link>
        </div>
      </div>
    </section>
  );
}
