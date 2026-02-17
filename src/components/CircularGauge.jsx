import { useEffect, useState } from 'react';

const SIZE = 220;
const STROKE_WIDTH = 8;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function CircularGauge({ score, verdict }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let frame;
    const startTime = performance.now();
    const duration = 1500;

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * score));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  const offset = CIRCUMFERENCE - (animatedScore / 100) * CIRCUMFERENCE;

  return (
    <div style={styles.container}>
      <div style={styles.gaugeWrapper}>
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          style={styles.svg}
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="rgba(255, 255, 255, 0.04)"
            strokeWidth={STROKE_WIDTH}
          />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={verdict.color}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            style={{
              transition: 'stroke-dashoffset 0.1s ease-out',
              filter: `drop-shadow(0 0 8px ${verdict.color}40)`,
            }}
          />
        </svg>

        <div style={styles.centerContent}>
          <div style={{ ...styles.percentage, color: verdict.color }}>
            {animatedScore}
            <span style={styles.percentSign}>%</span>
          </div>
          <div style={{ ...styles.label, color: verdict.color }}>
            {verdict.label}
          </div>
        </div>
      </div>

      <div style={styles.scaleRow}>
        <span style={styles.scaleLabel}>HUMAN</span>
        <div style={styles.scaleLine}>
          <div
            style={{
              ...styles.scaleIndicator,
              left: `${animatedScore}%`,
              background: verdict.color,
            }}
          />
        </div>
        <span style={styles.scaleLabel}>AI</span>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    animation: 'slideUp 0.6s ease',
  },
  gaugeWrapper: {
    position: 'relative',
    width: SIZE,
    height: SIZE,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  centerContent: {
    textAlign: 'center',
    zIndex: 1,
  },
  percentage: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 56,
    fontWeight: 800,
    lineHeight: 1,
    letterSpacing: -2,
  },
  percentSign: {
    fontSize: 28,
    fontWeight: 600,
    opacity: 0.6,
  },
  label: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    letterSpacing: 3,
    fontWeight: 700,
    marginTop: 6,
    textTransform: 'uppercase',
  },
  scaleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginTop: 24,
    width: '100%',
    maxWidth: 260,
  },
  scaleLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: 2,
    color: 'rgba(255, 255, 255, 0.2)',
    fontWeight: 500,
    flexShrink: 0,
  },
  scaleLine: {
    flex: 1,
    height: 2,
    background: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 1,
    position: 'relative',
  },
  scaleIndicator: {
    position: 'absolute',
    top: -3,
    width: 8,
    height: 8,
    borderRadius: '50%',
    transform: 'translateX(-50%)',
    transition: 'left 0.3s ease',
  },
};
