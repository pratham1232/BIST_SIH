import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What is the team composition requirement according to SIH norms?',
    answer: 'Each team must consist of exactly 6 students from BIST (any engineering branch or year). In line with Smart India Hackathon guidelines, having at least ONE female student member in the team is mandatory.',
  },
  {
    step: 'Eligibility',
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
    <div className="glass rounded-xl border border-white/5 overflow-hidden transition-colors hover:border-bist-gold/20">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/3 transition-colors cursor-pointer"
      >
        <span className="font-medium text-text-primary text-sm md:text-base pr-4 leading-snug">
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-text-muted shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-bist-gold' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="px-5 pb-5 text-xs md:text-sm text-text-secondary leading-relaxed border-t border-white/5 pt-3">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-padding relative">
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Header - Ensure ample top spacing and line-height so heading is never clipped */}
        <div className="text-center mb-12 pt-2" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bist-royal/10 border border-bist-royal/20 text-bist-royal text-xs font-semibold uppercase tracking-widest mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-text-primary leading-normal sm:leading-tight py-1">
            Frequently Asked <span className="gradient-text-blue">Questions</span>
          </h2>
          <p className="text-text-secondary text-sm md:text-base max-w-xl mx-auto">
            Everything you need to know about team rules, internal screening, SIH nomination, and submission formats.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3" data-aos="fade-up" data-aos-delay="100">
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
