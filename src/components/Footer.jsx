import { MapPin, Mail, Phone, ExternalLink, ShieldCheck, ArrowUp } from 'lucide-react';

const quickLinks = [
  { label: 'About BIST', href: '#about' },
  { label: 'Problem Themes', href: '#themes' },
  { label: 'Rules & Guidelines', href: '#rules' },
  { label: 'Prizes & Awards', href: '#prizes' },
  { label: 'Team Registration', href: '#register' },
];

export default function Footer() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      {/* Top accent glow line */}
      <div style={{
        height: '1px', width: '100%',
        background: 'linear-gradient(to right, transparent, rgba(56,189,248,0.3), transparent)'
      }} />

      {/* Decorative Background Mesh */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: '80rem', height: '15rem',
        background: 'radial-gradient(circle at top, rgba(56,189,248,0.06), transparent 60%)',
        pointerEvents: 'none', zIndex: 0
      }} />

      <div className="footer-container">
        <div className="footer-grid">

          {/* Column 1: Brand & Tagline */}
          <div className="footer-col">
            <a href="#hero" onClick={(e) => scrollTo(e, '#hero')} className="footer-logo-wrapper">
              <img src="/bgi-logo.png" alt="BGI Logo" className="navbar-logo-img" />
              <div>
                <span className="footer-brand">BIST</span>
                <span className="footer-logo-wrapper" style={{ marginLeft: '0.375rem', color: 'var(--color-bist-gold)', fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>Hackathon 2026</span>
              </div>
            </a>
            <p className="footer-tagline">
              Official institutional qualifier for <strong style={{ color: 'var(--color-text-primary)' }}>Smart India Hackathon 2026</strong>. Organized by Bansal Institute of Science &amp; Technology, Bhopal.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h3 className="footer-title">
              <span className="footer-title-dot" />
              Navigation
            </h3>
            <ul className="footer-links-list">
              {quickLinks.map((link, i) => (
                <li key={i} className="footer-link-item">
                  <a href={link.href} onClick={(e) => scrollTo(e, link.href)}>
                    <span className="footer-link-dot" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="footer-col">
            <h3 className="footer-title">
              <span className="footer-title-dot" />
              Contact Us
            </h3>
            <div className="footer-address">
              <MapPin style={{ width: 16, height: 16 }} />
              <span>
                Bansal Institute of Science &amp; Technology,<br />
                Kokta, Anand Nagar, Bhopal,<br />
                M.P. – 462021
              </span>
            </div>
            <div className="footer-email-row">
              <Mail style={{ width: 16, height: 16 }} />
              <a href="mailto:singhanvesh@gmail.com">singhanvesh@gmail.com</a>
            </div>
            <div className="footer-phones-col">
              <div className="footer-phone-row">
                <Phone style={{ width: 16, height: 16 }} />
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 600 }}>Coordinator — Krishna Patidar</span>
                  <br />
                  <a href="tel:+918305095537">+91 83050 95537</a>
                </div>
              </div>
              <div className="footer-phone-row" style={{ marginTop: '0.5rem' }}>
                <Phone style={{ width: 16, height: 16 }} />
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 600 }}>Co-Coordinator — Pratham Mishra</span>
                  <br />
                  <a href="tel:+919993514825">+91 9993514825</a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Institutional Endorsement */}
          <div className="footer-col">
            <h3 className="footer-title">
              <span className="footer-title-dot" />
              Institutional Info
            </h3>
            <ul className="footer-links-list" style={{ marginBottom: '1.25rem' }}>
              <li className="footer-link-item">
                <a href="https://bgibhopal.com/bist" target="_blank" rel="noopener noreferrer">
                  <span className="footer-link-dot" />
                  BIST Official Portal
                  <ExternalLink style={{ width: 14, height: 14, opacity: 0.6, marginLeft: '0.25rem' }} />
                </a>
              </li>
              <li className="footer-link-item">
                <a href="https://bgibhopal.com" target="_blank" rel="noopener noreferrer">
                  <span className="footer-link-dot" />
                  Bansal Group of Institutes
                  <ExternalLink style={{ width: 14, height: 14, opacity: 0.6, marginLeft: '0.25rem' }} />
                </a>
              </li>
            </ul>

            {/* Organizing Committee Card */}
            <div className="footer-committee-card">
              <div className="footer-committee-glow" />
              <div className="footer-committee-title">
                <ShieldCheck style={{ width: 16, height: 16, color: 'var(--color-bist-gold)' }} />
                <span>Organizing Committee</span>
                <span className="footer-committee-status">
                  <span className="footer-committee-status-ping" />
                  <span className="footer-committee-status-dot" />
                </span>
              </div>
              <p className="footer-committee-desc">
                Department of Computer Science &amp; Engineering, Bansal Institute of Science &amp; Technology,<br />
                Kokta, Anand Nagar, Bhopal
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright & interaction bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 BIST Hackathon. Bansal Institute of Science &amp; Technology, Bhopal. All rights reserved.
          </p>
          <button
            onClick={handleBackToTop}
            className="footer-back-to-top"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp style={{ width: 14, height: 14 }} />
          </button>
        </div>
      </div>
    </footer>
  );
}
