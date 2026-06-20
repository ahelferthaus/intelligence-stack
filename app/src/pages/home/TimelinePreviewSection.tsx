import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const timelineNodes = [
  { year: '2010', label: 'Cloud Computing', desc: 'AWS, Azure, GCP birth the modern data center', img: '/timeline-2010.png' },
  { year: '2020', label: 'Foundation Models', desc: 'GPT-3, TPU v4 — AI scales dramatically', img: '/timeline-2020.png' },
  { year: '2023', label: 'Generative AI', desc: 'ChatGPT ignites the infrastructure scramble', img: '/chip-abstract.png' },
  { year: '2025', label: 'Inference at Scale', desc: 'Agentic AI requires 10–100x compute', img: '/data-center-interior.png' },
  { year: '2027', label: 'Physical AI', desc: 'Robotics, factories, autonomous systems', img: '/construction-aerial.png' },
  { year: '2030+', label: 'Full Integration', desc: 'Massive infrastructure, ubiquitous AI', img: '/timeline-2030.png' },
];

export default function TimelinePreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Animate the progress line
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 80%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.timeline-node').forEach((node, i) => {
        gsap.fromTo(
          node,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.15,
            ease: 'back.out(1.7)',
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
    <section ref={sectionRef} id="timeline-preview" className="relative w-full py-24">
      <div className="section-divider mb-24" />
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header */}
        <p className="font-mono text-overline uppercase text-[#00D4FF] mb-4">
          Section 07 — The Journey
        </p>
        <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
          From Cloud to Physical AI
        </h2>

        {/* Timeline */}
        <div className="mt-20 relative">
          {/* Horizontal line (desktop) */}
          <div className="hidden md:block absolute top-[60px] left-0 right-0 h-[2px] bg-[rgba(0,212,255,0.15)]">
            <div
              ref={lineRef}
              className="h-full bg-[#00D4FF] origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Nodes */}
          <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-4">
            {timelineNodes.map((node) => (
              <div
                key={node.year}
                className="timeline-node flex flex-row md:flex-col items-center gap-4 md:gap-6 opacity-0 w-full md:w-auto"
              >
                {/* Circle */}
                <div className="relative flex-shrink-0">
                  <div className="w-4 h-4 rounded-full bg-[#00D4FF] shadow-accent-glow" />
                </div>

                {/* Content */}
                <div className="flex-1 md:text-center">
                  <p className="font-mono text-data text-[#00D4FF]">{node.year}</p>
                  <p className="font-display text-heading-2 text-[#E8EDF5] mt-1">
                    {node.label}
                  </p>
                  <p className="font-body text-body-small text-[#8B9DB8] mt-1 max-w-[160px] md:mx-auto">
                    {node.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            to="/timeline"
            className="inline-block font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3 rounded-lg hover:bg-[rgba(0,212,255,0.12)] hover:border-[#00D4FF] transition-all duration-200"
          >
            View Full Timeline
          </Link>
        </div>
      </div>
    </section>
  );
}
