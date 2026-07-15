import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com');
  const [scanType, setScanType] = useState<'online' | 'local'>('online');
  const [service, setService] = useState('');
  const [version, setVersion] = useState('');
  const [timeout, setTimeout] = useState(30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        scanType,
        service: service || undefined,
        version: version || undefined,
        timeout: timeout > 0 ? timeout : undefined
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Vulmap Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://example.com or local service" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Scan Type</label>
          <select value={scanType} onChange={(e) => setScanType(e.target.value as 'online' | 'local')} className="glass-input neon-input" disabled={isScanning}>
            <option value="online">Online</option>
            <option value="local">Local</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Service (optional)</label>
          <input type="text" value={service} onChange={(e) => setService(e.target.value)} placeholder="apache, nginx, mysql" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Version (optional)</label>
          <input type="text" value={version} onChange={(e) => setVersion(e.target.value)} placeholder="1.0.0" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Timeout: {timeout}s</label>
          <input type="range" min="5" max="120" value={timeout} onChange={(e) => setTimeout(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start Vulmap Scan'}
        </button>
      </form>
    </div>
  );
};
