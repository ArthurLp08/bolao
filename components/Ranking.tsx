import { eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { matches, predictions, user } from "@/db/schema";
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

  const users = await db
  .select({ id: user.id, name: user.name })
  .from(user)
  .where(inArray(user.id, ranking.map((r) => r.userId)));

const nameById = new Map(users.map((u) => [u.id, u.name]));

  return(
    <ul>
        <h1>Ranking</h1>
        {ranking.map((r) => (
            <li key={r.userId}>{r.points} - {nameById.get(r.userId)}</li>
        ))}
    </ul>
  )
}