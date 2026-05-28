import React from 'react';
import Particles from '../Particles/Particles';
import '../../styles/sections.css';

interface AboutProps {
  onBack: () => void;
}

const About: React.FC<AboutProps> = ({ onBack }) => {
  return (
    <div className="section-screen">
      <Particles />
      {/* Topbar */}
      <div className="section-topbar">
        <div className="section-breadcrumb">
          <span>NN OS</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-active">About</span>
        </div>
        <div className="section-topbar-right">
          <button className="back-btn" onClick={onBack}>
            ← BACK
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="section-header">
        <div className="section-tag">// CHANNEL 01 — PERSONAL INFO</div>
        <div className="section-title">
          <span className="section-title-glow">About Me</span>
        </div>
      </div>

      {/* Content */}
      <div className="section-content">
        <div className="about-grid">
          {/* Bio Card */}
          <div className="about-card" style={{ gridColumn: '1 / -1' }}>
            <div className="about-card-label">📡 BROADCAST</div>
            <div className="about-card-title">Who Am I?</div>
            <div className="about-card-text">
              Passionate software developer focused on building creative, interactive user interfaces
              and immersive web experiences using <strong style={{ color: 'var(--neon-blue)' }}>React.js</strong> and
              modern web technologies. I believe that great code is not just functional — it should
              be an experience in itself.
            </div>
            <div className="about-stats-row">
              <div className="about-stat">
                <div className="about-stat-number">1+</div>
                <div className="about-stat-label">Years Learning</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-number">40+</div>
                <div className="about-stat-label">Projects Built</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-number">5+</div>
                <div className="about-stat-label">Technologies</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-number">∞</div>
                <div className="about-stat-label">Curiosity</div>
              </div>
            </div>
          </div>

          {/* Education Card */}
          <div className="about-card">
            <div className="about-card-label">🎓 EDUCATION</div>
            <div className="about-card-title">Academic Journey</div>
            <div className="about-highlights">
              <div className="about-highlight-item">
                <div className="about-highlight-dot" />
                <span>B.E. / B.Tech — Computer Engineering</span>
              </div>
              <div className="about-highlight-item">
                <div className="about-highlight-dot" />
                <span>Full-stack development coursework</span>
              </div>
              <div className="about-highlight-item">
                <div className="about-highlight-dot" />
                <span>Data structures & algorithms</span>
              </div>
              <div className="about-highlight-item">
                <div className="about-highlight-dot" />
                <span>UI/UX design principles</span>
              </div>
            </div>
          </div>

          {/* Interests Card */}
          <div className="about-card">
            <div className="about-card-label">🎯 INTERESTS</div>
            <div className="about-card-title">What I Love</div>
            <div className="about-highlights">
              <div className="about-highlight-item">
                <div className="about-highlight-dot" />
                <span>Creative Frontend Development</span>
              </div>
              <div className="about-highlight-item">
                <div className="about-highlight-dot" />
                <span>Interactive UI/UX Design</span>
              </div>
              <div className="about-highlight-item">
                <div className="about-highlight-dot" />
                <span>Open Source Contributions</span>
              </div>
              <div className="about-highlight-item">
                <div className="about-highlight-dot" />
                <span>Hackathons & Competitions</span>
              </div>
              <div className="about-highlight-item">
                <div className="about-highlight-dot" />
                <span>Exploring Emerging Technologies</span>
              </div>
            </div>
          </div>

          {/* Goals Card */}
          <div className="about-card">
            <div className="about-card-label">🚀 GOALS</div>
            <div className="about-card-title">Where I'm Headed</div>
            <div className="about-card-text">
              My mission is to become a full-stack React developer building
              impactful products that combine technical excellence with stunning design.
              I aim to contribute to open-source and eventually build my own SaaS product.
            </div>
          </div>

          {/* Location Card */}
          <div className="about-card">
            <div className="about-card-label">📍 LOCATION</div>
            <div className="about-card-title">Based In</div>
            <div className="about-card-text" style={{ fontSize: 'clamp(14px, 1.8vw, 20px)', fontWeight: 700, color: 'var(--neon-blue)', textShadow: 'var(--shadow-neon)' }}>
              🇮🇳 India
            </div>
            <div className="about-card-text" style={{ marginTop: '6px' }}>
              Open to remote opportunities worldwide. Available for freelance projects,
              internships, and full-time roles.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
