import { useEffect, useRef, useState } from 'react';
import { Users, Trophy, FileText, Clock, Award } from 'lucide-react';

const stats = [
  { icon: Users, value: 60, suffix: '+', label: 'Teams Competing', color: 'var(--color-bist-gold)' },
  { icon: FileText, value: 18, suffix: '', label: 'SIH Problem Categories', color: 'var(--color-bist-royal)' },
];

function AnimatedCounter({ value, prefix = '', suffix = '', color }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 50;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="about-stat-number" style={{ color }}>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Section Header */}
        <div className="about-header" data-aos="fade-up">
          <div className="about-badge">
            <span>Nationwide Innovation Platform</span>
          </div>
          <h2 className="about-title">
            Internal Qualifier for <span className="gradient-text">Smart India Hackathon</span>
          </h2>
          <p className="about-description">
            BIST Hackathon 2026 is the official institutional qualifying hackathon organized by Bansal Institute of Science &amp; Technology, Bhopal.
            Structured in accordance with the Ministry of Education's Innovation Cell (MIC) standards, this 36-hour challenge selects and nominates the top 30 student teams to represent BIST at the national SIH Grand Finale.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="about-stats" data-aos="fade-up" data-aos-delay="150">
          {stats.map((stat, i) => (
            <div key={i} className="about-stat-card">
              <div className="about-stat-icon-wrapper" style={{ color: stat.color }}>
                <stat.icon style={{ width: 20, height: 20 }} />
              </div>
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                color={stat.color}
              />
              <span className="about-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
