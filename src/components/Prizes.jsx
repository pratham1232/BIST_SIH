import { Trophy, Medal, Award, Paintbrush, Sparkles, Heart, Rocket, ShieldCheck, Lock } from 'lucide-react';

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
    gradient: 'from-slate-300 to-slate-400',
    border: 'border-slate-400/20',
    order: 'order-1 md:order-none',
  },
  {
    position: '1st',
    icon: Trophy,
    amount: 'To Be Disclosed',
    label: 'Winner',
    sub: '+ Official SIH 1st Seed Nomination & Incubation Support',
    gradient: 'from-amber-400 to-yellow-500',
    border: 'border-bist-gold/40',
    highlight: true,
    order: 'order-0 md:order-none',
  },
  {
    position: '3rd',
    icon: Award,
    amount: 'To Be Disclosed',
    label: 'Second Runner Up',
    sub: '+ Official SIH National Nomination',
    gradient: 'from-amber-700 to-yellow-800',
    border: 'border-amber-700/20',
    order: 'order-2 md:order-none',
  },
];

const specialAwards = [
  {
    icon: Rocket,
    title: 'BIST Incubation Support',
    reward: 'E-Cell Mentorship & Lab Access',
    description: 'Direct entry into BIST Innovation Cell with dedicated hardware lab access and patent filing support.',
    color: 'text-bist-gold',
  },
  {
    icon: Sparkles,
    title: 'Best Hardware Prototype',
    reward: 'Special Category Award',
    description: 'Special recognition for outstanding circuit fabrication, sensor integration, and physical product build.',
    color: 'text-cyan-400',
  },
  {
    icon: ShieldCheck,
    title: 'Top 30 Teams Nomination',
    reward: 'Official SIH SPOC Endorsement',
    description: 'Exclusive college SPOC credentials nomination to represent BIST Bhopal on the nationwide portal.',
    color: 'text-emerald-400',
  },
];

export default function Prizes() {
  return (
    <section id="prizes" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-bist-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative">
        {/* Header */}
        <div className="w-full flex flex-col items-center justify-center text-center mb-12" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bist-gold/10 border border-bist-gold/20 text-bist-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <span>Rewards &amp; Recognition</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-text-primary text-center w-full">
            Prizes &amp; <span className="gradient-text">Awards</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto text-xs sm:text-sm text-center">
            Compete for top honors at BIST and qualify for the Smart India Hackathon national grand finale.
          </p>
        </div>

        {/* SIH Grand Finale Spotlight Card */}
        <div className="mb-14 max-w-4xl mx-auto glass rounded-3xl p-6 sm:p-8 border border-bist-gold/30 glow-gold text-center" data-aos="fade-up">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <div className="text-center flex flex-col items-center">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-bist-navy text-bist-gold border border-bist-gold/30 uppercase inline-block mb-1">
                SIH National Opportunity
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary mt-2">
                {sihNationalPrize.amount} <span className="text-xs sm:text-sm text-text-secondary font-normal block sm:inline">{sihNationalPrize.perPS}</span>
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary max-w-xl mt-2 leading-relaxed text-center mx-auto">
                {sihNationalPrize.description}
              </p>
            </div>
            <div className="shrink-0 mt-2">
              <a
                href="#register"
                className="btn-primary text-xs sm:text-sm !py-3 !px-6 whitespace-nowrap block text-center"
              >
                Register for Qualifiers
              </a>
            </div>
          </div>
        </div>

        {/* BIST Campus Qualifier Podium */}
        <div className="text-center mb-8" data-aos="fade-up">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
            BIST Campus Hackathon Winners
          </h3>
          <p className="text-xs text-bist-gold mt-1 font-semibold flex items-center justify-center gap-1">
            <Lock className="w-3.5 h-3.5" /> Exact prize amounts to be disclosed soon
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full max-w-4xl mx-auto items-end">
          {internalPrizes.map((prize, i) => (
            <div
              key={i}
              className={`${prize.order}`}
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <div
                className={`glass rounded-2xl p-7 text-center card-hover border ${prize.border} ${
                  prize.highlight ? 'md:-mt-6 border-bist-gold/40 glow-gold bg-bist-gold/5' : ''
                }`}
              >
                {prize.highlight && (
                  <div className="text-xs font-bold uppercase tracking-widest text-bist-gold mb-3 font-display">
                    🏆 1st Place
                  </div>
                )}
                <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${prize.gradient} flex items-center justify-center mb-4 shadow-lg text-dark-900`}>
                  <prize.icon className="w-7 h-7" />
                </div>
                <div className="text-xl sm:text-2xl font-display font-extrabold text-bist-gold mb-1">
                  {prize.amount}
                </div>
                <div className="text-base font-display font-bold text-text-primary mb-1">{prize.label}</div>
                <div className="text-xs text-bist-gold-light font-medium">{prize.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Category Awards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-4xl mx-auto">
          {specialAwards.map((award, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 text-center card-hover border border-white/5 hover:border-bist-gold/20 transition-all"
              data-aos="fade-up"
              data-aos-delay={i * 60}
            >
              <award.icon className={`w-7 h-7 mx-auto mb-3 ${award.color}`} />
              <h4 className="font-display text-sm font-bold text-text-primary mb-1">{award.title}</h4>
              <div className="text-xs font-semibold text-bist-gold mb-2">{award.reward}</div>
              <p className="text-xs text-text-muted leading-relaxed">{award.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
