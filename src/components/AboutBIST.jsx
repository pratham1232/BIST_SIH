import { GraduationCap, Eye, Target } from 'lucide-react';

export default function AboutBIST() {
  return (
    <section id="about-bist" className="section-padding relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-bist-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-bist-navy/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />

      <div className="container-custom relative">
        {/* Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="text-sm font-semibold text-bist-gold uppercase tracking-widest">Our Institute</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-text-primary">
            About <span className="gradient-text-blue">BIST</span>
          </h2>
          <div className="flex justify-center mt-3">
            <span className="bist-accent-line" />
          </div>
        </div>

        {/* Intro */}
        <div className="w-full max-w-3xl mx-auto text-center mb-12" data-aos="fade-up" data-aos-delay="100">
          <div className="inline-flex items-center gap-3 mb-6 px-5 py-2.5 rounded-xl bg-bist-navy/30 border border-bist-gold/10">
            <GraduationCap className="w-6 h-6 text-bist-gold" />
            <span className="font-display text-base font-semibold text-text-primary tracking-wide">
              Bansal Institute of Science &amp; Technology, Bhopal
            </span>
          </div>
          <p className="text-text-secondary leading-relaxed text-base md:text-lg">
            Established in <strong className="text-bist-gold">2000</strong> under the aegis of{' '}
            <strong className="text-text-primary">Shriniwas Education Society</strong>, BIST has been
            at the forefront of technical education in Central India. Listed among the{' '}
            <strong className="text-text-primary">top BE/B.Tech colleges in Bhopal, M.P.</strong> with
            best placement records, BIST is committed to nurturing globally competent innovators,
            researchers, and entrepreneurs — producing leaders who contribute value to a
            knowledge-based economy and society.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
          {/* Vision */}
          <div className="glass rounded-2xl p-8 card-hover border border-bist-gold/10 text-center flex flex-col items-center" data-aos="fade-right" data-aos-delay="200">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-bist-gold/20 to-bist-gold-dark/20 flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-bist-gold" />
            </div>
            <h3 className="font-display text-xl font-bold text-text-primary mb-3 flex items-center justify-center gap-2">
              <span className="bist-accent-line !w-6" />
              Our Vision
            </h3>
            <p className="text-text-secondary leading-relaxed text-sm md:text-base text-center">
              To become a front-runner in bringing out globally competent innovators, researchers,
              and entrepreneurs and thereby contribute value to the knowledge-based economy and society.
            </p>
          </div>

          {/* Mission */}
          <div className="glass rounded-2xl p-8 card-hover border border-bist-royal/10 text-center flex flex-col items-center" data-aos="fade-left" data-aos-delay="300">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-bist-royal/20 to-accent-cyan/20 flex items-center justify-center mb-5">
              <Target className="w-6 h-6 text-bist-royal" />
            </div>
            <h3 className="font-display text-xl font-bold text-text-primary mb-3 flex items-center justify-center gap-2">
              <span className="bist-accent-line !w-6 !bg-gradient-to-r from-bist-royal to-accent-cyan" />
              Our Mission
            </h3>
            <ul className="space-y-2 text-sm text-text-secondary text-left w-full">
              <li className="flex items-start gap-2">
                <span className="text-bist-gold mt-1">→</span>
                Impart quality education with a strong foundation in technical and professional skills.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-bist-gold mt-1">→</span>
                Develop student and faculty talents through research, innovation, and real-world problem solving.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-bist-gold mt-1">→</span>
                Solve complex technological problems for the betterment of industry and society.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-bist-gold mt-1">→</span>
                Instil ethical values, leadership, and entrepreneurial spirit in every graduate.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
