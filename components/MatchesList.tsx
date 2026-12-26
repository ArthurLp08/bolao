import { eq, and, inArray, or, lte } from "drizzle-orm";
import { db } from "@/db";
import { matches, pools, predictions, user } from "@/db/schema";
import PredictionForm from "./PredictionForm";
import ResultForm from "./ResultForm";
import { getCurrentUserId } from "@/lib/session";

export default async function MatchesList({ id }: { id: number }) {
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
    .where(eq(matches.poolId, id));

  if (myMatches.length === 0) {
    return <p>Esse bolão ainda não tem partidas.</p>;
  }

  const [owner] = await db
    .select({ ownerId: pools.ownerId })
    .from(pools)
    .where(eq(pools.id, id));

  const now = new Date();
  const matchIds = myMatches.map((m) => m.id);

  const myPredictions = await db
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
    );

  const mine = myPredictions.filter((p) => p.userId === userId);
  const mineByMatch = new Map(mine.map((p) => [p.matchId, p]));

  const others = myPredictions.filter((p) => p.userId !== userId);

  

  return (
    <ul className="space-y-2">
      {myMatches.map((match) => {
        const mineInMatch = mineByMatch.get(match.id);
        const othersInMatch = others.filter((p) => p.matchId === match.id);

        return (
          <li key={match.id}>
            <h1>
              {match.homeTeam} x {match.awayTeam}
            </h1>{" "}
            {match.kickOff <= now && (
              <h1>
                {match.homeScore} x {match.awayScore}
              </h1>
            )}
            <p>
              Inicio:{" "}
              {match.kickOff.toLocaleString("pt-BR", {
                timeZone: "America/Fortaleza",
                dateStyle: "short",
                timeStyle: "short",
              })}
            </p>
            {(owner.ownerId === userId && now >= match.kickOff) && (
              <>
                <h1>Definir resultado</h1>
                <ResultForm key={match.id} matchId={match.id} />
              </>
            )}
            {!mineInMatch && match.kickOff <= now ? (
              <p>Você não palpitou nesse jogo</p>
            ) : (
              <>
                <p>Seu Palpite</p>
                <PredictionForm
                  locked={match.kickOff <= now}
                  matchId={match.id}
                  initial={
                    mineInMatch
                      ? {
                          homeScore: mineInMatch?.homeScore,
                          awayScore: mineInMatch?.awayScore,
                        }
                      : undefined
                  }
                />
              </>
            )}
            {match.kickOff <= now && othersInMatch.length > 0 ? (
              <>
                <h1>Palpites da Galera</h1>
                {othersInMatch.map((p) => (
                  <p key={p.userId}>
                    {p.userName} - {p.homeScore} x {p.awayScore}
                  </p>
                ))}
              </>
            ) : (
              ""
            )}
          </li>
        );
      })}
    </ul>
  );
}
