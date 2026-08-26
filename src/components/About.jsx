import { useEffect, useRef, useState } from 'react';
import { Users, Trophy, FileText, Clock, Award } from 'lucide-react';

const stats = [
  { icon: Users, value: 60, suffix: '+', label: 'Teams Competing', color: 'text-bist-gold' },
  { icon: Award, value: 30, suffix: '', label: 'Teams Nominated for SIH', color: 'text-emerald-400' },
  { icon: FileText, value: 18, suffix: '', label: 'SIH Problem Categories', color: 'text-bist-royal' },
  { icon: Clock, value: 36, suffix: ' Hrs', label: 'Continuous Innovation', color: 'text-bist-gold-light' },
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
    <span ref={ref} className={`font-display text-3xl sm:text-4xl md:text-5xl font-bold stat-number ${color}`}>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        {/* Section Header */}
        <div className="w-full flex flex-col items-center justify-center text-center mb-14" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bist-gold/10 border border-bist-gold/20 text-bist-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <span>Nationwide Innovation Platform</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-text-primary text-center w-full">
            Internal Qualifier for <span className="gradient-text">Smart India Hackathon</span>
          </h2>
          <p className="text-text-secondary text-sm md:text-base max-w-3xl mx-auto leading-relaxed text-center">
            BIST Hackathon 2026 is the official institutional qualifying hackathon organized by Bansal Institute of Science &amp; Technology, Bhopal.
            Structured in accordance with the Ministry of Education's Innovation Cell (MIC) standards, this 36-hour challenge selects and nominates the top 30 student teams to represent BIST at the national SIH Grand Finale.
          </p>
        </div>

        {/* Stats Bar */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 md:p-8 flex flex-col items-center text-center card-hover border border-white/5 hover:border-bist-gold/20 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                color={stat.color}
              />
              <span className="text-xs sm:text-sm text-text-muted mt-2 font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
