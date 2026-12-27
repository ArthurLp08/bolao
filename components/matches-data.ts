import { eq, and, inArray, or, lte } from "drizzle-orm";
import { db } from "@/db";
import { matches, pools, predictions, user } from "@/db/schema";
import { getCurrentUserId } from "@/lib/session";

export type MatchRow = {
  id: number;
  kickOff: Date;
  homeTeam: string;
  awayTeam: string;
  homeScore: number | null;
  awayScore: number | null;
};

export type PredictionRow = {
  userId: string;
  matchId: number;
  userName: string;
  homeScore: number;
  awayScore: number;
};

export type PoolMatchesView = {
  upcoming: MatchRow[];
  finished: MatchRow[];
  mineByMatch: Map<number, PredictionRow>;
  others: PredictionRow[];
  isOwner: boolean;
};

export async function getPoolMatchesView(poolId: number): Promise<PoolMatchesView> {
  const userId = await getCurrentUserId();
  const myMatches = await db
    .select({
      id: matches.id,
      kickOff: matches.kickOff,
      homeTeam: matches.homeTeam,
      awayTeam: matches.awayTeam,
      homeScore: matches.homeScore,
      awayScore: matches.awayScore,
    })
    .from(matches)
    .where(eq(matches.poolId, poolId));

  const [owner] = await db
    .select({ ownerId: pools.ownerId })
    .from(pools)
    .where(eq(pools.id, poolId));

  const now = new Date();
  const matchIds = myMatches.map((m) => m.id);

  const myPredictions = matchIds.length
    ? await db
        .select({
          userId: predictions.userId,
          matchId: predictions.matchId,
          userName: user.name,
          homeScore: predictions.homeScore,
          awayScore: predictions.awayScore,
        })
        .from(predictions)
        .innerJoin(matches, eq(matches.id, predictions.matchId))
        .innerJoin(user, eq(user.id, predictions.userId))
        .where(
          and(
            inArray(predictions.matchId, matchIds),
            or(eq(predictions.userId, userId), lte(matches.kickOff, now)),
          ),
        )
    : [];

  const mine = myPredictions.filter((p) => p.userId === userId);
  const others = myPredictions.filter((p) => p.userId !== userId);

  return {
    upcoming: myMatches
      .filter((m) => m.kickOff > now)
      .sort((a, b) => a.kickOff.getTime() - b.kickOff.getTime()),
    finished: myMatches
      .filter((m) => m.kickOff <= now)
      .sort((a, b) => b.kickOff.getTime() - a.kickOff.getTime()),
    mineByMatch: new Map(mine.map((p) => [p.matchId, p])),
    others,
    isOwner: owner?.ownerId === userId,
  };
}
