import React, { useEffect, useState } from 'react';

interface ChannelIndicatorProps {
  channel: string;
  visible: boolean;
}

const ChannelIndicator: React.FC<ChannelIndicatorProps> = ({ channel, visible }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true);
      const t = setTimeout(() => setShow(false), 2500);
      return () => clearTimeout(t);
    }
  }, [visible, channel]);

  if (!show) return null;

  return (
    <div style={{
      position: 'absolute',
      top: '12px',
      right: '12px',
      zIndex: 900,
      background: 'rgba(0,0,0,0.8)',
      border: '1px solid rgba(0,212,255,0.3)',
      borderRadius: '8px',
      padding: '6px 12px',
      backdropFilter: 'blur(10px)',
      animation: 'fadeIn 0.2s ease, fadeOut 0.4s ease 2.1s forwards',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '7px',
        color: 'var(--text-dim)',
        letterSpacing: '2px',
        marginBottom: '2px',
      }}>CH</div>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: '22px',
        fontWeight: 900,
        color: 'var(--neon-blue)',
        textShadow: 'var(--shadow-neon)',
        lineHeight: 1,
      }}>{channel}</div>
    </div>
  );
};

export default ChannelIndicator;
