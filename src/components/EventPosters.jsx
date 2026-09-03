export default function EventPosters() {
  return (
    <section id="event-posters" className="posters-section">
      {/* Decorative background blobs */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '80%', height: '100%',
        background: 'radial-gradient(ellipse at center, rgba(56,189,248,0.07) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <div className="posters-container">
        {/* Section Header */}
        <div className="posters-header" data-aos="fade-up">
          <div className="posters-badge">
            <span>📢 Official Event Posters</span>
          </div>
          <h2 className="posters-title">
            Mark Your <span className="gradient-text">Calendar</span>
          </h2>
          <p className="posters-subtitle">
            Official posters for the BIST Internal Hackathon 2026 — qualifier for Smart India Hackathon 2026.
          </p>
        </div>

        {/* Posters Grid */}
        <div className="posters-grid">
          {/* Landscape Poster */}
          <div className="poster-card poster-landscape-card" data-aos="fade-up" data-aos-delay="100">
            <div className="poster-card-inner">
              <div className="poster-tag">
                <span>🖥️ Landscape</span>
              </div>
              <a href="/poster-landscape.jpg" target="_blank" rel="noopener noreferrer" className="poster-img-link">
                <img
                  src="/poster-landscape.jpg"
                  alt="BIST Internal Hackathon 2026 – Official Landscape Poster"
                  className="poster-img"
                  loading="lazy"
                />
                <div className="poster-overlay">
                  <span className="poster-overlay-text">Click to view full size ↗</span>
                </div>
              </a>
            </div>
          </div>

          {/* Portrait Poster */}
          <div className="poster-card poster-portrait-card" data-aos="fade-up" data-aos-delay="200">
            <div className="poster-card-inner">
              <div className="poster-tag">
                <span>📱 Portrait</span>
              </div>
              <a href="/poster-portrait.jpg" target="_blank" rel="noopener noreferrer" className="poster-img-link">
                <img
                  src="/poster-portrait.jpg"
                  alt="BIST Internal Hackathon 2026 – Official Portrait Poster"
                  className="poster-img"
                  loading="lazy"
                />
                <div className="poster-overlay">
                  <span className="poster-overlay-text">Click to view full size ↗</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Quick Info Strip */}
        <div className="posters-info-strip" data-aos="fade-up" data-aos-delay="300">
          <div className="posters-info-item">
            <span className="posters-info-icon">📅</span>
            <div>
              <span className="posters-info-label">Dates</span>
              <span className="posters-info-value">17th &amp; 18th September 2026</span>
            </div>
          </div>
          <div className="posters-info-divider" />
          <div className="posters-info-item">
            <span className="posters-info-icon">🕐</span>
            <div>
              <span className="posters-info-label">Time</span>
              <span className="posters-info-value">9:40 AM – 5:00 PM</span>
            </div>
          </div>
          <div className="posters-info-divider" />
          <div className="posters-info-item">
            <span className="posters-info-icon">📍</span>
            <div>
              <span className="posters-info-label">Venue</span>
              <span className="posters-info-value">Visvesvaraya Auditorium, BIST</span>
            </div>
          </div>
          <div className="posters-info-divider" />
          <div className="posters-info-item">
            <span className="posters-info-icon">🎓</span>
            <div>
              <span className="posters-info-label">Eligibility</span>
              <span className="posters-info-value">BIST Students Only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
