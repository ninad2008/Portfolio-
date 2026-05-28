import React, { useEffect, useState } from 'react';
import '../../styles/tv.css';

interface PowerScreenProps {
  onPowerOn: () => void;
}

const PowerScreen: React.FC<PowerScreenProps> = ({ onPowerOn }) => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowText(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="power-off-overlay">
      <div style={{
        fontSize: '40px',
        filter: 'grayscale(1)',
        opacity: 0.3,
        animation: 'fadeIn 1s ease 0.3s both'
      }}>📺</div>
      {showText && (
        <>
          <div className="power-off-text" style={{ fontSize: '14px', letterSpacing: '4px', color: 'rgba(0,212,255,0.5)' }}>
            ━━━━━━━━━━━━━━━━━━━━━
          </div>
          <div className="power-off-text" style={{ fontSize: '11px' }}>
            SYSTEM SHUTDOWN COMPLETE
          </div>
          <div className="power-off-text" style={{ fontSize: '9px', marginTop: '4px' }}>
            NN OS v1.0 — Safe to disconnect
          </div>
          <div className="power-off-text" style={{ fontSize: '14px', color: 'rgba(0,212,255,0.5)' }}>
            ━━━━━━━━━━━━━━━━━━━━━
          </div>
          <button
            onClick={onPowerOn}
            style={{
              marginTop: '20px',
              background: 'rgba(0,212,255,0.08)',
              border: '1px solid rgba(0,212,255,0.3)',
              borderRadius: '8px',
              padding: '8px 20px',
              color: 'rgba(0,212,255,0.6)',
              fontFamily: 'var(--font-mono)',
              fontSize: '9px',
              letterSpacing: '2px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              animation: 'fadeIn 0.5s ease 1s both'
            }}
            onMouseEnter={e => {
              (e.target as HTMLButtonElement).style.background = 'rgba(0,212,255,0.18)';
              (e.target as HTMLButtonElement).style.color = 'rgba(0,212,255,0.9)';
            }}
            onMouseLeave={e => {
              (e.target as HTMLButtonElement).style.background = 'rgba(0,212,255,0.08)';
              (e.target as HTMLButtonElement).style.color = 'rgba(0,212,255,0.6)';
            }}
          >
            ⏻ PRESS TO POWER ON
          </button>
        </>
      )}
    </div>
  );
};

export default PowerScreen;
