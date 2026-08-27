import { GraduationCap, Eye, Target } from 'lucide-react';

export default function AboutBIST() {
  return (
    <section id="about-bist" className="bist-section">
      {/* Subtle background accents */}
      <div style={{
        position: 'absolute', top: 0, right: 0, width: '24rem', height: '24rem',
        backgroundColor: 'rgba(56, 189, 248, 0.05)', borderRadius: '9999px',
        filter: 'blur(48px)', transform: 'translate(50%, -50%)', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, width: '20rem', height: '20rem',
        backgroundColor: 'rgba(15, 23, 42, 0.1)', borderRadius: '9999px',
        filter: 'blur(48px)', transform: 'translate(-33%, 33%)', pointerEvents: 'none'
      }} />

      <div className="bist-container" style={{ position: 'relative' }}>
        {/* Header */}
        <div className="bist-header" data-aos="fade-up">
          <span className="bist-badge">Our Institute</span>
          <h2 className="bist-title">
            About <span className="gradient-text-blue">BIST</span>
          </h2>
        </div>

        {/* Intro */}
        <div className="bist-intro" data-aos="fade-up" data-aos-delay="100">
          <div className="bist-intro-badge">
            <GraduationCap style={{ width: 20, height: 20, color: 'var(--color-bist-gold)' }} />
            <span>Bansal Institute of Science &amp; Technology, Bhopal</span>
          </div>
          <p className="bist-intro-text">
            Established in <strong style={{ color: 'var(--color-bist-gold)' }}>2000</strong> under the aegis of{' '}
            <strong style={{ color: 'var(--color-text-primary)' }}>Shriniwas Education Society</strong>, BIST has been
            at the forefront of technical education in Central India. Listed among the{' '}
            <strong style={{ color: 'var(--color-text-primary)' }}>top BE/B.Tech colleges in Bhopal, M.P.</strong> with
            best placement records, BIST is committed to nurturing globally competent innovators,
            researchers, and entrepreneurs — producing leaders who contribute value to a
            knowledge-based economy and society.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="bist-cards">
          {/* Vision */}
          <div className="bist-card vision" data-aos="fade-right" data-aos-delay="200">
            <div className="bist-card-icon-wrapper">
              <Eye style={{ width: 20, height: 20, color: 'var(--color-bist-gold)' }} />
            </div>
            <h3 className="bist-card-title">Our Vision</h3>
            <p className="bist-card-description">
              To become a front-runner in bringing out globally competent innovators, researchers,
              and entrepreneurs and thereby contribute value to the knowledge-based economy and society.
            </p>
          </div>

          {/* Mission */}
          <div className="bist-card mission" data-aos="fade-left" data-aos-delay="300">
            <div className="bist-card-icon-wrapper">
              <Target style={{ width: 20, height: 20, color: 'var(--color-bist-royal)' }} />
            </div>
            <h3 className="bist-card-title">Our Mission</h3>
            <div className="bist-card-list">
              <div className="bist-card-list-item">
                <span className="bist-bullet-icon">⚡</span>
                <span>Impart quality education with a strong foundation in technical and professional skills.</span>
              </div>
              <div className="bist-card-list-item">
                <span className="bist-bullet-icon">⚡</span>
                <span>Develop student and faculty talents through research, innovation, and real-world problem solving.</span>
              </div>
              <div className="bist-card-list-item">
                <span className="bist-bullet-icon">⚡</span>
                <span>Solve complex technological problems for the betterment of industry and society.</span>
              </div>
              <div className="bist-card-list-item">
                <span className="bist-bullet-icon">⚡</span>
                <span>Instil ethical values, leadership, and entrepreneurial spirit in every graduate.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
