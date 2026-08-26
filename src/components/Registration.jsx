import { ExternalLink, Calendar, MapPin, Clock, Users, FileText, CheckCircle2, Sparkles } from 'lucide-react';

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSey63JyOLQn1SFFSECkeKNEw_pjKs7h2wCYiRLNEjUdUSE9iA/viewform?usp=sharing&ouid=111216304201290884074";

const steps = [
  { step: '1', text: 'Click the registration button below to open the Google Form.' },
  { step: '2', text: 'Fill in your team details — Team name, leader info, and all 6 members.' },
  { step: '3', text: 'Select your preferred SIH problem statement theme (Software / Hardware).' },
  { step: '4', text: 'Submit the form before 29th August 2026 (deadline).' },
  { step: '5', text: 'Receive confirmation email and prepare your 5-slide Idea PPT for screening.' },
];

const keyDetails = [
  { icon: Calendar, label: 'Event Dates', value: '10th – 15th September 2026' },
  { icon: MapPin, label: 'Venue', value: 'BIST Auditorium, Bhopal' },
  { icon: Clock, label: 'Registration Deadline', value: '29th August 2026', highlight: true },
  { icon: Users, label: 'Team Size', value: '6 Members (Min. 1 Female)' },
  { icon: FileText, label: 'Themes Available', value: '18 Official SIH Categories' },
];

export default function Registration() {
  return (
    <section id="register" className="section-padding relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-bist-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-bist-royal/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative !max-w-5xl">
        {/* Header */}
        <div className="w-full flex flex-col items-center justify-center text-center mb-10" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bist-gold/10 border border-bist-gold/20 text-bist-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Registrations Open</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-text-primary text-center w-full">
            Register Your <span className="gradient-text">Team</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto text-xs sm:text-sm text-center">
            Register via the official Google Form. Form your 6-member team and submit before the deadline.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left: Event Details Card */}
          <div className="glass rounded-3xl p-6 sm:p-8 border border-white/10" data-aos="fade-right">
            <h3 className="font-display text-lg font-bold text-text-primary mb-6 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-bist-gold" />
              Event Details
            </h3>

            <div className="space-y-4">
              {keyDetails.map((detail, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 p-3.5 rounded-xl ${
                    detail.highlight
                      ? 'bg-rose-500/10 border border-rose-500/20'
                      : 'bg-dark-800/70 border border-white/5'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    detail.highlight ? 'bg-rose-500/20' : 'bg-bist-gold/10'
                  }`}>
                    <detail.icon className={`w-4.5 h-4.5 ${detail.highlight ? 'text-rose-400' : 'text-bist-gold'}`} />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-text-muted font-semibold block">
                      {detail.label}
                    </span>
                    <span className={`text-sm font-bold ${detail.highlight ? 'text-rose-400' : 'text-text-primary'}`}>
                      {detail.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Steps + Register CTA */}
          <div className="glass rounded-3xl p-6 sm:p-8 border border-bist-gold/20 flex flex-col justify-between" data-aos="fade-left">
            <div>
              <h3 className="font-display text-lg font-bold text-text-primary mb-5 flex items-center gap-2">
                <FileText className="w-5 h-5 text-bist-royal" />
                How to Register
              </h3>

              <div className="space-y-3 mb-8">
                {steps.map((s, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-bist-gold/20 text-bist-gold flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {s.step}
                    </span>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Big CTA Button */}
            <div className="space-y-3">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full !py-4 text-base sm:text-lg font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-bist-gold/25 hover:shadow-bist-gold/40 transition-all"
              >
                <ExternalLink className="w-5 h-5" />
                Open Registration Form
              </a>
              <p className="text-center text-[11px] text-text-muted">
                Opens Google Forms in a new tab • Free Registration • No Fee
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
