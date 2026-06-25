import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'The Cake', path: '/the-cake' },
  { label: 'AI Transformation', path: '/ai-transformation' },
  { label: 'Thematic Framework', path: '/thematic-framework' },
  { label: 'Methodology', path: '/methodology' },
  { label: 'Companies', path: '/companies' },
];

function Wordmark() {
  return (
    <span className="font-display font-bold tracking-tight text-[15px] md:text-[17px]">
      <span className="text-[#E8EDF5]">The </span>
      <span className="text-[#00D4FF]">Intelligence Stack</span>
    </span>
  );
}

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
        <Link to="/" className="hover:opacity-80 transition-opacity">
          <Wordmark />
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative font-body text-[13px] font-medium transition-colors duration-200 group ${
                location.pathname === link.path
                  ? 'text-[#00D4FF]'
                  : 'text-[#8B9DB8] hover:text-[#E8EDF5]'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-[2px] bg-[#00D4FF] transition-all duration-250 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </div>

        <Link
          to="/energy-foundation"
          className="hidden lg:block accent-sweep text-white font-body text-[14px] font-semibold px-6 py-2.5 rounded-lg hover:scale-[1.03] hover:brightness-110 transition-all duration-200 uppercase tracking-[0.08em]"
        >
          Why energy
        </Link>

        <button
          className="lg:hidden text-[#E8EDF5] p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 top-[72px] z-[200] bg-[#040B14]/95 backdrop-blur-lg lg:hidden">
          <div className="flex flex-col items-center pt-12 gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="font-display text-[20px] font-semibold text-[#E8EDF5] hover:text-[#00D4FF] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/energy-foundation"
              onClick={() => setMobileOpen(false)}
              className="mt-4 accent-sweep text-white font-body text-[14px] font-semibold px-8 py-3 rounded-lg uppercase tracking-[0.08em]"
            >
              Why energy
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
