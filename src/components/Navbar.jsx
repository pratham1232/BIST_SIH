import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Themes', href: '#themes' },
  { label: 'Prizes', href: '#prizes' },
  { label: 'Register', href: '#register' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-900/98 backdrop-blur-xl border-b border-yellow-900/20 shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom !flex-row w-full">
        <div className="flex items-center justify-between h-16 md:h-20 w-full">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-bist-gold to-bist-gold-dark flex items-center justify-center group-hover:shadow-lg group-hover:shadow-yellow-600/30 transition-shadow">
              <Zap className="w-5 h-5 text-dark-900" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-wider text-text-primary leading-none">
                BIST
              </span>
              <span className="text-[10px] font-medium tracking-widest text-bist-gold uppercase leading-none mt-0.5">
                Hackathon
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-2 text-sm font-medium text-text-secondary hover:text-bist-gold transition-colors rounded-lg hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#register"
              onClick={(e) => handleNavClick(e, '#register')}
              className="ml-3 btn-primary text-sm !py-2 !px-5"
            >
              Register Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 top-16 bg-dark-900/98 backdrop-blur-xl transition-all duration-300 ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center pt-8 gap-2 px-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="w-full text-center py-3 text-lg font-medium text-text-secondary hover:text-text-primary transition-colors rounded-xl hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#register"
            onClick={(e) => handleNavClick(e, '#register')}
            className="mt-4 btn-primary w-full text-center text-lg !py-3"
          >
            Register Now
          </a>
        </div>
      </div>
    </nav>
  );
}
