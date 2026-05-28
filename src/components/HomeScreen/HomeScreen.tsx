import React from 'react';
import Clock from '../Clock/Clock';
import Particles from '../Particles/Particles';
import '../../styles/home.css';

interface NavCardData {
  id: string;
  icon: string;
  title: string;
  desc: string;
  num: string;
}

const NAV_CARDS: NavCardData[] = [
  { id: 'about',      icon: '👤', title: 'About',      desc: 'Who I am',        num: 'CH 01' },
  { id: 'skills',     icon: '⚡', title: 'Skills',     desc: 'Tech stack',      num: 'CH 02' },
  { id: 'experience', icon: '📺', title: 'Experience', desc: 'My journey',      num: 'CH 03' },
  { id: 'projects',   icon: '🎬', title: 'Projects',   desc: 'What I built',    num: 'CH 04' },
  { id: 'contact',    icon: '📡', title: 'Contact',    desc: 'Get in touch',    num: 'CH 05' },
];

interface HomeScreenProps {
  focusIndex: number;
  onNavigate: (section: string) => void;
  onFocusChange: (index: number) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ focusIndex, onNavigate, onFocusChange }) => {
  return (
    <div className="home-screen">
      <Particles />
      {/* Top Bar */}
      <div className="home-topbar">
        <div className="home-topbar-left">
          <div className="tv-os-logo">NN<span> OS</span></div>
          <div className="topbar-divider" />
          <div className="topbar-status">
            <div className="status-dot" />
            SYSTEM ACTIVE
          </div>
        </div>
        <div className="home-topbar-right">
          <Clock />
        </div>
      </div>

      {/* Hero */}
      <div className="home-hero">
        <div className="hero-avatar-wrap">
          <img src="/avatar.png" alt="Ninad Deodhare" className="hero-avatar" />
          <div className="hero-avatar-ring" />
        </div>
        <div className="hero-info">
          <div className="hero-name">
            Ninad <span>N.</span> Deodhare
          </div>
          <div className="hero-title">// SOFTWARE DEVELOPER</div>
          <div className="hero-tags">
            <span className="hero-tag">React.js</span>
            <span className="hero-tag">Frontend Engineer</span>
            <span className="hero-tag">Creative Builder</span>
          </div>
        </div>
        <div className="hero-right">
          <div className="online-badge">
            <div className="online-badge-dot" />
            <span className="online-badge-text">ONLINE</span>
          </div>
        </div>
      </div>

      {/* Nav Cards */}
      <div className="nav-section">
        <div className="nav-section-title">▶ FEATURED APPS</div>
        <div className="nav-cards-row">
          {NAV_CARDS.map((card, i) => (
            <div
              key={card.id}
              className={`nav-card${focusIndex === i ? ' focused' : ''}`}
              onClick={() => onNavigate(card.id)}
              onMouseEnter={() => onFocusChange(i)}
            >
              <div className="nav-card-number">{card.num}</div>
              <div className="nav-card-icon">{card.icon}</div>
              <div className="nav-card-title">{card.title}</div>
              <div className="nav-card-desc">{card.desc}</div>
              <div className="nav-card-bar" />
            </div>
          ))}
        </div>
      </div>

      {/* Now Playing Ticker */}
      <div style={{
        padding: '4px 20px',
        background: 'rgba(0,212,255,0.04)',
        borderTop: '1px solid rgba(0,212,255,0.07)',
        borderBottom: '1px solid rgba(0,212,255,0.07)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        overflow: 'hidden',
        flexShrink: 0,
        position: 'relative',
        zIndex: 5,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '7px',
          color: 'var(--neon-blue)',
          letterSpacing: '2px',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>NOW LIVE ◆</span>
        <div style={{ overflow: 'hidden', flex: 1 }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '7px',
            color: 'var(--text-dim)',
            letterSpacing: '1px',
            whiteSpace: 'nowrap',
            animation: 'marquee 20s linear infinite',
          }}>
            ✦ React.js Developer &nbsp;&nbsp;|&nbsp;&nbsp; ✦ Creative Frontend Builder &nbsp;&nbsp;|&nbsp;&nbsp; ✦ Open to Opportunities &nbsp;&nbsp;|&nbsp;&nbsp; ✦ Building Stunning UI/UX Experiences &nbsp;&nbsp;|&nbsp;&nbsp; ✦ Hackathon Participant &nbsp;&nbsp;|&nbsp;&nbsp; ✦ Problem Solver &nbsp;&nbsp;|&nbsp;&nbsp; ✦ Computer Engineering Student &nbsp;&nbsp;|&nbsp;&nbsp;
          </div>
        </div>
        {/* Waveform */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
          {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.3, 0.1].map((delay, i) => (
            <div key={i} style={{
              width: '2px',
              background: 'var(--neon-blue)',
              borderRadius: '1px',
              opacity: 0.6,
              animation: `waveform ${0.6 + delay}s ease-in-out infinite alternate`,
              animationDelay: `${delay}s`,
            }} />
          ))}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="home-statusbar">
        <div className="statusbar-nav-hint">
          <div className="statusbar-hint-item">
            <span className="kbd">←</span>
            <span className="kbd">→</span>
            <span>Navigate</span>
          </div>
          <div className="statusbar-hint-item">
            <span className="kbd">↵</span>
            <span>Select</span>
          </div>
          <div className="statusbar-hint-item">
            <span className="kbd">H</span>
            <span>Home</span>
          </div>
        </div>
        <div className="statusbar-info">NN OS v1.0 — HDMI 1 — 1920×1080</div>
      </div>
    </div>
  );
};

export default HomeScreen;
