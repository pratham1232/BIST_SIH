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
    <section id="rules" className="rules-section">
      <div className="rules-container">
        {/* Header */}
        <div className="rules-header" data-aos="fade-up">
          <div className="rules-badge">
            <span>Official Criteria</span>
          </div>
          <h2 className="rules-title">
            Rules &amp; <span className="gradient-text-blue">Eligibility</span>
          </h2>
          <p className="rules-description">
            Please ensure your team strictly adheres to Smart India Hackathon guidelines and BIST internal qualification standards.
          </p>
        </div>

        {/* Rules Grid */}
        <div className="rules-grid">
          {rules.map((rule, i) => (
            <div
              key={i}
              className="rule-card"
              data-aos="fade-up"
              data-aos-delay={(i % 4) * 60}
            >
              <div className="rule-card-header">
                <div className="rule-icon-box">
                  <rule.icon style={{ width: 20, height: 20 }} />
                </div>
                <span className="rule-tag">{rule.tag}</span>
              </div>
              <h3 className="rule-title">{rule.title}</h3>
              <p className="rule-text">{rule.description}</p>
            </div>
          ))}
        </div>

        {/* Guidelines Callout */}
        <div className="rules-callout" data-aos="fade-up">
          <a
            href="https://sih.gov.in/letters/2026/SIH%202026%20Guidelines.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rules-download-btn"
          >
            Download complete SIH 2026 Guidelines PDF <ExternalLink style={{ width: 16, height: 16 }} />
          </a>
        </div>
      </div>
    </section>
  );
}
