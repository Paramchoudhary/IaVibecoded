export default function StatsRow({ aiSignals, humanSignals, linesScanned }) {
  const stats = [
    {
      label: 'AI SIGNALS',
      value: aiSignals,
      color: '#ff2d55',
    },
    {
      label: 'HUMAN SIGNALS',
      value: humanSignals,
      color: '#30d158',
    },
    {
      label: 'LINES SCANNED',
      value: linesScanned,
      color: '#5856d6',
    },
  ];

  return (
    <div style={styles.grid}>
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          style={{
            ...styles.card,
            animation: `slideUp 0.5s ease`,
            animationDelay: `${0.2 + i * 0.1}s`,
            animationFillMode: 'both',
          }}
        >
          <div style={{ ...styles.value, color: stat.color }}>
            {stat.value}
          </div>
          <div style={styles.label}>{stat.label}</div>
          <div
            style={{
              ...styles.accent,
              background: stat.color,
            }}
          />
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 12,
    marginTop: 32,
  },
  card: {
    position: 'relative',
    padding: '24px 16px 20px',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    textAlign: 'center',
    overflow: 'hidden',
  },
  value: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 32,
    fontWeight: 800,
    lineHeight: 1,
    marginBottom: 8,
  },
  label: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: 2,
    color: 'rgba(255, 255, 255, 0.25)',
    fontWeight: 500,
  },
  accent: {
    position: 'absolute',
    bottom: 0,
    left: '20%',
    right: '20%',
    height: 2,
    borderRadius: '2px 2px 0 0',
    opacity: 0.4,
  },
};
