import { eq, and, inArray } from "drizzle-orm";
import { db } from "@/db";
import { matches, predictions } from "@/db/schema";
import PredictionForm from "./PredictionForm";
import { tempUser } from "@/lib/constants";

export default async function MatchesList({ id }: { id: number }) {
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
    .where(eq(matches.poolId, id)); // TODO: pegar da sessão

  if (myMatches.length === 0) {
    return <p>Esse bolão ainda não tem partidas.</p>;
  }

  const matchIds = myMatches.map((m) => m.id);

  const myPredictions = await db
    .select()
    .from(predictions)
    .where(
      and(
        eq(predictions.userId, tempUser),
        inArray(predictions.matchId, matchIds),
      ),
    );

  const predictionByMatch = new Map(myPredictions.map((p) => [p.matchId, p]));

  return (
    <ul className="space-y-2">
      {myMatches.map((match) => {
        const date = new Date();
        const mine = predictionByMatch.get(match.id);

        return (
          <li key={match.id}>
            <h1>
              {match.homeTeam} x {match.awayTeam}
            </h1>{" "}
            {match.kickOff <= date && (
              <h1>
                {match.homeScore} x {match.awayScore}
              </h1>
            )}
            <p>
              Inicio: {match.kickOff.toLocaleDateString()}{" "}
              {match.kickOff.toLocaleTimeString()}
            </p>
            {!mine && match.kickOff <= date ? (
              <p>Você não palpitou nesse jogo</p>
            ) : (
              <PredictionForm
                locked={match.kickOff <= date}
                matchId={match.id}
                initial={
                  mine
                    ? { homeScore: mine.homeScore, awayScore: mine.awayScore }
                    : undefined
                }
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
