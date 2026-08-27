import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Themes', href: '#themes' },
  { label: 'Prizes', href: '#prizes' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section
      const sections = navLinks.map((l) => l.href.slice(1));
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <nav className={scrolled ? 'navbar scrolled' : 'navbar'}>
      <div className="navbar-container">
        <div className="navbar-row">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="navbar-logo-link"
          >
            <img src="/bgi-logo.png" alt="BGI Logo" className="navbar-logo-img" />
            <div className="navbar-logo-text">
              <span className="navbar-logo-title">BIST</span>
              <span className="navbar-logo-subtitle">Hackathon</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="navbar-desktop-menu">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={isActive ? 'navbar-menu-link active' : 'navbar-menu-link'}
                >
                  {link.label}
                  {isActive && <span className="navbar-link-indicator" />}
                </a>
              );
            })}
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
              style={{ marginLeft: '0.75rem', marginRight: '0.25rem' }}
            >
              {theme === 'dark' ? <Sun style={{ width: 18, height: 18 }} /> : <Moon style={{ width: 18, height: 18 }} />}
            </button>
            <a
              href="#register"
              onClick={(e) => handleNavClick(e, '#register')}
              className="navbar-cta-button"
            >
              Register Now
            </a>
          </div>

          {/* Mobile Actions Container */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {/* Mobile Theme Switcher */}
            <button
              onClick={toggleTheme}
              className="navbar-mobile-theme-toggle theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun style={{ width: 18, height: 18 }} /> : <Moon style={{ width: 18, height: 18 }} />}
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="navbar-mobile-toggle"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="navbar-toggle-icon" /> : <Menu className="navbar-toggle-icon" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={mobileOpen ? 'navbar-mobile-drawer open' : 'navbar-mobile-drawer'}>
        <div className="navbar-mobile-menu">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={isActive ? 'navbar-mobile-link active' : 'navbar-mobile-link'}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#register"
            onClick={(e) => handleNavClick(e, '#register')}
            className="navbar-mobile-cta"
          >
            Register Now
          </a>
        </div>
      </div>
    </nav>
  );
}
