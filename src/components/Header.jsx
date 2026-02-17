import { isGroqConfigured } from '../analysis/groqAnalyzer';

export default function Header() {
  const hasKey = isGroqConfigured();

  return (
    <header style={styles.header}>
      <div style={styles.statusBadge}>
        <span
          style={{
            ...styles.statusDot,
            background: hasKey ? '#30d158' : 'rgba(255, 255, 255, 0.15)',
          }}
        />
        <span style={styles.statusText}>
          {hasKey ? 'AI ANALYSIS ACTIVE' : 'LOCAL ANALYSIS ONLY'}
        </span>
      </div>

      <div style={styles.labelRow}>
        <span style={styles.label}>CODE FORENSICS TOOL v2.0</span>
      </div>

      <h1 style={styles.title}>Vibe Check</h1>

      <p style={styles.subtitle}>
        Drop any website link. We'll tell you if it was{' '}
        <span style={styles.highlight}>vibe coded</span> or hand-crafted.
      </p>
    </header>
  );
}

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: 48,
    position: 'relative',
  },
  statusBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 14px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    flexShrink: 0,
  },
  statusText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    letterSpacing: 1.5,
    color: 'rgba(255, 255, 255, 0.35)',
    fontWeight: 500,
  },
  labelRow: {
    marginBottom: 16,
    paddingTop: 8,
  },
  label: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    letterSpacing: 6,
    color: '#ff2d55',
    textTransform: 'uppercase',
    fontWeight: 500,
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: 'clamp(36px, 7vw, 64px)',
    lineHeight: 1.1,
    marginBottom: 20,
    background: 'linear-gradient(135deg, #ffffff 0%, #ff2d55 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  subtitle: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.4)',
    maxWidth: 520,
    margin: '0 auto',
    lineHeight: 1.7,
    fontWeight: 400,
  },
  highlight: {
    color: '#ff2d55',
    fontWeight: 600,
  },
};
