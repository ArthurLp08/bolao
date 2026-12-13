export type Score = { home: number; away: number };

export function calculatePoints(prediction: Score, result: Score): number {
    
  if (prediction.away === result.away && prediction.home === result.home) {
    return 5;
  }
  const resultOutcome = Math.sign(result.away - result.home);
  const predictionOutcome = Math.sign(prediction.away - prediction.home);

  if (predictionOutcome === resultOutcome) {
    return 3;
  }

  return 0;
}
