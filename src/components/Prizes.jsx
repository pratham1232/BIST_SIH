import { Trophy, Medal, Award, Sparkles, ShieldCheck, Lock, Rocket } from 'lucide-react';

const sihNationalPrize = {
  amount: '₹1,00,000 / PS',
  perPS: 'National SIH Grand Finale Prize Pool',
  description: 'Winning teams in the national SIH Grand Finale receive ₹1,00,000 per problem statement awarded directly by collaborating Central Ministries & Industries.',
};

const internalPrizes = [
  {
    position: '2nd',
    icon: Medal,
    amount: 'To Be Disclosed',
    label: 'First Runner Up',
    sub: '+ Official SIH National Nomination',
    rankClass: 'runner-rank',
  },
  {
    position: '1st',
    icon: Trophy,
    amount: 'To Be Disclosed',
    label: 'Winner',
    sub: '+ Official SIH 1st Seed Nomination & Incubation Support',
    rankClass: 'winner-rank',
    highlight: true,
  },
  {
    position: '3rd',
    icon: Award,
    amount: 'To Be Disclosed',
    label: 'Second Runner Up',
    sub: '+ Official SIH National Nomination',
    rankClass: 'third-rank',
  },
];

const specialAwards = [
  {
    icon: Rocket,
    title: 'BIST Incubation Support',
    reward: 'E-Cell Mentorship & Lab Access',
    description: 'Direct entry into BIST Innovation Cell with dedicated hardware lab access and patent filing support.',
  },
  {
    icon: Sparkles,
    title: 'Best Hardware Prototype',
    reward: 'Special Category Award',
    description: 'Special recognition for outstanding circuit fabrication, sensor integration, and physical product build.',
  },
  {
    icon: ShieldCheck,
    title: 'Top 30 Teams Nomination',
    reward: 'Official SIH SPOC Endorsement',
    description: 'Exclusive college SPOC credentials nomination to represent BIST Bhopal on the nationwide portal.',
  },
];

export default function Prizes() {
  return (
    <section id="prizes" className="prizes-section">
      <div className="prizes-container" style={{ position: 'relative' }}>
        {/* Header */}
        <div className="prizes-header" data-aos="fade-up">
          <div className="prizes-badge">
            <span>Rewards &amp; Recognition</span>
          </div>
          <h2 className="prizes-title">
            Prizes &amp; <span className="gradient-text">Awards</span>
          </h2>
          <p className="prizes-description">
            Compete for top honors at BIST and qualify for the Smart India Hackathon national grand finale.
          </p>
        </div>

        {/* SIH Grand Finale Spotlight Card */}
        <div
          style={{
            marginBottom: '3.5rem', maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto',
            background: 'var(--color-surface-card)', borderRadius: '1.5rem', padding: '1.5rem 2rem',
            border: '1px solid var(--color-border-accent)', textAlign: 'center',
            boxShadow: '0 0 30px rgba(56, 189, 248, 0.08)'
          }}
          data-aos="fade-up"
        >
          <span style={{
            fontSize: '10px', fontFamily: 'monospace', fontWeight: 700,
            padding: '0.25rem 0.625rem', borderRadius: '0.25rem',
            backgroundColor: 'var(--color-dark-900)', color: 'var(--color-bist-gold)',
            border: '1px solid var(--color-border-accent)', textTransform: 'uppercase',
            display: 'inline-block', marginBottom: '0.5rem'
          }}>
            SIH National Opportunity
          </span>
          <h3 style={{
            fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700,
            color: 'var(--color-text-primary)', marginTop: '0.5rem'
          }}>
            {sihNationalPrize.amount}{' '}
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontWeight: 400 }}>
              {sihNationalPrize.perPS}
            </span>
          </h3>
          <p style={{
            fontSize: '0.875rem', color: 'var(--color-text-secondary)',
            maxWidth: '36rem', margin: '0.75rem auto 1rem', lineHeight: 1.6
          }}>
            {sihNationalPrize.description}
          </p>
          <a href="#register" className="hero-btn-primary" style={{ fontSize: '12px', padding: '0.75rem 1.5rem' }}>
            Register for Qualifiers
          </a>
        </div>

        {/* BIST Campus Qualifier Podium */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }} data-aos="fade-up">
          <h3 style={{
            fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700,
            color: 'var(--color-text-primary)'
          }}>
            BIST Campus Hackathon Winners
          </h3>
          <p style={{
            fontSize: '12px', color: 'var(--color-bist-gold)', marginTop: '0.25rem',
            fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem'
          }}>
            <Lock style={{ width: 14, height: 14 }} /> Exact prize amounts to be disclosed soon
          </p>
        </div>

        <div className="prizes-grid" data-aos="fade-up">
          {internalPrizes.map((prize, i) => (
            <div
              key={i}
              className={`prize-card ${prize.rankClass}${prize.highlight ? ' gold-edition' : ''}`}
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              {prize.highlight && (
                <div style={{
                  fontSize: '12px', fontWeight: 700, textTransform: 'uppercase',
                  letterSpacing: '0.1em', color: 'var(--color-bist-gold)', marginBottom: '0.75rem',
                  fontFamily: 'var(--font-display)'
                }}>
                  🏆 1st Place
                </div>
              )}
              <div className="prize-card-icon-wrapper">
                <prize.icon style={{ width: 28, height: 28 }} />
              </div>
              <div className="prize-card-badge">{prize.position}</div>
              <div className="prize-card-title">{prize.amount}</div>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700,
                color: 'var(--color-text-primary)', marginBottom: '0.25rem'
              }}>
                {prize.label}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-bist-gold-light)', fontWeight: 500 }}>
                {prize.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Special Category Awards */}
        <div className="prizes-perks-container">
          <h4 className="prizes-perks-title">Special Category Awards</h4>
          <div className="prizes-perks-grid">
            {specialAwards.map((award, i) => (
              <div key={i} className="prizes-perk-card" data-aos="fade-up" data-aos-delay={i * 60}>
                <div className="prizes-perk-icon-wrapper">
                  <award.icon style={{ width: 28, height: 28 }} />
                </div>
                <div>
                  <h4 style={{
                    fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 700,
                    color: 'var(--color-text-primary)', marginBottom: '0.25rem'
                  }}>
                    {award.title}
                  </h4>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-bist-gold)', marginBottom: '0.375rem' }}>
                    {award.reward}
                  </div>
                  <p className="prizes-perk-text">{award.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
