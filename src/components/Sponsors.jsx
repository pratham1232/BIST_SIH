/* PLACEHOLDER: Replace with actual sponsor logos */
const sponsors = [
  { name: 'Sponsor 1', initials: 'S1' },
  { name: 'Sponsor 2', initials: 'S2' },
  { name: 'Sponsor 3', initials: 'S3' },
  { name: 'Sponsor 4', initials: 'S4' },
  { name: 'Sponsor 5', initials: 'S5' },
  { name: 'Sponsor 6', initials: 'S6' },
];

export default function Sponsors() {
  return (
    <section id="sponsors" className="section-padding relative">
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="text-sm font-semibold text-bist-gold uppercase tracking-widest">Partners</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4 text-text-primary">
            Our <span className="gradient-text">Sponsors</span>
          </h2>
          <p className="text-text-secondary">
            This event is made possible by the generous support of our sponsors.
          </p>
        </div>

        {/* Logo Strip */}
        <div
          className="flex flex-wrap justify-center items-center gap-6 md:gap-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {sponsors.map((sponsor, i) => (
            <div
              key={i}
              className="group w-28 h-20 md:w-36 md:h-24 rounded-2xl bg-dark-700/50 border border-white/5 flex items-center justify-center hover:border-bist-gold/20 transition-all duration-300 cursor-pointer hover:bg-dark-600/50"
            >
              {/* Placeholder: Replace with actual logo images */}
              <span className="font-display text-xl md:text-2xl font-bold text-text-muted/30 group-hover:text-text-muted/60 transition-colors">
                {sponsor.initials}
              </span>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-text-muted mt-8" data-aos="fade-up" data-aos-delay="200">
          Interested in sponsoring? Contact us at{' '}
          <a href="mailto:singhanvesh@gmail.com" className="text-bist-gold hover:underline">
            singhanvesh@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
