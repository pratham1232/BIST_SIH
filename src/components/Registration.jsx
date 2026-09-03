import { ExternalLink, Calendar, MapPin, Clock, Users, FileText, CheckCircle2, Sparkles } from 'lucide-react';

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSey63JyOLQn1SFFSECkeKNEw_pjKs7h2wCYiRLNEjUdUSE9iA/viewform?usp=sharing&ouid=111216304201290884074";

const steps = [
  { step: '1', text: 'Click the registration button below or scan the QR Code on the poster.' },
  { step: '2', text: 'Fill in your team details — Team name, leader info, and all members.' },
  { step: '3', text: 'Select your preferred SIH problem statement theme (Software / Hardware).' },
  { step: '4', text: 'Submit before the event date — 17th September 2026.' },
  { step: '5', text: 'Receive confirmation and prepare for the event at Visvesvaraya Auditorium.' },
];

const keyDetails = [
  { icon: Calendar, label: 'Event Dates', value: '17th & 18th September 2026' },
  { icon: MapPin, label: 'Venue', value: 'Visvesvaraya Auditorium, BIST' },
  { icon: Clock, label: 'Event Time', value: '9:40 AM – 5:00 PM', highlight: true },
  { icon: Users, label: 'Eligibility', value: 'BIST Students Only (All Branches & Years)' },
  { icon: FileText, label: 'Themes Available', value: '18 Official SIH Categories' },
];

export default function Registration() {
  return (
    <section id="register" className="registration-section">
      <div className="registration-container" style={{ maxWidth: '64rem' }}>
        {/* Header */}
        <div className="registration-header" data-aos="fade-up">
          <div className="registration-badge">
            <Sparkles style={{ width: 14, height: 14 }} />
            <span>Registrations Open</span>
          </div>
          <h2 className="registration-title">
            Register Your <span className="gradient-text">Team</span>
          </h2>
          <p className="registration-description">
            Register via the official Google Form. Form your 6-member team and submit before the deadline.
          </p>
        </div>

        <div className="registration-grid">
          {/* Left: Event Details Card */}
          <div className="registration-card" data-aos="fade-right">
            <h3 style={{
              fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 700,
              color: 'var(--color-text-primary)', marginBottom: '1.5rem',
              display: 'flex', alignItems: 'center', gap: '0.5rem'
            }}>
              <CheckCircle2 style={{ width: 20, height: 20, color: 'var(--color-bist-gold)' }} />
              Event Details
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {keyDetails.map((detail, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.875rem',
                    borderRadius: '0.75rem',
                    backgroundColor: detail.highlight ? 'rgba(244, 63, 94, 0.1)' : 'var(--color-surface-card)',
                    border: `1px solid ${detail.highlight ? 'rgba(244, 63, 94, 0.2)' : 'var(--color-border-subtle)'}`
                  }}
                >
                  <div style={{
                    width: '2.25rem', height: '2.25rem', borderRadius: '0.5rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    backgroundColor: detail.highlight ? 'rgba(244, 63, 94, 0.2)' : 'rgba(56, 189, 248, 0.1)'
                  }}>
                    <detail.icon style={{
                      width: 18, height: 18,
                      color: detail.highlight ? '#f87171' : 'var(--color-bist-gold)'
                    }} />
                  </div>
                  <div>
                    <span style={{
                      fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em',
                      color: 'var(--color-text-muted)', fontWeight: 600, display: 'block'
                    }}>
                      {detail.label}
                    </span>
                    <span style={{
                      fontSize: '0.875rem', fontWeight: 700,
                      color: detail.highlight ? '#f87171' : 'var(--color-text-primary)'
                    }}>
                      {detail.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Steps + Register CTA */}
          <div className="registration-card cta-side" data-aos="fade-left">
            <h3 style={{
              fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 700,
              color: 'var(--color-text-primary)', marginBottom: '1.25rem',
              display: 'flex', alignItems: 'center', gap: '0.5rem'
            }}>
              <FileText style={{ width: 20, height: 20, color: 'var(--color-bist-royal)' }} />
              How to Register
            </h3>

            <div className="registration-steps" style={{ marginBottom: '2rem' }}>
              {steps.map((s, i) => (
                <div key={i} className="registration-step">
                  <span className="registration-step-number">{s.step}</span>
                  <p className="registration-step-text">{s.text}</p>
                </div>
              ))}
            </div>

            {/* Big CTA Button */}
            <div style={{ width: '100%' }}>
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="registration-btn"
              >
                <ExternalLink style={{ width: 20, height: 20 }} />
                Open Registration Form
              </a>
              <p style={{
                textAlign: 'center', fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '0.75rem'
              }}>
                Opens Google Forms in a new tab • Free Registration • No Fee
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
