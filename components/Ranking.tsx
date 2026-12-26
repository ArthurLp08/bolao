import { eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { matches, predictions } from "@/db/schema";
import { buildRanking } from "../lib/ranking";

export default async function Ranking({ poolId }: { poolId: number }) {
  const poolMatches = await db
    .select({ id: matches.id, homeScore: matches.homeScore, awayScore: matches.awayScore })
    .from(matches)
    .where(eq(matches.poolId, poolId));

  if (!poolMatches){
    return <p>Esse bolão não tem partidas ainda</p>
  }

  const ids = poolMatches.map((m) => m.id);
  const poolPredictions = await db
    .select({
      userId: predictions.userId,
      matchId: predictions.matchId,
      homeScore: predictions.homeScore,
      awayScore: predictions.awayScore,
    })
    .from(predictions)
    .where(inArray(predictions.matchId, ids));

  const ranking = buildRanking(poolMatches, poolPredictions);

  return(
    <ul>
        <h1>Ranking</h1>
        {ranking.map((r) => (
            <li key={r.userId}>{r.userId} - {r.points}</li>
        ))}
    </ul>
  )
}