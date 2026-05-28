import React, { useState, useEffect } from 'react';
import '../../styles/boot.css';

interface BootScreenProps {
  onBootComplete: () => void;
}

const BOOT_MESSAGES = [
  { text: 'Initializing hardware drivers...', type: 'ok', delay: 400 },
  { text: 'Loading display subsystem...', type: 'ok', delay: 800 },
  { text: 'NN OS kernel v1.0.3 starting...', type: 'info', delay: 1100 },
  { text: 'Mounting developer profile...', type: 'ok', delay: 1500 },
  { text: 'Loading React.js modules...', type: 'ok', delay: 1900 },
  { text: 'Connecting to developer network...', type: 'ok', delay: 2300 },
  { text: 'Boot sequence complete!', type: 'ok', delay: 2700 },
];

const BootScreen: React.FC<BootScreenProps> = ({ onBootComplete }) => {
  const [messages, setMessages] = useState<typeof BOOT_MESSAGES>([]);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    BOOT_MESSAGES.forEach((msg) => {
      setTimeout(() => {
        setMessages((prev) => [...prev, msg]);
      }, msg.delay);
    });

    // Animate percentage counter
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setPct(Math.min(count, 100));
      if (count >= 100) clearInterval(interval);
    }, 35);

    // Boot complete after 3.8s
    const timer = setTimeout(() => {
      onBootComplete();
    }, 3800);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [onBootComplete]);

  return (
    <div className="boot-screen">
      <div className="boot-logo-ring">
        <span className="boot-logo-inner">NN</span>
      </div>

      <div className="boot-title">NN OS v1.0</div>
      <div className="boot-subtitle">
        Ninad Deodhare — Developer Portfolio System
      </div>

      <div className="boot-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`boot-msg ${msg.type}`}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="boot-progress-container">
        <div className="boot-progress-track">
          <div className="boot-progress-fill" />
        </div>
        <div className="boot-progress-pct">{pct}%</div>
      </div>

      <div className="boot-version">NN OS v1.0.3 — Build #20240315</div>
      <div className="boot-copyright">© 2024 Ninad N. Deodhare</div>
    </div>
  );
};

export default BootScreen;
