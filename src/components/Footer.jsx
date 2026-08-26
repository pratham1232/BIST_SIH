import { Zap, MapPin, Mail, Phone, ExternalLink, ShieldCheck, Heart } from 'lucide-react';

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

  return (
    <footer className="relative border-t border-white/10 bg-dark-950 text-text-secondary overflow-hidden w-full">
      {/* Top accent glow line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-bist-gold/40 to-transparent" />

      <div className="container-custom py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 w-full">
          
          {/* Column 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bist-gold to-bist-gold-dark flex items-center justify-center shadow-md shadow-bist-gold/20">
                <Zap className="w-5 h-5 text-dark-900 font-bold" />
              </div>
              <div>
                <span className="font-display text-base font-bold tracking-wider text-text-primary">BIST</span>
                <span className="font-display text-base font-bold tracking-wider text-bist-gold ml-1.5">Hackathon 2026</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              Official institutional qualifier for <strong className="text-text-primary">Smart India Hackathon 2026</strong>. Organized by Bansal Institute of Science &amp; Technology, Bhopal.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-bist-gold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-bist-gold" />
              Navigation
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-text-muted hover:text-bist-gold transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="text-bist-gold/40 group-hover:text-bist-gold transition-colors">›</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details (Updated Email) */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-bist-gold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-bist-gold" />
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-bist-gold mt-0.5 shrink-0" />
                <span className="text-text-muted leading-relaxed">
                  Bansal Institute of Science &amp; Technology,<br />
                  Kokta, Anand Nagar, Bhopal,<br />
                  M.P. – 462021
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-bist-gold shrink-0" />
                <a
                  href="mailto:singhanvesh@gmail.com"
                  className="text-text-primary font-medium hover:text-bist-gold transition-colors underline underline-offset-4 decoration-bist-gold/40"
                >
                  singhanvesh@gmail.com
                </a>
              </li>
              <li className="flex flex-col gap-1.5">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-bist-gold shrink-0" />
                  <a href="tel:+918305095537" className="text-text-muted hover:text-bist-gold transition-colors">
                    +91 83050 95537
                  </a>
                </div>
                <div className="flex items-center gap-3 pl-7">
                  <a href="tel:+919993514825" className="text-text-muted hover:text-bist-gold transition-colors">
                    +91 99935 14825
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Institutional Endorsement */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-bist-gold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-bist-gold" />
              Institutional Info
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm mb-4">
              <li>
                <a
                  href="https://bgibhopal.com/bist"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-bist-gold transition-colors inline-flex items-center gap-1.5"
                >
                  BIST Official Portal <ExternalLink className="w-3.5 h-3.5 text-bist-gold" />
                </a>
              </li>
              <li>
                <a
                  href="https://bgibhopal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-bist-gold transition-colors inline-flex items-center gap-1.5"
                >
                  Bansal Group of Institutes <ExternalLink className="w-3.5 h-3.5 text-bist-gold" />
                </a>
              </li>
            </ul>
            
            <div className="p-3.5 rounded-2xl bg-dark-800/90 border border-bist-gold/20 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-semibold text-bist-gold mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Organizing Committee</span>
              </div>
              <p className="text-[11px] text-text-muted leading-relaxed">
                Department of Computer Science &amp; Engineering, BIST Bhopal
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col items-center justify-center text-center w-full">
          <p className="text-xs text-text-muted text-center">
            © 2026 BIST Hackathon. Bansal Institute of Science &amp; Technology, Bhopal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
