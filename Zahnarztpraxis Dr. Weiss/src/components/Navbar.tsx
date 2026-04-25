import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'Über Uns' },
  { href: '#services', label: 'Leistungen' },
  { href: '#treatments', label: 'Behandlungen' },
  { href: '#reviews', label: 'Bewertungen' },
  { href: '#contact', label: 'Kontakt' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'nav-scrolled py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" onClick={(e) => handleClick(e, '#home')} className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-serif font-bold text-lg ${scrolled ? 'bg-primary text-white' : 'bg-white/20 backdrop-blur-sm text-white border border-white/30'}`}>
            W
          </div>
          <div>
            <span className={`font-serif font-bold text-lg leading-tight block ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              Dr. Weiss
            </span>
            <span className={`text-xs leading-tight block ${scrolled ? 'text-gray-500' : 'text-white/70'}`}>
              Zahnarztpraxis
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className={`text-sm font-medium transition-colors duration-300 hover:text-primary ${
                scrolled ? 'text-gray-600' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#appointment"
            onClick={(e) => handleClick(e, '#appointment')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40"
          >
            <Phone size={14} />
            Termin
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-gray-700' : 'text-white'}`}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Nav */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-xl mx-4 mt-3 rounded-2xl p-6 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="block px-4 py-3 text-gray-700 hover:text-primary hover:bg-primary-light rounded-xl transition-all duration-200 font-medium text-sm"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#appointment"
              onClick={(e) => handleClick(e, '#appointment')}
              className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300"
            >
              <Phone size={16} />
              Termin vereinbaren
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
