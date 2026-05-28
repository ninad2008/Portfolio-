import React from 'react';
import '../../styles/tv.css';

interface TVFrameProps {
  children: React.ReactNode;
  screenClass?: string;
}

const TVFrame: React.FC<TVFrameProps> = ({ children, screenClass = '' }) => {
  return (
    <div className="tv-outer">
      <div className="tv-frame">
        {/* Corner LEDs */}
        <div className="corner-led tl" />
        <div className="corner-led tr" />
        <div className="corner-led bl" />
        <div className="corner-led br" />

        {/* Screen */}
        <div className={`tv-screen ${screenClass}`}>
          {/* Static noise layer */}
          <div className="static-overlay" />
          {/* Glass reflection */}
          <div className="tv-screen-reflection" />
          {/* Screen content */}
          <div className="screen-content">
            {children}
          </div>
        </div>

        {/* Brand bar */}
        <div className="tv-brand-bar">
          <div className="tv-power-led" />
          <div className="tv-brand-text">Ninad Vision OS</div>
          <div className="tv-power-led" />
        </div>
      </div>

      {/* Stand */}
      <div className="tv-stand">
        <div className="tv-neck" />
        <div className="tv-base" />
      </div>
    </div>
  );
};

export default TVFrame;
