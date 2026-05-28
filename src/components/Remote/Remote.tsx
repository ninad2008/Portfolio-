import React, { useState, useCallback } from 'react';
import '../../styles/remote.css';

interface RemoteProps {
  onUp: () => void;
  onDown: () => void;
  onLeft: () => void;
  onRight: () => void;
  onOk: () => void;
  onHome: () => void;
  onBack: () => void;
  onPower: () => void;
}

type PressedKey = 'up' | 'down' | 'left' | 'right' | 'ok' | 'home' | 'back' | 'power' | null;

const Remote: React.FC<RemoteProps> = ({
  onUp, onDown, onLeft, onRight, onOk, onHome, onBack, onPower
}) => {
  const [pressed, setPressed] = useState<PressedKey>(null);

  const handlePress = useCallback((key: PressedKey, fn: () => void) => {
    setPressed(key);
    fn();
    setTimeout(() => setPressed(null), 200);
  }, []);

  return (
    <div className="remote-container">
      <div className="remote-body">
        {/* IR emitter */}
        <div className="remote-ir" />

        {/* Brand */}
        <div className="remote-brand">NN OS</div>

        {/* Power Button */}
        <div className="remote-power-wrap">
          <button
            className={`remote-power-btn${pressed === 'power' ? ' pressed' : ''}`}
            onClick={() => handlePress('power', onPower)}
            title="Power"
          >
            ⏻
          </button>
        </div>

        {/* D-Pad */}
        <div className="remote-dpad">
          <button
            className={`dpad-btn dpad-up${pressed === 'up' ? ' pressed' : ''}`}
            onClick={() => handlePress('up', onUp)}
            title="Up"
          >▲</button>
          <button
            className={`dpad-btn dpad-left${pressed === 'left' ? ' pressed' : ''}`}
            onClick={() => handlePress('left', onLeft)}
            title="Left"
          >◀</button>
          <button
            className={`dpad-btn dpad-ok${pressed === 'ok' ? ' pressed' : ''}`}
            onClick={() => handlePress('ok', onOk)}
            title="OK / Select"
          >OK</button>
          <button
            className={`dpad-btn dpad-right${pressed === 'right' ? ' pressed' : ''}`}
            onClick={() => handlePress('right', onRight)}
            title="Right"
          >▶</button>
          <button
            className={`dpad-btn dpad-down${pressed === 'down' ? ' pressed' : ''}`}
            onClick={() => handlePress('down', onDown)}
            title="Down"
          >▼</button>
        </div>

        {/* Home / Back */}
        <div className="remote-nav-row">
          <button
            className={`remote-nav-btn${pressed === 'back' ? ' pressed' : ''}`}
            onClick={() => handlePress('back', onBack)}
            title="Back"
          >⬅ BACK</button>
          <button
            className={`remote-nav-btn${pressed === 'home' ? ' pressed' : ''}`}
            onClick={() => handlePress('home', onHome)}
            title="Home"
          >🏠 HOME</button>
        </div>

        <div className="remote-sep" />

        {/* Volume / Channel */}
        <div className="remote-vol-row">
          <div className="remote-vol-col">
            <div className="remote-vol-label">VOL</div>
            <div className="remote-vol-btns">
              <button className="remote-small-btn">+</button>
              <button className="remote-small-btn">−</button>
            </div>
          </div>
          <div className="remote-scroll" />
          <div className="remote-vol-col">
            <div className="remote-vol-label">CH</div>
            <div className="remote-vol-btns">
              <button className="remote-small-btn" onClick={onUp}>↑</button>
              <button className="remote-small-btn" onClick={onDown}>↓</button>
            </div>
          </div>
        </div>

        <div className="remote-sep" />

        {/* Color Buttons */}
        <div className="remote-colors">
          <div className="remote-color-btn red" title="Red" />
          <div className="remote-color-btn green" title="Green" />
          <div className="remote-color-btn yellow" title="Yellow" />
          <div className="remote-color-btn blue" title="Blue" />
        </div>
      </div>

      {/* Keyboard hint */}
      <div className="remote-keyboard-hint">
        ← → ↑ ↓ Arrow Keys<br />
        Enter = OK · Esc = Back
      </div>
    </div>
  );
};

export default Remote;
