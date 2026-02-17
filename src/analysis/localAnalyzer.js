import { ALL_SIGNALS } from './patterns';
import {
  calculateNormalizedScore,
  getVerdictFromScore,
  getVibeLevelFromScore,
  getCommentRatio,
  getAverageLineLength,
  getEmptyLineRatio,
  countLines,
} from '../utils/helpers';

export function runLocalAnalysis(code) {
  const detectedSignals = [];
  let totalScore = 0;
  let aiSignalCount = 0;
  let humanSignalCount = 0;

  for (const signal of ALL_SIGNALS) {
    const regex = new RegExp(signal.pattern.source, signal.pattern.flags);
    const matches = code.match(regex);
    const matchCount = matches ? matches.length : 0;

    if (matchCount > 0) {
      const cappedCount = Math.min(matchCount, 10);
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
  }

  const commentRatio = getCommentRatio(code);
  if (commentRatio > 0.15) {
    totalScore += 3;
    detectedSignals.push({
      name: 'High comment ratio',
      type: 'ai',
      category: 'Heuristic',
      weight: 3,
      matchCount: 1,
      cappedCount: 1,
      score: 3,
      absScore: 3,
      detail: `${(commentRatio * 100).toFixed(1)}% of lines are comments`,
    });
    aiSignalCount++;
  }

  const avgLineLength = getAverageLineLength(code);
  if (avgLineLength >= 60 && avgLineLength <= 100) {
    totalScore += 2;
    detectedSignals.push({
      name: 'Consistent line length',
      type: 'ai',
      category: 'Heuristic',
      weight: 2,
      matchCount: 1,
      cappedCount: 1,
      score: 2,
      absScore: 2,
      detail: `Average line length: ${avgLineLength.toFixed(0)} chars`,
    });
    aiSignalCount++;
  }

  const emptyLineRatio = getEmptyLineRatio(code);
  if (emptyLineRatio >= 0.1 && emptyLineRatio <= 0.25) {
    totalScore += 1;
    detectedSignals.push({
      name: 'Perfect whitespace spacing',
      type: 'ai',
      category: 'Heuristic',
      weight: 1,
      matchCount: 1,
      cappedCount: 1,
      score: 1,
      absScore: 1,
      detail: `${(emptyLineRatio * 100).toFixed(1)}% empty lines`,
    });
    aiSignalCount++;
  }

  detectedSignals.sort((a, b) => b.absScore - a.absScore);

  const normalizedScore = calculateNormalizedScore(totalScore);
  const verdict = getVerdictFromScore(normalizedScore);
  const vibeLevel = getVibeLevelFromScore(normalizedScore);

  return {
    normalizedScore: Math.round(normalizedScore),
    totalScore,
    verdict,
    vibeLevel,
    aiSignalCount,
    humanSignalCount,
    detectedSignals: detectedSignals.slice(0, 15),
    allSignals: detectedSignals,
    linesScanned: countLines(code),
    heuristics: {
      commentRatio: (commentRatio * 100).toFixed(1),
      avgLineLength: avgLineLength.toFixed(0),
      emptyLineRatio: (emptyLineRatio * 100).toFixed(1),
    },
  };
}
