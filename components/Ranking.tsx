import { eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { matches, predictions, user } from "@/db/schema";
import { buildRanking } from "../lib/ranking";
import SectionHeading from "@/components/ui/SectionHeading";

export default async function Ranking({
  poolId,
  currentUserId,
}: {
  poolId: number;
  currentUserId?: string;
}) {
  const poolMatches = await db
    .select({ id: matches.id, homeScore: matches.homeScore, awayScore: matches.awayScore })
    .from(matches)
    .where(eq(matches.poolId, poolId));

  if (poolMatches.length === 0) {
    return (
      <section id="ranking" className="scroll-mt-24">
        <SectionHeading eyebrow="Classificação" title="Ranking" meta="00" />
        <p className="mt-6 text-sm text-muted">
          O ranking aparece quando o bolão tiver partidas e palpites.
        </p>
      </section>
    );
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

  return (
    <section id="ranking" className="scroll-mt-24">
      <SectionHeading
        eyebrow="Classificação"
        title="Ranking"
        meta={String(ranking.length).padStart(2, "0")}
      />

      {ranking.length === 0 ? (
        <p className="mt-6 text-sm text-muted">
          Ainda não há pontuações registradas.
        </p>
      ) : (
        <div className="mt-2">
          <div className="hidden grid-cols-[48px_minmax(0,1fr)_100px_80px] border-b border-line pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-subtle sm:grid">
            <span>Pos.</span>
            <span>Participante</span>
            <span className="text-right">Placar exato</span>
            <span className="text-right">Pontos</span>
          </div>
          <ul>
            {ranking.map((r, index) => {
              const isMe = r.userId === currentUserId;

              return (
                <li
                  key={r.userId}
                  className={`grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-2 border-b border-line py-3.5 sm:grid-cols-[48px_minmax(0,1fr)_100px_80px] ${
                    isMe
                      ? "border-l-2 border-l-accent-ink bg-accent/10 px-3 -mx-3 rounded-sm"
                      : ""
                  }`}
                >
                  <span className="font-mono text-xs tabular-nums text-subtle">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 truncate text-sm font-medium text-ink">
                    {nameById.get(r.userId) ?? "Participante"}
                    {isMe ? (
                      <span className="ml-2 text-[11px] font-medium text-accent-ink">
                        você
                      </span>
                    ) : null}
                  </span>
                  <span className="hidden text-right font-mono text-xs tabular-nums text-muted sm:block">
                    {r.exactScores}
                  </span>
                  <div className="text-right">
                    <span className="font-mono text-base font-semibold tabular-nums text-ink">
                      {r.points}
                    </span>
                    <span className="block font-mono text-[10px] tabular-nums text-subtle sm:hidden">
                      {r.exactScores} exatos
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
