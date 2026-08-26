import { FileText, UserCheck, Code2, UploadCloud, CheckCircle2, Trophy, ArrowRight, Users, BookOpen, Settings, HelpCircle } from 'lucide-react';

const sihSteps = [
  {
    step: 'Step 1',
    icon: UserCheck,
    title: 'Registration of SPOCs',
    date: 'June – August 2026',
    edition: 'National Level',
    description: 'Single Point of Contact (SPOC) registration by Higher Educational Institutions (HEIs) on the official SIH portal for authentication.',
    highlights: ['HEI Verification', 'SPOC Credentials', 'Portal Access'],
  },
  {
    step: 'Step 2',
    icon: BookOpen,
    title: 'SIH Problem Statement Launch',
    date: 'July – August 2026',
    edition: 'National Portal',
    description: 'Release of official problem statements submitted by Central Ministries, State Departments, PSUs, and Industry Partners.',
    highlights: ['Software Track PS', 'Hardware Track PS', 'Theme Categories'],
  },
  {
    step: 'Step 3',
    icon: UploadCloud,
    title: 'BIST Hackathon Registration',
    date: 'Till 29th August 2026',
    edition: 'BIST Qualifier',
    description: 'Registration opens for student teams (6 members, min 1 female) on the BIST Google Form to select problem themes.',
    highlights: ['Deadline: 29th Aug', '6 Members per Team', 'Min 1 Female Member'],
  },
  {
    step: 'Step 4',
    icon: Code2,
    title: 'BIST Internal Campus Hackathon',
    date: '10th – 15th September 2026',
    edition: 'BIST Auditorium',
    description: 'Continuous coding, building, and pitching at the BIST Auditorium to select BIST top entries.',
    highlights: ['BIST Auditorium Venue', 'Prototype Demos', 'Internal Screening'],
    isCurrent: true,
  },
  {
    step: 'Step 5',
    icon: CheckCircle2,
    title: 'Report Compilation & Nomination',
    date: 'September 15 – 20, 2026',
    edition: 'BIST Evaluation',
    description: 'College SPOC compiles internal round reports and nominates top 30 selected teams + 5 waitlisted teams for portal entry.',
    highlights: ['Top 30 Teams Chosen', '5 Waitlisted Teams', 'Screening Report'],
  },
  {
    step: 'Step 6',
    icon: UploadCloud,
    title: 'Submission of Ideas on Portal',
    date: 'August – September 2026',
    edition: 'National Portal',
    description: 'College SPOC uploads selected team ideas and official 5-slide presentation PPTs to the national SIH portal for screening.',
    highlights: ['Idea PPT Upload', 'SPOC Authentication', 'Nominated Entries'],
  },
  {
    step: 'Step 7',
    icon: FileText,
    title: 'Screening of Ideas',
    date: 'September – October 2026',
    edition: 'Evaluation Phase',
    description: 'Vetting of submitted ideas by Ministry experts and industry evaluators based on feasibility, tech stack, and impact.',
    highlights: ['National Screening', 'Technical Feasibility', 'Innovation Quotient'],
  },
  {
    step: 'Step 8',
    icon: Trophy,
    title: 'Result Publication',
    date: 'October 2026',
    edition: 'National Portal',
    description: 'Official release of shortlisted teams for the Grand Finale round on the smart India hackathon portal.',
    highlights: ['Result Dashboard', 'Finalist List', 'Nodal Center Assignment'],
  },
  {
    step: 'Step 9',
    icon: Users,
    title: 'Mentoring & Training Sessions',
    date: 'November 2026',
    edition: 'Preparation Phase',
    description: 'Shortlisted finalist teams attend bootcamps, workshops, and mentoring sessions led by domain experts to refine prototypes.',
    highlights: ['Industry Mentors', 'Mock Pitches', 'Technical Refinement'],
  },
  {
    step: 'Step 10',
    icon: CheckCircle2,
    title: 'Announcement of Shortlisted Students',
    date: 'November 2026',
    edition: 'Final Briefing',
    description: 'Final confirmation of participating students, travel arrangements, and nodal center logistics published for the Grand Finale.',
    highlights: ['Travel Logistics', 'Identity Verification', 'Nodal Guidelines'],
  },
  {
    step: 'Step 11',
    icon: Trophy,
    title: 'SIH Grand Finale',
    date: 'December 2026',
    edition: 'Grand Finale Round',
    description: '36-hour non-stop hacking at assigned Nodal Centers across India. Winner announcement and cash prize distribution.',
    highlights: ['36 Hours Non-Stop', '₹1,00,000 Prize per PS', 'National Recognition'],
    highlight: true,
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-bist-gold/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-bist-royal/5 rounded-full blur-3xl translate-y-1/3 translate-x-1/3 pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bist-royal/10 border border-bist-royal/25 text-bist-royal text-xs font-semibold uppercase tracking-widest mb-3">
            <span>Official 11-Stage SIH Process Flow</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-text-primary">
            Process Flow &amp; <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-sm sm:text-base">
            Detailed 11-stage journey from SPOC registration to the national 36-hour Grand Finale in December 2026.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical central line (desktop) / Left line (mobile) */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-bist-gold via-bist-navy-light to-bist-royal opacity-40" />

          <div className="space-y-10 md:space-y-16">
            {sihSteps.map((phase, i) => {
              const isEven = i % 2 === 0;
              return (
                <div
                  key={phase.step}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                  data-aos={isEven ? 'fade-left' : 'fade-right'}
                  data-aos-delay={(i % 5) * 50}
                >
                  {/* Left / Right Card Container with sufficient spacing to avoid overlapping the center line */}
                  <div className={`w-full md:w-1/2 pl-14 md:pl-0 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                    <div
                      className={`glass rounded-2xl p-6 md:p-7 card-hover border transition-all ${
                        phase.highlight
                          ? 'border-bist-gold/40 glow-gold bg-bist-gold/5'
                          : phase.isCurrent
                          ? 'border-bist-royal/40 glow-navy bg-bist-royal/5'
                          : 'border-white/5 hover:border-bist-gold/20'
                      }`}
                    >
                      {/* Step Header */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-bist-navy/70 text-bist-gold border border-bist-gold/20">
                          {phase.step}
                        </span>
                        <span className="text-xs font-medium text-text-muted">
                          {phase.date}
                        </span>
                      </div>

                      <h3 className="font-display text-lg md:text-xl font-bold text-text-primary mb-1">
                        {phase.title}
                      </h3>
                      <span className="text-xs font-semibold text-bist-royal mb-3 inline-block">
                        {phase.edition}
                      </span>

                      <p className="text-xs md:text-sm text-text-secondary leading-relaxed mb-4">
                        {phase.description}
                      </p>

                      {/* Bullet Highlights */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                        {phase.highlights.map((h, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-dark-900/80 text-text-secondary border border-white/5"
                          >
                            ✓ {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Central Node Badge */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-6 w-10 h-10 md:w-12 md:h-12 rounded-full bg-dark-800 border-2 border-bist-gold flex items-center justify-center z-10 shadow-lg shadow-black/50">
                    <phase.icon className="w-5 h-5 text-bist-gold" />
                  </div>

                  {/* Spacer for desktop opposite side */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Process Flow Summary CTA */}
        <div className="mt-14 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-4 p-4 rounded-2xl glass border border-white/10">
            <span className="text-xs sm:text-sm text-text-secondary font-medium">
              Want to understand the complete institutional SPOC workflow?
            </span>
            <a
              href="https://sih.gov.in/letters/SIH2025-Guidelines-College-SPOC-updated.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-bist-gold hover:underline inline-flex items-center gap-1"
            >
              View Official SIH Guidelines PDF <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
