import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'The Stack', path: '/the-stack' },
  { label: 'Companies', path: '/companies' },
  { label: 'Energy', path: '/energy' },
  { label: 'Data Centers', path: '/data-centers' },
  { label: 'Invest', path: '/investment' },
  { label: 'Timeline', path: '/timeline' },
  { label: 'Themes', path: '/themes' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-[100] w-full h-[72px] flex items-center glass-nav transition-shadow duration-300 ${
        scrolled ? 'shadow-nav-shadow' : ''
      }`}
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-[20px] font-bold text-[#00D4FF] tracking-tight hover:opacity-80 transition-opacity"
        >
          PWRX
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative font-body text-[14px] font-medium transition-colors duration-200 group ${
                location.pathname === link.path
                  ? 'text-[#00D4FF]'
                  : 'text-[#8B9DB8] hover:text-[#E8EDF5]'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-[2px] bg-[#00D4FF] transition-all duration-250 ${
                  location.pathname === link.path
                    ? 'w-full'
                    : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          to="/about-pwrx"
          className="hidden lg:block accent-sweep text-white font-body text-[14px] font-semibold px-6 py-2.5 rounded-lg hover:scale-[1.03] hover:brightness-110 transition-all duration-200 uppercase tracking-[0.08em]"
        >
          Why PWRX
        </Link>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-[#E8EDF5] p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[72px] z-[200] bg-[#040B14]/95 backdrop-blur-lg lg:hidden">
          <div className="flex flex-col items-center pt-12 gap-8">
            {navLinks.map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="font-display text-[20px] font-semibold text-[#E8EDF5] hover:text-[#00D4FF] transition-colors"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/about-pwrx"
              onClick={() => setMobileOpen(false)}
              className="mt-4 accent-sweep text-white font-body text-[14px] font-semibold px-8 py-3 rounded-lg uppercase tracking-[0.08em]"
            >
              Why PWRX
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
