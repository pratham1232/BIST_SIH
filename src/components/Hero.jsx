import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, ChevronDown, MapPin, Calendar, Clock, ExternalLink } from 'lucide-react';

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSey63JyOLQn1SFFSECkeKNEw_pjKs7h2wCYiRLNEjUdUSE9iA/viewform?usp=sharing&ouid=111216304201290884074";

function CountdownUnit({ value, label }) {
  return (
    <div className="hero-countdown-item">
      <span className="hero-countdown-number">
        {String(value).padStart(2, '0')}
      </span>
      <span className="hero-countdown-label">{label}</span>
    </div>
  );
}

// Floating particles
function Particles() {
  const particles = useMemo(() =>
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 12 + 8,
      delay: Math.random() * 8,
      opacity: Math.random() * 0.2 + 0.05,
      color: i % 3 === 0 ? 'bg-bist-gold' : i % 3 === 1 ? 'bg-bist-royal' : 'bg-white',
    }))
  , []);

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className={`particle ${p.color}`}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </>
  );
}

export default function Hero() {
  const targetDate = new Date('2026-09-17T09:40:00+05:30');
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calcTime = () => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      };
    };

    setTimeLeft(calcTime());
    const interval = setInterval(() => setTimeLeft(calcTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section">
      {/* Background layers */}
      <div className="hero-gradient" />
      <div className="absolute inset-0 grid-pattern" style={{ opacity: 0.3 }} />
      <Particles />

      {/* Radial vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 20%, var(--color-surface-body) 80%)',
        pointerEvents: 'none'
      }} />

      {/* Content */}
      <div className="hero-content" data-aos="fade-up">
        {/* Badges */}
        <div className="hero-badges">
          <div className="hero-badge">
            <Calendar style={{ width: 14, height: 14, color: 'var(--color-bist-gold)' }} />
            <span>17th &amp; 18th Sept 2026</span>
          </div>
          <div className="hero-badge">
            <MapPin style={{ width: 14, height: 14, color: 'var(--color-bist-royal)' }} />
            <span>Visvesvaraya Auditorium, BIST</span>
          </div>
          <div className="hero-badge deadline">
            <Clock style={{ width: 14, height: 14 }} />
            <span>Time: 9:40 AM – 5:00 PM</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="hero-title">
          <span>BIST</span>{' '}
          <span className="gradient-text">Hackathon</span>
          <br />
          <span style={{ fontSize: '0.65em' }}>2026</span>
        </h1>

        {/* Tagline */}
        <p className="hero-subtitle" style={{ fontSize: '1.25rem', fontWeight: 300, letterSpacing: '0.03em' }}>
          Innovate<span style={{ margin: '0 0.5rem', color: 'var(--color-bist-gold)' }}>•</span>
          Collaborate<span style={{ margin: '0 0.5rem', color: 'var(--color-bist-gold-light)' }}>•</span>
          Solve<span style={{ margin: '0 0.5rem', color: 'var(--color-bist-gold)' }}>•</span>
          Create
        </p>

        <p className="hero-subtitle">
          Official BIST Internal Campus Hackathon &amp; Qualifier for Smart India Hackathon.
          Held live at <strong style={{ color: 'var(--color-text-primary)' }}>Visvesvaraya Auditorium, BIST</strong> on{' '}
          <strong style={{ color: 'var(--color-bist-gold)' }}>17th &amp; 18th September 2026</strong>.
        </p>

        {/* Countdown Label */}
        <div style={{ marginBottom: '1rem' }}>
          <span className="hero-badge" style={{ backgroundColor: 'rgba(56, 189, 248, 0.1)', borderColor: 'rgba(56, 189, 248, 0.2)', color: 'var(--color-bist-gold)', fontSize: '10px', fontWeight: 700 }}>
            ⏳ Event Starts In:
          </span>
        </div>

        {/* Countdown */}
        <div className="hero-countdown" style={{ marginBottom: '3rem' }}>
          <CountdownUnit value={timeLeft.days} label="Days" />
          <span style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 300, opacity: 0.5 }}>:</span>
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <span style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 300, opacity: 0.5 }}>:</span>
          <CountdownUnit value={timeLeft.minutes} label="Mins" />
          <span style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 300, opacity: 0.5 }}>:</span>
          <CountdownUnit value={timeLeft.seconds} label="Secs" />
        </div>

        {/* CTAs */}
        <div className="hero-actions">
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn-primary"
          >
            Register on Google Form
            <ExternalLink style={{ width: 18, height: 18, marginLeft: 8, display: 'inline' }} />
          </a>
          <button
            onClick={() => scrollTo('#themes')}
            className="hero-btn-secondary"
          >
            Explore 18 SIH Themes
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          cursor: 'pointer', opacity: 0.75, transition: 'opacity 0.3s ease'
        }}
        className="animate-bounce"
        onClick={() => scrollTo('#about')}
      >
        <ChevronDown style={{ width: 20, height: 20, color: 'var(--color-text-muted)' }} />
      </div>
    </section>
  );
}
