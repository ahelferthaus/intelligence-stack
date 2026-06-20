import { useRef, useEffect } from 'react';
import { FileText } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const downloads = [
  { name: 'Institutional Overview', format: 'PDF', desc: 'Comprehensive investment thesis' },
  { name: 'Advisor Guide', format: 'PDF', desc: 'Client conversation framework' },
  { name: 'Executive Summary', format: 'PDF', desc: 'One-page investment case' },
  { name: 'Client Presentation', format: 'PPTX', desc: 'Ready-to-use slide deck' },
  { name: 'Committee Handout', format: 'PDF', desc: 'Investment committee material' },
  { name: 'One-Page Infographic', format: 'PNG', desc: 'Shareable visual summary' },
];

export default function DownloadsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.download-card').forEach((card, i) => {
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
    <section ref={sectionRef} id="downloads" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Section Header */}
        <p className="font-mono text-overline uppercase text-[#00D4FF] mb-4">
          Resources
        </p>
        <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
          Download Center
        </h2>

        {/* Download Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-16">
          {downloads.map((item) => (
            <div
              key={item.name}
              className="download-card glass-card p-5 hover:-translate-y-1 hover:border-[rgba(0,212,255,0.2)] hover:shadow-card-glow transition-all duration-300 cursor-pointer opacity-0"
            >
              <FileText
                className="text-[#00D4FF] mb-4 group-hover:rotate-[5deg] transition-transform"
                size={28}
              />
              <h3 className="font-display text-heading-2 text-[#E8EDF5]">
                {item.name}
              </h3>
              <span className="inline-block mt-2 font-mono text-[11px] text-[#00D4FF] bg-[rgba(0,212,255,0.12)] px-3 py-1 rounded-full">
                {item.format}
              </span>
              <p className="font-body text-body-small text-[#8B9DB8] mt-3">
                {item.desc}
              </p>
              <button className="mt-4 font-body text-[14px] text-[#00D4FF] hover:underline flex items-center gap-1">
                Download →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
