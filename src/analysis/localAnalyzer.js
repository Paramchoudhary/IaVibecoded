import { ALL_SIGNALS } from './patterns';
import {
  calculateNormalizedScore,
  getVerdictFromScore,
  getVibeLevelFromScore,
  getCommentRatio,
  getAverageLineLength,
  getEmptyLineRatio,
  countLines,
  detectCodeType,
} from '../utils/helpers';

export function runLocalAnalysis(code) {
  const codeType = detectCodeType(code);
  const isWeb = codeType === 'web' || codeType === 'unknown';

  const detectedSignals = [];
  let totalScore = 0;
  let aiSignalCount = 0;
  let humanSignalCount = 0;
  let skippedSignals = 0;

  for (const signal of ALL_SIGNALS) {
    // Skip web-only signals for non-web code
    if (signal.webOnly && !isWeb) {
      skippedSignals++;
      continue;
    }

    const regex = new RegExp(signal.pattern.source, signal.pattern.flags);
    const matches = code.match(regex);
    const matchCount = matches ? matches.length : 0;

    // Respect minimum match threshold
    const minRequired = signal.minMatches || 1;
    if (matchCount < minRequired) continue;

    // Cap contribution per signal to prevent single patterns from dominating
    const cappedCount = Math.min(matchCount, 5);
    const score = signal.weight * cappedCount;
    totalScore += score;

    if (signal.type === 'ai') aiSignalCount++;
    else if (signal.type === 'human') humanSignalCount++;

    detectedSignals.push({
      ...signal,
      matchCount,
      cappedCount,
      score,
      absScore: Math.abs(score),
    });
  }

  // Heuristics — only apply if we have enough code to judge
  const lineCount = countLines(code);
  if (lineCount > 30 && isWeb) {
    const commentRatio = getCommentRatio(code);
    if (commentRatio > 0.20) {
      const hScore = 2;
      totalScore += hScore;
      detectedSignals.push({
        name: 'Very high comment ratio',
        type: 'ai',
        category: 'Heuristic',
        weight: hScore,
        matchCount: 1,
        cappedCount: 1,
        score: hScore,
        absScore: hScore,
        detail: `${(commentRatio * 100).toFixed(1)}% of lines are comments`,
      });
      aiSignalCount++;
    }
  }

  // If non-web code and no meaningful signals found, give a low neutral score
  if (!isWeb && aiSignalCount === 0 && humanSignalCount === 0) {
    totalScore = -5;
  }

  detectedSignals.sort((a, b) => b.absScore - a.absScore);

  const totalSignals = aiSignalCount + humanSignalCount;
  const normalizedScore = calculateNormalizedScore(totalScore, totalSignals);
  const verdict = getVerdictFromScore(normalizedScore);
  const vibeLevel = getVibeLevelFromScore(normalizedScore);

  return {
    normalizedScore,
    totalScore,
    verdict,
    vibeLevel,
    aiSignalCount,
    humanSignalCount,
    detectedSignals: detectedSignals.slice(0, 15),
    allSignals: detectedSignals,
    linesScanned: lineCount,
    codeType,
    skippedSignals,
    heuristics: {
      commentRatio: (getCommentRatio(code) * 100).toFixed(1),
      avgLineLength: getAverageLineLength(code).toFixed(0),
      emptyLineRatio: (getEmptyLineRatio(code) * 100).toFixed(1),
    },
  };
}
