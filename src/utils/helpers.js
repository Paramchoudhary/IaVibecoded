export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function calculateNormalizedScore(totalScore) {
  return clamp(((totalScore + 15) / 50) * 100, 0, 100);
}

export function getVerdictFromScore(score) {
  if (score >= 70) return { label: 'VIBE CODED', color: '#ff2d55', emoji: '🤖' };
  if (score >= 45) return { label: 'SUSPICIOUS', color: '#ff9500', emoji: '🤔' };
  return { label: 'HUMAN CODED', color: '#30d158', emoji: '👨‍💻' };
}

export function getVibeLevelFromScore(score) {
  if (score >= 85) return 'maximum vibe coded';
  if (score >= 65) return 'strong vibe energy';
  if (score >= 45) return 'some vibe traces';
  if (score >= 25) return 'barely vibing';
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
      trimmed.startsWith('#') ||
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
