import { eq } from "drizzle-orm";
import { db } from "@/db";
import { matches } from "@/db/schema";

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

  return (
    <ul className="space-y-2">
      {myMatches.map((match) => (
        <li key={match.id}>
          <h1>
            {match.homeTeam} x {match.awayTeam}
          </h1>{" "}
          {match.kickOff <= new Date() && (
            <h1>
              {match.homeScore} x {match.awayScore}
            </h1> 
          )}
          <p>Horario de Inicio: {match.kickOff.toLocaleDateString()} {match.kickOff.toLocaleTimeString()}</p>
        </li>
      ))}
    </ul>
  );
}
