import { UserCheck, Users, Lightbulb, ShieldAlert, Clock, Ban, CheckCircle2, FileCode, Award, ExternalLink } from 'lucide-react';

const rules = [
  {
    icon: Users,
    title: 'Team Composition (SIH Rule)',
    description: 'Each team MUST have exactly 6 student members. Having at least ONE female student member in the team is mandatory as per SIH guidelines.',
    tag: 'Mandatory',
  },
  {
    icon: UserCheck,
    title: 'Eligibility & Institute ID',
    description: 'Open to all currently enrolled undergraduate and postgraduate students of BIST Bhopal across CSE, IT, EC, ME, CE, AI/DS, and other branches.',
    tag: 'BIST Students',
  },
  {
    icon: Lightbulb,
    title: 'One Problem Statement per Team',
    description: 'Each team can select and work on only ONE problem statement from the 18 SIH themes (Software or Hardware category).',
    tag: 'Single Track',
  },
  {
    icon: FileCode,
    title: 'Idea Presentation PPT',
    description: 'Ideas must strictly follow the official SIH 5-slide PPT presentation format detailing methodology, architecture, and technology stack.',
    tag: 'Screening',
  },
  {
    icon: CheckCircle2,
    title: '100% Original Development',
    description: 'All prototype coding and physical circuit assembly must happen during the hackathon. Pre-existing full solutions are strictly prohibited.',
    tag: 'Integrity',
  },

  {
    icon: Ban,
    title: 'Plagiarism Policy',
    description: 'Direct plagiarism of existing GitHub projects or commercial products will result in instant disqualification and disciplinary review.',
    tag: 'Strict',
  },
];

export default function Rules() {
  return (
    <section id="rules" className="section-padding relative">
      <div className="container-custom">
        {/* Header */}
        <div className="w-full flex flex-col items-center justify-center text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bist-royal/10 border border-bist-royal/20 text-bist-royal text-xs font-semibold uppercase tracking-widest mb-3">
            <span>Official Criteria</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-text-primary text-center w-full">
            Rules &amp; <span className="gradient-text-blue">Eligibility</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto text-sm sm:text-base text-center">
            Please ensure your team strictly adheres to Smart India Hackathon guidelines and BIST internal qualification standards.
          </p>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl mx-auto">
          {rules.map((rule, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-5 card-hover flex flex-col items-center justify-between text-center border border-white/5 hover:border-bist-royal/30 transition-all"
              data-aos="fade-up"
              data-aos-delay={(i % 4) * 60}
            >
              <div className="flex flex-col items-center w-full">
                <div className="flex items-center justify-between w-full gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-bist-royal/15 flex items-center justify-center shrink-0">
                    <rule.icon className="w-5 h-5 text-bist-royal" />
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-dark-900 text-bist-gold border border-bist-gold/20">
                    {rule.tag}
                  </span>
                </div>
                <h3 className="font-display text-sm md:text-base font-bold text-text-primary mb-2 leading-tight text-center">
                  {rule.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed text-center">
                  {rule.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Guidelines Callout */}
        <div className="mt-10 text-center" data-aos="fade-up">
          <a
            href="https://sih.gov.in/letters/2026/SIH%202026%20Guidelines.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-bist-gold hover:text-bist-gold-light hover:underline"
          >
            Download complete SIH 2026 Guidelines PDF <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
