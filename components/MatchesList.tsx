import PredictionForm from "./PredictionForm";
import ResultForm from "./ResultForm";
import type { PoolMatchesView } from "./matches-data";
import { calculatePoints } from "@/lib/scoring";
import SectionHeading from "@/components/ui/SectionHeading";
import StatusTag from "@/components/ui/StatusTag";
import { ChevronDownIcon } from "@/components/ui/Icons";

function formatDate(date: Date) {
  return date
    .toLocaleDateString("pt-BR", {
      timeZone: "America/Fortaleza",
      day: "2-digit",
      month: "short",
    })
    .replace(".", "")
    .toUpperCase();
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("pt-BR", {
    timeZone: "America/Fortaleza",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function pointsClass(points: number) {
  if (points === 5) return "text-accent-ink font-semibold";
  if (points === 3) return "text-success font-semibold";
  return "text-subtle";
}

export function UpcomingMatches({
  data,
  hasMatches = true,
}: {
  data: PoolMatchesView;
  hasMatches?: boolean;
}) {
  const { upcoming, mineByMatch } = data;

  return (
    <section>
      <SectionHeading
        eyebrow="Abertos para palpite"
        title="Próximas partidas"
        meta={String(upcoming.length).padStart(2, "0")}
      />
      {upcoming.length === 0 ? (
        <p className="mt-6 text-sm text-muted">
          {hasMatches
            ? "Nenhuma partida agendada no momento."
            : "Esse bolão ainda não tem partidas."}
        </p>
      ) : (
        <ul>
          {upcoming.map((match) => {
            const mineInMatch = mineByMatch.get(match.id);

            return (
              <li
                key={match.id}
                className="grid gap-4 border-b border-line py-5 transition-colors duration-150 hover:bg-hover/60 sm:grid-cols-[100px_minmax(0,1fr)_170px] sm:items-center"
              >
                <div className="flex items-baseline gap-2 sm:flex-col sm:gap-0.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    {formatDate(match.kickOff)}
                  </span>
                  <span className="font-mono text-sm font-semibold tabular-nums text-ink">
                    {formatTime(match.kickOff)}
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="text-base font-medium tracking-[-0.015em] text-ink">
                    {match.homeTeam}{" "}
                    <span className="px-1 font-mono text-sm font-normal text-subtle">
                      ×
                    </span>{" "}
                    {match.awayTeam}
                  </p>
                  <div className="mt-1.5">
                    {mineInMatch ? (
                      <StatusTag tone="accent">
                        Seu palpite: {mineInMatch.homeScore} × {mineInMatch.awayScore}
                      </StatusTag>
                    ) : (
                      <StatusTag tone="warning">Ainda sem palpite</StatusTag>
                    )}
                  </div>
                </div>

                <PredictionForm
                  locked={false}
                  matchId={match.id}
                  initial={
                    mineInMatch
                      ? {
                          homeScore: mineInMatch.homeScore,
                          awayScore: mineInMatch.awayScore,
                        }
                      : undefined
                  }
                />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export function MatchResults({ data }: { data: PoolMatchesView }) {
  const { finished, mineByMatch, others, isOwner } = data;

  return (
    <section>
      <SectionHeading
        eyebrow="Histórico"
        title="Resultados"
        meta={String(finished.length).padStart(2, "0")}
      />
      {finished.length === 0 ? (
        <p className="mt-6 text-sm text-muted">
          Os resultados e os palpites da turma aparecerão aqui após cada jogo.
        </p>
      ) : (
        <ul>
          {finished.map((match) => {
            const mineInMatch = mineByMatch.get(match.id);
            const othersInMatch = others.filter((p) => p.matchId === match.id);
            const myPoints = mineInMatch
              ? calculatePoints(
                  { home: mineInMatch.homeScore, away: mineInMatch.awayScore },
                  { home: match.homeScore ?? 0, away: match.awayScore ?? 0 },
                )
              : null;

            return (
              <li key={match.id} className="border-b border-line py-6">
                <div className="grid gap-4 sm:grid-cols-[100px_minmax(0,1fr)_auto] sm:items-center">
                  <div className="flex items-baseline gap-2 sm:flex-col sm:gap-0.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                      {formatDate(match.kickOff)}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-subtle">
                      {formatTime(match.kickOff)}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="text-base font-medium tracking-[-0.015em] text-ink">
                      {match.homeTeam}{" "}
                      <span className="px-1 font-mono text-sm font-normal text-subtle">
                        ×
                      </span>{" "}
                      {match.awayTeam}
                    </p>
                    {mineInMatch ? (
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
                        <span>Seu palpite</span>
                        <span className="font-mono font-semibold tabular-nums text-ink">
                          {mineInMatch.homeScore} × {mineInMatch.awayScore}
                        </span>
                        <span
                          className={`font-mono tabular-nums ${pointsClass(myPoints ?? 0)}`}
                        >
                          +{myPoints} pts
                        </span>
                      </div>
                    ) : (
                      <p className="mt-2 text-xs text-subtle">
                        Você não palpitou nesse jogo
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start gap-3 sm:items-end">
                    <span className="font-mono text-2xl font-semibold tabular-nums tracking-[-0.03em] text-ink">
                      {match.homeScore}
                      <span className="mx-1.5 font-normal text-subtle">:</span>
                      {match.awayScore}
                    </span>
                    {isOwner ? (
                      <details className="group">
                        <summary className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-muted transition-colors hover:text-ink">
                          Definir resultado
                          <ChevronDownIcon
                            width={12}
                            height={12}
                            className="transition-transform duration-150 group-open:rotate-180"
                          />
                        </summary>
                        <div className="mt-3 rounded-md border border-line bg-surface p-3">
                          <ResultForm key={match.id} matchId={match.id} />
                        </div>
                      </details>
                    ) : null}
                  </div>
                </div>

                {othersInMatch.length > 0 ? (
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                      Palpites da turma
                    </p>
                    <ul className="mt-2.5 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                      {othersInMatch.map((p) => {
                        const points = calculatePoints(
                          { home: p.homeScore, away: p.awayScore },
                          { home: match.homeScore ?? 0, away: match.awayScore ?? 0 },
                        );

                        return (
                          <li
                            key={p.userId}
                            className="flex items-center justify-between gap-3 text-xs"
                          >
                            <span className="truncate text-muted">{p.userName}</span>
                            <span className="flex shrink-0 items-center gap-2.5 font-mono tabular-nums">
                              <span className="text-ink">
                                {p.homeScore} × {p.awayScore}
                              </span>
                              <span className={`w-9 text-right ${pointsClass(points)}`}>
                                +{points}
                              </span>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
