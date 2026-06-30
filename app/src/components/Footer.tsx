import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { DISCLAIMERS } from '@/data/disclaimers';

const exploreLinks = [
  { label: 'The Cake', path: '/the-cake' },
  { label: 'AI Transformation', path: '/ai-transformation' },
  { label: 'Thematic Framework', path: '/thematic-framework' },
  { label: 'Companies', path: '/companies' },
];

const learnLinks = [
  { label: 'What is thematic investing?', path: '/thematic-framework' },
  { label: 'The case for a thematic allocation', path: '/thematic-case' },
  { label: 'Methodology', path: '/methodology' },
  { label: 'Timeline', path: '/timeline' },
  { label: 'Why energy is the foundation', path: '/energy-foundation' },
];

const legalLinks = [{ label: 'Disclosures', path: '/disclosures' }];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="w-full bg-[#0C1628] border-t border-[rgba(0,212,255,0.08)]">
      <div
        className={`max-w-[1280px] mx-auto px-6 py-16 transition-all duration-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="font-display text-[18px] font-bold tracking-tight">
              <span className="text-[#E8EDF5]">The </span>
              <span className="text-[#00D4FF]">Intelligence Stack</span>
            </Link>
            <p className="mt-3 font-body text-[14px] text-[#8B9DB8] leading-relaxed">
              From electrons to intelligence
            </p>
            <p className="mt-3 font-body text-[14px] text-[#4A5E78] leading-relaxed max-w-[280px]">
              An educational guide to the AI transformation, organized around a five-layer view of
              the AI value chain.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#E8EDF5] mb-4">
              Explore
            </h4>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-[14px] text-[#8B9DB8] hover:text-[#00D4FF] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h4 className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#E8EDF5] mb-4">
              Learn
            </h4>
            <ul className="space-y-3">
              {learnLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="font-body text-[14px] text-[#8B9DB8] hover:text-[#00D4FF] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#E8EDF5] mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="font-body text-[14px] text-[#8B9DB8] hover:text-[#00D4FF] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Compliance footer — persistent site-wide disclaimer */}
        <div className="mt-16 pt-8 border-t border-[rgba(0,212,255,0.08)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8B9DB8] mb-3">
            Important disclosures
          </p>
          <p className="font-body text-[12px] leading-relaxed text-[#9FB0C4] max-w-[1000px]">
            {DISCLAIMERS.footer}
          </p>
          <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <p className="font-body text-[12px] text-[#4A5E78]">
              &copy; {new Date().getFullYear()} The Intelligence Stack. Educational purposes only —
              not investment advice.
            </p>
            <Link
              to="/disclosures"
              className="font-body text-[12px] text-[#8B9DB8] hover:text-[#00D4FF] transition-colors"
            >
              Full disclosures &rarr;
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
