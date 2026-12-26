import { calculatePoints, type Score } from "../lib/scoring";

export type RankingMatch = {
  id: number;
  homeScore: number | null;
  awayScore: number | null;
};

export type RankingPrediction = {
  userId: string;
  matchId: number;
  homeScore: number;
  awayScore: number;
};

export type RankingEntry = {
  userId: string;
  points: number;
  exactScores: number;
};

export function buildRanking(
  matches: RankingMatch[],
  predictions: RankingPrediction[]
): RankingEntry[] {
    const results = new Map<number, Score>();

    for (const m of matches){
        if(m.homeScore !== null && m.awayScore !== null){
            results.set(m.id, { home: m.homeScore, away: m.awayScore});
        }
    }

    const table = new Map<string, RankingEntry>();

    for (const p of predictions) {
        const result = results.get(p.matchId);

        if (!result) continue;

        const points = calculatePoints({home: p.homeScore, away: p.awayScore}, result);

        const entry = table.get(p.userId) ?? {userId: p.userId, points: 0, exactScores: 0}

        entry.points += points;
        if (points === 5) entry.exactScores++;

        table.set(p.userId, entry);
    }

    return [...table.values()].sort(
        (a, b) => b.points - a.points || b.exactScores - a.exactScores
    );
}