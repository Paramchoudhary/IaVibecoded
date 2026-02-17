export default function SignalBreakdown({ signals }) {
  if (!signals || signals.length === 0) return null;

  const maxAbsScore = Math.max(...signals.map((s) => s.absScore), 1);

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>SIGNAL BREAKDOWN</h3>
      <div style={styles.list}>
        {signals.map((signal, i) => {
          const isAi = signal.type === 'ai';
          const color = isAi ? '#ff2d55' : '#30d158';
          const barWidth = (signal.absScore / maxAbsScore) * 100;

          return (
            <div
              key={signal.name + i}
              style={{
                ...styles.item,
                animation: `slideUp 0.4s ease`,
                animationDelay: `${0.4 + i * 0.06}s`,
                animationFillMode: 'both',
              }}
            >
              <div style={styles.itemHeader}>
                <div style={styles.itemLeft}>
                  <span style={{ ...styles.arrow, color }}>
                    {isAi ? '▲' : '▼'}
                  </span>
                  <span style={styles.signalName}>{signal.name}</span>
                  <span style={styles.category}>{signal.category}</span>
                </div>
                <div style={styles.itemRight}>
                  <span style={styles.matchCount}>
                    ×{signal.matchCount}
                  </span>
                  <span style={{ ...styles.score, color }}>
                    {signal.score > 0 ? '+' : ''}
                    {signal.score}
                  </span>
                </div>
              </div>
              <div style={styles.barTrack}>
                <div
                  style={{
                    ...styles.barFill,
                    width: `${barWidth}%`,
                    background: `linear-gradient(90deg, ${color}40, ${color})`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginTop: 32,
  },
  title: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    letterSpacing: 3,
    color: 'rgba(255, 255, 255, 0.25)',
    fontWeight: 600,
    margin: '0 0 16px 0',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  item: {
    padding: '12px 16px',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.04)',
    borderRadius: 10,
  },
  itemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
    gap: 8,
  },
  itemLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    minWidth: 0,
  },
  arrow: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    fontWeight: 700,
    flexShrink: 0,
  },
  signalName: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  category: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    color: 'rgba(255, 255, 255, 0.15)',
    letterSpacing: 1,
    textTransform: 'uppercase',
    flexShrink: 0,
  },
  itemRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexShrink: 0,
  },
  matchCount: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.2)',
  },
  score: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 13,
    fontWeight: 700,
    minWidth: 32,
    textAlign: 'right',
  },
  barTrack: {
    width: '100%',
    height: 3,
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
    transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
  },
};
