import React, { useState } from 'react';
import '../../styles/sections.css';

interface ContactProps {
  onBack: () => void;
}

const Contact: React.FC<ContactProps> = ({ onBack }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ninad.deodhare@email.com').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="section-screen">
      <div className="section-topbar">
        <div className="section-breadcrumb">
          <span>NN OS</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-active">Contact</span>
        </div>
        <div className="section-topbar-right">
          <button className="back-btn" onClick={onBack}>← BACK</button>
        </div>
      </div>

      <div className="section-header">
        <div className="section-tag">// CHANNEL 05 — SETTINGS & INFO</div>
        <div className="section-title">
          <span className="section-title-glow">Contact</span>
        </div>
      </div>

      <div className="section-content">
        <div className="contact-layout">
          {/* Left: Contact Info */}
          <div className="contact-info-card">
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '8px',
              color: 'var(--neon-cyan)',
              letterSpacing: '3px',
              marginBottom: '4px'
            }}>
              📡 COMMUNICATION CHANNELS
            </div>

            <a href="mailto:ninad.deodhare@email.com" className="contact-row">
              <span className="contact-icon">📧</span>
              <div>
                <div className="contact-label">EMAIL</div>
                <div className="contact-value">2025.ninadd@isu.ac.in</div>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/ninad-deodhare-595b383a8/"
              target="_blank"
              rel="noreferrer"
              className="contact-row"
            >
              <span className="contact-icon">💼</span>
              <div>
                <div className="contact-label">LINKEDIN</div>
                <div className="contact-value">linkedin.com/in/ninad-deodhare</div>
              </div>
            </a>

            <a
              href="https://github.com/ninad2008"
              target="_blank"
              rel="noreferrer"
              className="contact-row"
            >
              <span className="contact-icon">🐙</span>
              <div>
                <div className="contact-label">GITHUB</div>
                <div className="contact-value">github.com/ninad-deodhare</div>
              </div>
            </a>

            <div className="contact-row" onClick={handleCopyEmail} style={{ cursor: 'pointer' }}>
              <span className="contact-icon">📋</span>
              <div>
                <div className="contact-label">QUICK COPY EMAIL</div>
                <div className="contact-value" style={{ color: copied ? '#00ff88' : undefined }}>
                  {copied ? '✓ Copied to clipboard!' : 'Click to copy email address'}
                </div>
              </div>
            </div>

            <div className="contact-social-row" style={{ marginTop: '4px' }}>
              <a href="https://github.com/ninad2008" target="_blank" rel="noreferrer" className="social-link" title="GitHub">🐙</a>
              <a href="https://www.linkedin.com/in/ninad-deodhare-595b383a8/" target="_blank" rel="noreferrer" className="social-link" title="LinkedIn">💼</a>
              <a href="mailto:2025.ninadd@isu.ac.in" className="social-link" title="Email">📧</a>
              <a href="#" className="social-link" title="Twitter">🐦</a>
            </div>
          </div>

          {/* Right: CTA + Status */}
          <div className="contact-right">
            <div className="contact-cta" style={{ flex: 1 }}>
              <div style={{ fontSize: '40px', animation: 'floatY 3s ease-in-out infinite' }}>📡</div>
              <div className="contact-cta-title">LET'S BUILD TOGETHER</div>
              <div className="contact-cta-sub">
                I'm open to internships, freelance projects, collaborations,
                and full-time opportunities. Let's create something amazing!
              </div>
              <button className="connect-btn" onClick={handleCopyEmail}>
                <span>⚡</span>
                <span>{copied ? 'EMAIL COPIED!' : 'CONNECT NOW'}</span>
              </button>
            </div>

            <div style={{
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '14px',
              backdropFilter: 'blur(10px)',
              animation: 'slideInRight 0.6s ease 0.2s both'
            }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '8px',
                color: 'var(--neon-cyan)',
                letterSpacing: '3px',
                marginBottom: '10px'
              }}>
                ⚙️ SYSTEM INFO
              </div>

              {[
                ['NAME', 'Ninad N. Deodhare'],
                ['ROLE', 'Software Developer'],
                ['STATUS', '🟢 AVAILABLE'],
                ['LOCATION', '🇮🇳 India'],
                ['TIMEZONE', 'IST (UTC +5:30)'],
                ['RESPONSE', '< 24 hours'],
              ].map(([label, val]) => (
                <div key={label} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 0',
                  borderBottom: '1px solid rgba(0,212,255,0.05)',
                  fontFamily: 'var(--font-mono)',
                }}>
                  <span style={{ fontSize: '8px', color: 'var(--text-dim)', letterSpacing: '1px' }}>{label}</span>
                  <span style={{ fontSize: 'clamp(8px, 1vw, 10px)', color: 'var(--text-secondary)' }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
