import { User } from 'lucide-react';

/* PLACEHOLDER: Replace with actual mentor/jury data */
const mentors = [
  {
    name: 'Dr. Rajesh Sharma',
    designation: 'Head of Department, CSE',
    expertise: 'AI & Machine Learning',
    type: 'Jury',
  },
  {
    name: 'Prof. Anita Verma',
    designation: 'Associate Professor, IT',
    expertise: 'Cybersecurity',
    type: 'Mentor',
  },
  {
    name: 'Dr. Sunil Patel',
    designation: 'Professor, ECE',
    expertise: 'IoT & Embedded Systems',
    type: 'Jury',
  },
  {
    name: 'Ms. Priya Nair',
    designation: 'Industry Expert',
    expertise: 'Product Design & UX',
    type: 'Mentor',
  },
  {
    name: 'Dr. Vikram Singh',
    designation: 'Dean, R&D',
    expertise: 'Data Science',
    type: 'Jury',
  },
  {
    name: 'Mr. Arjun Mehta',
    designation: 'CTO, TechStartup Inc.',
    expertise: 'Full-Stack Development',
    type: 'Mentor',
  },
  {
    name: 'Dr. Kavita Joshi',
    designation: 'Associate Professor, CSE',
    expertise: 'Cloud Computing',
    type: 'Mentor',
  },
  {
    name: 'Mr. Rohan Gupta',
    designation: 'Senior Engineer, Google',
    expertise: 'System Design',
    type: 'Jury',
  },
];

export default function Mentors() {
  return (
    <section id="mentors" className="section-padding relative">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-bist-royal/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-sm font-semibold text-bist-gold uppercase tracking-widest">Expert Panel</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4 text-text-primary">
            Mentors & <span className="gradient-text">Jury</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Learn from the best. Our mentors and jury members bring decades of
            academic and industry experience.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mentors.map((mentor, i) => (
            <div
              key={i}
              className="group glass rounded-2xl p-6 text-center card-hover"
              data-aos="fade-up"
              data-aos-delay={i * 60}
            >
              {/* Avatar */}
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-dark-500 to-dark-400 flex items-center justify-center mb-4 ring-2 ring-white/5 group-hover:ring-bist-gold/20 transition-all">
                <User className="w-8 h-8 text-text-muted group-hover:text-bist-gold transition-colors" />
              </div>

              {/* Info */}
              <h3 className="font-display text-base font-bold text-text-primary mb-1">
                {mentor.name}
              </h3>
              <p className="text-xs text-text-muted mb-3">{mentor.designation}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-2.5 py-1 rounded-full bg-bist-royal/10 text-bist-royal text-xs font-medium">
                  {mentor.expertise}
                </span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  mentor.type === 'Jury'
                    ? 'bg-bist-gold/10 text-bist-gold'
                    : 'bg-green-500/10 text-green-400'
                }`}>
                  {mentor.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
