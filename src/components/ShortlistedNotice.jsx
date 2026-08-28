import { Megaphone, Download, AlertTriangle, FileText, CheckCircle2, Stamp, UserCheck, ExternalLink } from 'lucide-react';

const NOMINATION_PDF_PATH = "/documents/SIH-2026-Nomination-Letter.pdf";

export default function ShortlistedNotice() {
  return (
    <section id="shortlisted-notice" className="notice-section" data-aos="fade-up">
      <div className="notice-container">
        <div className="notice-card">
          {/* Subtle decorative glow & accents */}
          <div className="notice-glow" />

          {/* Top Banner Tag */}
          <div className="notice-header-row">
            <div className="notice-badge">
              <span className="notice-badge-ping">
                <span className="notice-badge-ping-anim" />
                <span className="notice-badge-ping-dot" />
              </span>
              <Megaphone style={{ width: 16, height: 16, color: 'var(--color-bist-gold)' }} />
              <span>Official Announcement · SIH 2026</span>
            </div>
            <span className="notice-date-tag">Action Required</span>
          </div>

          {/* Title */}
          <h2 className="notice-title">
            Notice for BIST Internal Hackathon{' '}
            <span className="gradient-text">Shortlisted SIH 2026 Teams</span>
          </h2>

          <p className="notice-lead">
            The official nomination letter for{' '}
            <strong>teams/students shortlisted in the BIST Internal Hackathon for SIH 2026</strong> is available here.
          </p>

          {/* Mandatory Criteria Alert Box */}
          <div className="notice-alert-box">
            <div className="notice-alert-icon">
              <AlertTriangle style={{ width: 22, height: 22 }} />
            </div>
            <div className="notice-alert-text">
              <strong>⚠️ Important:</strong> This notice &amp; nomination process is{' '}
              <span className="notice-alert-highlight">ONLY for teams/students shortlisted in the BIST Internal Hackathon</span>.
            </div>
          </div>

          {/* Action Steps Grid */}
          <div className="notice-steps-container">
            <h3 className="notice-steps-title">
              Shortlisted students are requested to complete the following steps:
            </h3>

            <div className="notice-steps-grid">
              {/* Step 1 */}
              <div className="notice-step-item">
                <div className="notice-step-num">1</div>
                <div className="notice-step-content">
                  <div className="notice-step-heading">
                    <FileText style={{ width: 16, height: 16, color: 'var(--color-bist-gold)' }} />
                    <h4>Download Letter</h4>
                  </div>
                  <p>
                    <strong>Download the official nomination letter</strong> template using the button below.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="notice-step-item">
                <div className="notice-step-num">2</div>
                <div className="notice-step-content">
                  <div className="notice-step-heading">
                    <Stamp style={{ width: 16, height: 16, color: '#f59e0b' }} />
                    <h4>Sign &amp; Seal</h4>
                  </div>
                  <p>
                    Fill in your team details and get the required{' '}
                    <strong>Director Sir's signature and official college seal</strong>.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="notice-step-item">
                <div className="notice-step-num">3</div>
                <div className="notice-step-content">
                  <div className="notice-step-heading">
                    <UserCheck style={{ width: 16, height: 16, color: '#10b981' }} />
                    <h4>Submit to SPOC</h4>
                  </div>
                  <p>
                    Submit the completed, signed, and stamped document to the{' '}
                    <strong>College SPOC</strong> for final portal verification.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Download Action Bar */}
          <div className="notice-action-bar">
            <div className="notice-file-info">
              <CheckCircle2 style={{ width: 18, height: 18, color: '#10b981', flexShrink: 0 }} />
              <span>
                Official Template Format (SIH 2026) · <strong>PDF Document</strong>
              </span>
            </div>

            <div className="notice-btn-group">
              <a
                href={NOMINATION_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="notice-btn-secondary"
              >
                <ExternalLink style={{ width: 16, height: 16 }} />
                <span>View Letter</span>
              </a>

              <a
                href={NOMINATION_PDF_PATH}
                download="SIH-2026-Nomination-Letter.pdf"
                className="notice-btn-primary"
              >
                <Download style={{ width: 18, height: 18 }} />
                <span>Download Official Letter</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
