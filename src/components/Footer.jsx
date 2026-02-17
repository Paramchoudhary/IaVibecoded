export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.divider} />
      <p style={styles.text}>
        No data stored · No sign-in required · Runs entirely in your browser
      </p>
      <p style={styles.credit}>
        Built for the vibe coded era
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    textAlign: 'center',
    padding: '40px 0 32px',
    marginTop: 60,
  },
  divider: {
    width: 60,
    height: 1,
    background: 'rgba(255, 255, 255, 0.06)',
    margin: '0 auto 24px',
  },
  text: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.25)',
    letterSpacing: '0.5px',
    marginBottom: 8,
  },
  credit: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.12)',
    letterSpacing: '1px',
  },
};
