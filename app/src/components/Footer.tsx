import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

const exploreLinks = [
  { label: 'The Stack', path: '/the-stack' },
  { label: 'Companies', path: '/companies' },
  { label: 'Energy', path: '/energy' },
  { label: 'Data Centers', path: '/data-centers' },
  { label: 'Invest', path: '/investment' },
  { label: 'Timeline', path: '/timeline' },
  { label: 'Themes', path: '/themes' },
];

const resourceLinks = [
  { label: 'Downloads', path: '/#downloads' },
  { label: 'Glossary', path: '/about-pwrx' },
  { label: 'Methodology', path: '/about-pwrx' },
];

const legalLinks = [
  { label: 'Disclosures', path: '/about-pwrx' },
  { label: 'Privacy Policy', path: '/about-pwrx' },
  { label: 'Terms of Use', path: '/about-pwrx' },
];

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
    <footer
      ref={footerRef}
      className="w-full bg-[#0C1628] border-t border-[rgba(0,212,255,0.08)]"
    >
      <div
        className={`max-w-[1280px] mx-auto px-6 py-16 transition-all duration-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Col 1: Brand */}
          <div>
            <Link
              to="/"
              className="font-display text-[20px] font-bold text-[#00D4FF] tracking-tight"
            >
              PWRX
            </Link>
            <p className="mt-3 font-body text-[14px] text-[#8B9DB8] leading-relaxed">
              Powering the AI Revolution
            </p>
            <p className="mt-3 font-body text-[14px] text-[#4A5E78] leading-relaxed max-w-[280px]">
              The definitive digital experience for understanding AI infrastructure as a
              decade-long investment supercycle.
            </p>
          </div>

          {/* Col 2: Explore */}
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

          {/* Col 3: Resources */}
          <div>
            <h4 className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#E8EDF5] mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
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

          {/* Col 4: Legal */}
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

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[rgba(0,212,255,0.08)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-[12px] text-[#4A5E78]">
              &copy; {new Date().getFullYear()} PWRX. All rights reserved.
            </p>
            <p className="font-body text-[12px] text-[#4A5E78] text-center">
              For educational purposes only. Not investment advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
