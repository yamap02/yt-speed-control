import { useEffect, useState } from 'react';
import './App.css';
import { settingsStorage } from '@/utils/storage';

const SPEED_OPTIONS = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0, 2.5, 3.0];

function App() {
  const [enabled, setEnabled] = useState(true);
  const [speed, setSpeed] = useState(1.0);

  useEffect(() => {
    settingsStorage.getValue().then((settings) => {
      setEnabled(settings.enabled);
      setSpeed(settings.speed);
    });
  }, []);

  const handleToggle = async () => {
    const newEnabled = !enabled;
    setEnabled(newEnabled);
    await settingsStorage.setValue({ enabled: newEnabled, speed });
  };

  const handleSpeedChange = async (newSpeed: number) => {
    setSpeed(newSpeed);
    await settingsStorage.setValue({ enabled, speed: newSpeed });
  };

  return (
    <div className="container">
      <h1>YouTube Speed Control</h1>

      <div className="setting-row">
        <div className="setting-info">
          <span className="setting-label">有効</span>
          <span className="setting-desc">{enabled ? '速度を固定中' : '無効'}</span>
        </div>
        <button
          className={`toggle ${enabled ? 'active' : ''}`}
          onClick={handleToggle}
          aria-pressed={enabled}
        >
          {enabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className={`speed-section ${!enabled ? 'disabled' : ''}`}>
        <div className="speed-label">再生速度</div>
        <div className="speed-grid">
          {SPEED_OPTIONS.map((s) => (
            <button
              key={s}
              className={`speed-btn ${speed === s ? 'active' : ''}`}
              onClick={() => handleSpeedChange(s)}
              disabled={!enabled}
            >
              {s === 1.0 ? '標準' : `${s}x`}
            </button>
          ))}
        </div>
        <div className="current-speed">現在: {speed === 1.0 ? '標準 (1x)' : `${speed}x`}</div>
      </div>
    </div>
  );
}

export default App;
