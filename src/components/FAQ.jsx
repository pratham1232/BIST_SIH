import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What is the team composition requirement according to SIH norms?',
    answer: 'Each team must consist of exactly 6 students from BIST (any engineering branch or year). In line with Smart India Hackathon guidelines, having at least ONE female student member in the team is mandatory.',
  },
  {
    question: 'Who is eligible to participate in the BIST Internal Hackathon?',
    answer: 'All currently enrolled undergraduate (B.Tech / BE) and postgraduate (M.Tech / MCA / MBA) students of Bansal Institute of Science & Technology, Bhopal are eligible. Valid college ID cards are mandatory.',
  },
  {
    question: 'How many teams from BIST will be nominated for the SIH Grand Finale?',
    answer: 'As per official SIH guidelines, BIST can nominate a maximum of 30 shortlisted teams (from both Software and Hardware categories) plus 5 waitlisted teams after the internal campus hackathon evaluation.',
  },
  {
    question: 'What is the format for the Idea Submission stage?',
    answer: 'Teams must submit their solution abstract using the official SIH 5-slide PPT format. It covers: Problem Statement title & ID, Proposed Solution & Methodology, Architecture / Flow diagram, Technology Stack & Hardware used, and Potential Impact / Feasibility.',
  },
  {
    question: 'Can teams select both Software and Hardware problem statements?',
    answer: 'A team can register for either a Software Edition Problem Statement or a Hardware Edition Problem Statement. Multi-domain interdisciplinary teams (e.g. CSE + EC + ME) are highly encouraged for Hardware tracks.',
  },
  {
    question: 'Is there any registration or nomination fee?',
    answer: 'No. Participation in the BIST Internal Hackathon and nomination to SIH is completely free for all BIST students.',
  },
  {
    question: 'What are the cash prizes awarded to SIH Grand Finale winners?',
    answer: 'In the SIH Grand Finale, winning teams for each Problem Statement are awarded a cash prize of ₹1,00,000 per problem statement by the respective ministry/industry partner, along with trophies and certificates.',
  },
  {
    question: 'Can code or components be pre-built before the hackathon?',
    answer: 'No. All core development must occur during the hackathon period. You may use open-source libraries, frameworks, APIs, and SDKs, but the application code and custom hardware wiring must be completed during the event.',
  },
  {
    question: 'Will hardware components or lab facilities be provided for Hardware teams?',
    answer: 'BIST IoT and Robotics laboratories will be accessible with standard equipment (soldering stations, oscilloscopes, 3D printers, power supplies). Teams should bring specific sensor kits, microcontrollers, or specialized modules.',
  },
  {
    question: 'Who will evaluate the internal campus round?',
    answer: 'The evaluation committee comprises BIST senior faculty, the College SPOC, industry technology leaders, and past SIH alumni winners who evaluate prototypes based on innovation, technical depth, and presentation clarity.',
  },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className={`faq-item${isOpen ? ' open' : ''}`}>
      <button onClick={onToggle} className="faq-trigger">
        <span className="faq-question">{faq.question}</span>
        <ChevronDown className="faq-icon" />
      </button>
      <div className="faq-answer-wrapper">
        <p className="faq-answer">{faq.answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        {/* Header */}
        <div className="faq-header" data-aos="fade-up">
          <div className="faq-badge">
            <HelpCircle style={{ width: 14, height: 14 }} />
            <span>Got Questions?</span>
          </div>
          <h2 className="faq-title">
            Frequently Asked <span className="gradient-text-blue">Questions</span>
          </h2>
          <p className="faq-description">
            Everything you need to know about team rules, internal screening, SIH nomination, and submission formats.
          </p>
        </div>

        {/* FAQ List */}
        <div className="faq-list" data-aos="fade-up" data-aos-delay="100">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
