import Link from "next/link";
import { count, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { pools, members, matches } from "@/db/schema";
import { getCurrentUserId } from "@/lib/session";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export default async function PoolList() {
  const userId = await getCurrentUserId();
  const myPools = await db
    .select({ id: pools.id, name: pools.name })
    .from(pools)
    .innerJoin(members, eq(members.poolId, pools.id))
    .where(eq(members.userId, userId));

  if (myPools.length === 0) {
    return (
      <section>
        <SectionHeading eyebrow="Bolões" title="Meus bolões" meta="00" />
        <div className="mt-6 rounded-md border border-dashed border-line-strong px-6 py-12">
          <span className="font-mono text-2xl font-semibold text-subtle">00</span>
          <p className="mt-3 text-sm font-medium text-ink">
            Você ainda não participa de nenhum bolão.
          </p>
          <p className="mt-1 text-sm text-muted">
            Crie um novo bolão ou entre usando um código de convite.
          </p>
        </div>
      </section>
    );
  }

  const ids = myPools.map((p) => p.id);

  const [memberCounts, matchCounts] = await Promise.all([
    db
      .select({ poolId: members.poolId, total: count() })
      .from(members)
      .where(inArray(members.poolId, ids))
      .groupBy(members.poolId),
    db
      .select({ poolId: matches.poolId, total: count() })
      .from(matches)
      .where(inArray(matches.poolId, ids))
      .groupBy(matches.poolId),
  ]);

  const membersByPool = new Map(memberCounts.map((m) => [m.poolId, m.total]));
  const matchesByPool = new Map(matchCounts.map((m) => [m.poolId, m.total]));

  return (
    <section>
      <SectionHeading
        eyebrow="Bolões"
        title="Meus bolões"
        meta={String(myPools.length).padStart(2, "0")}
      />
      <ul className="mt-2">
        {myPools.map((pool, index) => {
          const participantCount = membersByPool.get(pool.id) ?? 0;
          const matchCount = matchesByPool.get(pool.id) ?? 0;

          return (
            <li key={pool.id}>
              <Link
                href={`/pools/${pool.id}`}
                className="group flex items-center gap-4 border-b border-line py-5 transition-colors duration-150 hover:bg-hover"
              >
                <span className="w-7 shrink-0 font-mono text-xs tabular-nums text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-medium tracking-[-0.015em] text-ink">
                    {pool.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] tabular-nums text-muted">
                    {participantCount} {participantCount === 1 ? "participante" : "participantes"}
                    <span className="mx-2 text-subtle">/</span>
                    {matchCount} {matchCount === 1 ? "partida" : "partidas"}
                  </p>
                </div>
                <ArrowUpRightIcon className="shrink-0 text-subtle transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
