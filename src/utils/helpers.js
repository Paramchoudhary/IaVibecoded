export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function calculateNormalizedScore(totalScore, signalCount) {
  if (signalCount === 0) return 30;

  // Logarithmic scaling: diminishing returns as score grows.
  // A raw score of ~20 maps to ~70%, ~35 to ~85%, ~50+ to ~95%.
  // Negative scores map below 30%.
  const scaled = 30 + 45 * Math.tanh(totalScore / 30);
  return clamp(Math.round(scaled), 0, 98);
}

export function getVerdictFromScore(score) {
  if (score >= 72) return { label: 'VIBE CODED', color: '#ff2d55', emoji: '🤖' };
  if (score >= 50) return { label: 'SUSPICIOUS', color: '#ff9500', emoji: '🤔' };
  if (score >= 35) return { label: 'MIXED SIGNALS', color: '#ffd60a', emoji: '🤷' };
  return { label: 'HUMAN CODED', color: '#30d158', emoji: '👨‍💻' };
}

export function getVibeLevelFromScore(score) {
  if (score >= 85) return 'maximum vibe coded';
  if (score >= 72) return 'strong vibe energy';
  if (score >= 50) return 'some vibe traces';
  if (score >= 35) return 'barely vibing';
  return 'certified organic human code';
}

export function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

export function countLines(code) {
  return code.split('\n').length;
}

export function countChars(code) {
  return code.length;
}

export function getCommentRatio(code) {
  const lines = code.split('\n');
  const totalLines = lines.length;
  if (totalLines === 0) return 0;
  const commentLines = lines.filter(line => {
    const trimmed = line.trim();
    return (
      trimmed.startsWith('//') ||
      trimmed.startsWith('/*') ||
      trimmed.startsWith('*') ||
      trimmed.startsWith('<!--')
    );
  }).length;
  return commentLines / totalLines;
}

export function getAverageLineLength(code) {
  const lines = code.split('\n').filter(l => l.trim().length > 0);
  if (lines.length === 0) return 0;
  const totalLength = lines.reduce((sum, line) => sum + line.length, 0);
  return totalLength / lines.length;
}

export function getEmptyLineRatio(code) {
  const lines = code.split('\n');
  if (lines.length === 0) return 0;
  const emptyLines = lines.filter(l => l.trim().length === 0).length;
  return emptyLines / lines.length;
}

/**
 * Detect whether the code is web-related (HTML/CSS/JS/JSX/TSX)
 * vs non-web (C#, Python, Java, C++, Rust, etc.)
 */
export function detectCodeType(code) {
  const sample = code.slice(0, 10000);

  const webIndicators = [
    /<!DOCTYPE\s+html/i,
    /<html[\s>]/i,
    /<\/div>|<\/span>|<\/p>/i,
    /className\s*=/,
    /import\s+.*from\s+["']react/,
    /import\s+.*from\s+["']next/,
    /import\s+.*from\s+["']vue/,
    /import\s+.*from\s+["']svelte/,
    /import\s+.*from\s+["']@angular/,
    /<style[\s>]/i,
    /<script[\s>]/i,
    /document\.|window\./,
    /export\s+default\s+function\s+\w+.*\(\)/,
    /module\.exports/,
    /require\s*\(\s*["']/,
    /@tailwind/,
    /@import\s+url/,
    /\.css["']/,
  ];

  const nonWebIndicators = [
    /using\s+UnityEngine/i,
    /using\s+System/i,
    /MonoBehaviour|ScriptableObject|GameObject/,
    /namespace\s+\w+\s*\{/,
    /public\s+class\s+\w+\s*:\s*MonoBehaviour/,
    /void\s+Start\s*\(\)|void\s+Update\s*\(\)/,
    /def\s+__init__\s*\(self/,
    /import\s+(?:os|sys|numpy|pandas|torch|tensorflow)/,
    /from\s+(?:flask|django|fastapi)\s+import/,
    /public\s+static\s+void\s+main\s*\(\s*String/,
    /package\s+(?:com|org|net)\./,
    /#include\s*<(?:iostream|stdio|vector|string)>/,
    /fn\s+main\s*\(\s*\)/,
    /use\s+std::/,
    /func\s+\w+\s*\([^)]*\)\s*(?:->|{)/,
    /import\s+(?:Foundation|UIKit|SwiftUI)/,
  ];

  let webScore = 0;
  let nonWebScore = 0;

  for (const re of webIndicators) {
    if (re.test(sample)) webScore++;
  }
  for (const re of nonWebIndicators) {
    if (re.test(sample)) nonWebScore++;
  }

  if (nonWebScore >= 2 && nonWebScore > webScore) return 'non-web';
  if (webScore >= 2) return 'web';
  return 'unknown';
}
