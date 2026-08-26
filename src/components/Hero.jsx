import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, ChevronDown, MapPin, Calendar, Clock, ExternalLink } from 'lucide-react';

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSey63JyOLQn1SFFSECkeKNEw_pjKs7h2wCYiRLNEjUdUSE9iA/viewform?usp=sharing&ouid=111216304201290884074";

function CountdownUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl bg-dark-700/80 border border-white/5 flex items-center justify-center backdrop-blur-sm shadow-md">
          <span className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text stat-number">
            {String(value).padStart(2, '0')}
          </span>
        </div>
        <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-b from-bist-gold/30 to-transparent pointer-events-none" />
      </div>
      <span className="mt-2 text-xs sm:text-sm font-medium text-text-muted uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

// Floating particles
function Particles() {
  const particles = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.3 + 0.1,
      color: i % 3 === 0 ? 'bg-bist-gold' : i % 3 === 1 ? 'bg-bist-royal' : 'bg-bist-navy-light',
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
  // Target date: Registration Deadline 29th August 2026
  const targetDate = new Date('2026-08-29T23:59:59+05:30');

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
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 sm:pt-32 pb-16">
      {/* Background layers */}
      <div className="hero-gradient" />
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <Particles />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-dark-900)_70%)]" />

      {/* Content */}
      <div className="relative z-10 text-center container-custom !max-w-5xl" data-aos="fade-up">
        {/* Badges / Pill Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-800/90 border border-bist-gold/30 backdrop-blur-sm text-xs font-semibold text-text-secondary shadow-md">
            <Calendar className="w-3.5 h-3.5 text-bist-gold" />
            <span>10th – 15th September 2026</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-800/90 border border-bist-royal/30 backdrop-blur-sm text-xs font-semibold text-text-secondary shadow-md">
            <MapPin className="w-3.5 h-3.5 text-bist-royal" />
            <span>BIST Auditorium, Bhopal</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-xs font-semibold text-rose-400">
            <Clock className="w-3.5 h-3.5" />
            <span>Last Date: 29th August 2026</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4 leading-[1.08]">
          <span className="text-text-primary">BIST</span>{' '}
          <span className="gradient-text">Hackathon</span>
          <br />
          <span className="text-text-primary text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            2026
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-base sm:text-xl md:text-2xl font-light text-text-secondary mb-3 tracking-wide" data-aos="fade-up" data-aos-delay="100">
          Innovate<span className="mx-2 text-bist-gold">.</span>
          Build<span className="mx-2 text-bist-gold-light">.</span>
          Disrupt<span className="mx-2 text-bist-royal">.</span>
        </p>

        <p className="text-xs sm:text-sm md:text-base text-text-muted max-w-2xl mx-auto mb-8 leading-relaxed" data-aos="fade-up" data-aos-delay="150">
          Official BIST Internal Campus Hackathon &amp; Qualifier for Smart India Hackathon.
          Held live at <strong className="text-text-primary">BIST Auditorium</strong> from{' '}
          <strong className="text-bist-gold">10th to 15th September 2026</strong>.
        </p>

        {/* Registration Deadline Countdown */}
        <div className="mb-3" data-aos="fade-up" data-aos-delay="200">
          <span className="text-xs uppercase tracking-widest font-bold text-bist-gold">
            ⏳ Registration Closes In (29th August):
          </span>
        </div>

        <div className="flex justify-center gap-3 sm:gap-4 md:gap-6 mb-10" data-aos="fade-up" data-aos-delay="250">
          <CountdownUnit value={timeLeft.days} label="Days" />
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <CountdownUnit value={timeLeft.minutes} label="Mins" />
          <CountdownUnit value={timeLeft.seconds} label="Secs" />
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center" data-aos="fade-up" data-aos-delay="300">
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base sm:text-lg !py-3.5 !px-8 flex items-center justify-center gap-2 group shadow-lg shadow-bist-gold/25 hover:shadow-bist-gold/40"
          >
            Register on Google Form
            <ExternalLink className="w-5 h-5 transition-transform group-hover:scale-110" />
          </a>
          <button
            onClick={() => scrollTo('#themes')}
            className="btn-secondary text-base sm:text-lg !py-3.5 !px-8"
          >
            Explore 18 SIH Themes
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => scrollTo('#about')}>
        <ChevronDown className="w-6 h-6 text-text-muted" />
      </div>
    </section>
  );
}
