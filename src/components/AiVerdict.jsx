export default function AiVerdict({ groqResult, localResult }) {
  const hasAiResult = groqResult && !groqResult.error;
  const vibeLevel = hasAiResult ? groqResult.vibeLevel : localResult.vibeLevel;
  const isNonWeb = localResult.codeType === 'non-web';

  let reasoning;
  if (hasAiResult) {
    reasoning = groqResult.reasoning;
  } else if (isNonWeb) {
    reasoning = `Non-web code detected (likely ${getCodeTypeLabel(localResult.codeType)}). ${localResult.skippedSignals} web-specific signals were skipped. Found ${localResult.humanSignalCount} human-typical signals across ${localResult.linesScanned} lines.`;
  } else {
    reasoning = `Local pattern analysis: ${localResult.aiSignalCount} AI-typical signals and ${localResult.humanSignalCount} human-typical signals detected across ${localResult.linesScanned} lines of code.`;
  }

  const tellTaleSigns = hasAiResult ? groqResult.tellTaleSigns : [];
  const vibeLevelColor = getVibeLevelColor(vibeLevel);

  return (
    <div style={styles.container}>
      <div style={{ ...styles.badge, borderColor: vibeLevelColor + '30', background: vibeLevelColor + '08' }}>
        <span style={{ ...styles.badgeText, color: vibeLevelColor }}>
          {vibeLevel.toUpperCase()}
        </span>
      </div>

      {isNonWeb && !hasAiResult && (
        <div style={styles.codeTypeBox}>
          <span style={styles.codeTypeIcon}>📦</span>
          <span style={styles.codeTypeText}>
            Non-web code detected — web-specific patterns (Tailwind, JSX, etc.) were not checked
          </span>
        </div>
      )}

      <p style={styles.reasoning}>{reasoning}</p>

      {groqResult?.error && (
        <div style={styles.errorBox}>
          <span style={styles.errorIcon}>⚠</span>
          <span style={styles.errorText}>
            AI analysis unavailable: {groqResult.message}. Showing local analysis only.
          </span>
        </div>
      )}

      {!groqResult && (
        <div style={styles.noKeyBox}>
          <span style={styles.noKeyIcon}>⚡</span>
          <span style={styles.noKeyText}>
            Set VITE_GROQ_API_KEY in .env to enable AI-powered deep analysis
          </span>
        </div>
      )}

      {tellTaleSigns.length > 0 && (
        <div style={styles.signsRow}>
          {tellTaleSigns.map((sign, i) => (
            <span key={i} style={styles.signTag}>
              {sign}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function getCodeTypeLabel() {
  return 'C#, Python, Java, C++, or similar';
}

function getVibeLevelColor(level) {
  if (!level) return '#ff9500';
  const l = level.toLowerCase();
  if (l.includes('maximum')) return '#ff2d55';
  if (l.includes('strong')) return '#ff6b35';
  if (l.includes('some')) return '#ff9500';
  if (l.includes('barely')) return '#ffd60a';
  return '#30d158';
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 16,
    animation: 'slideUp 0.7s ease',
    animationDelay: '0.1s',
    animationFillMode: 'both',
    marginTop: 8,
  },
  badge: {
    display: 'inline-flex',
    padding: '8px 20px',
    border: '1px solid',
    borderRadius: 100,
  },
  badgeText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 2,
  },
  reasoning: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center',
    lineHeight: 1.7,
    maxWidth: 500,
    margin: 0,
  },
  codeTypeBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 16px',
    background: 'rgba(255, 214, 10, 0.05)',
    border: '1px solid rgba(255, 214, 10, 0.12)',
    borderRadius: 8,
  },
  codeTypeIcon: {
    fontSize: 13,
    flexShrink: 0,
  },
  codeTypeText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(255, 214, 10, 0.6)',
    lineHeight: 1.5,
  },
  errorBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 16px',
    background: 'rgba(255, 149, 0, 0.06)',
    border: '1px solid rgba(255, 149, 0, 0.15)',
    borderRadius: 8,
  },
  errorIcon: {
    fontSize: 14,
  },
  errorText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(255, 149, 0, 0.6)',
    lineHeight: 1.5,
  },
  noKeyBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 16px',
    background: 'rgba(88, 86, 214, 0.06)',
    border: '1px solid rgba(88, 86, 214, 0.15)',
    borderRadius: 8,
  },
  noKeyIcon: {
    fontSize: 14,
  },
  noKeyText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(88, 86, 214, 0.6)',
    lineHeight: 1.5,
  },
  signsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
    marginTop: 4,
  },
  signTag: {
    padding: '6px 14px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 6,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.4)',
  },
};
