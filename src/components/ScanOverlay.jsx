import { useState, useEffect } from 'react';

export default function ScanOverlay({ isScanning, progress, isFetchingUrl, targetUrl }) {
  const [dots, setDots] = useState('');

  useEffect(() => {
    if (!isScanning) return;
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);
    return () => clearInterval(interval);
  }, [isScanning]);

  if (!isScanning) return null;

  const statusLabel = isFetchingUrl
    ? `Fetching source from ${targetUrl ? targetUrl.replace(/^https?:\/\//, '').slice(0, 30) : 'website'}${dots}`
    : `Analyzing code patterns${dots}`;

  return (
    <div style={styles.overlay}>
      <div style={styles.scanline} />
      <div style={styles.content}>
        <div style={styles.progressContainer}>
          <div
            style={{
              ...styles.progressBar,
              width: `${progress}%`,
            }}
          />
        </div>
        <div style={styles.statusRow}>
          <span style={styles.statusText}>{statusLabel}</span>
          <span style={styles.percentage}>{Math.round(progress)}%</span>
        </div>
        <div style={styles.phases}>
          <span
            style={{
              ...styles.phase,
              color: progress > 2 ? '#5856d6' : 'rgba(255,255,255,0.2)',
            }}
          >
            {isFetchingUrl ? '▸ Fetching source' : '▸ Source loaded'}
          </span>
          <span
            style={{
              ...styles.phase,
              color: progress > 25 ? '#ff2d55' : 'rgba(255,255,255,0.2)',
            }}
          >
            ▸ Pattern scanning
          </span>
          <span
            style={{
              ...styles.phase,
              color: progress > 55 ? '#ff2d55' : 'rgba(255,255,255,0.2)',
            }}
          >
            ▸ Heuristic analysis
          </span>
          <span
            style={{
              ...styles.phase,
              color: progress > 75 ? '#5856d6' : 'rgba(255,255,255,0.2)',
            }}
          >
            ▸ AI deep analysis
          </span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'relative',
    padding: '40px 24px',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 16,
    overflow: 'hidden',
    animation: 'fadeIn 0.3s ease',
  },
  scanline: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    background: 'linear-gradient(90deg, transparent, #ff2d55, transparent)',
    animation: 'scanline 2s linear infinite',
    opacity: 0.8,
  },
  content: {
    position: 'relative',
    zIndex: 1,
  },
  progressContainer: {
    width: '100%',
    height: 3,
    background: 'rgba(255, 255, 255, 0.04)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg, #ff2d55, #5856d6)',
    borderRadius: 2,
    transition: 'width 0.3s ease',
  },
  statusRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: 500,
  },
  percentage: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 13,
    color: '#ff2d55',
    fontWeight: 600,
  },
  phases: {
    display: 'flex',
    gap: 24,
    flexWrap: 'wrap',
  },
  phase: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    transition: 'color 0.3s ease',
    letterSpacing: 0.5,
  },
};
