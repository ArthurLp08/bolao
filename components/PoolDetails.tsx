import Link from "next/link";
import { db } from "@/db";
import { matches, pools, user } from "@/db/schema";
import { count, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import CreateMatchForm from "./CreateMatchForm";
import MatchesList from "./MatchesList";
import Ranking from "./Ranking";
import CopyButton from "./CopyButton";
import { getCurrentUserId } from "@/lib/session";
import { ArrowLeftIcon, ChevronDownIcon, PlusIcon } from "@/components/ui/Icons";
import AppShell from "@/components/AppShell";

interface PoolDetailsProps {
  id: number;
}

export default async function PoolDetails({ id }: PoolDetailsProps) {
  const userId = await getCurrentUserId();
  const [pool] = await db
    .select({ name: pools.name, inviteCode: pools.inviteCode, ownerId: pools.ownerId })
    .from(pools)
    .where(eq(pools.id, id));

  if (!pool) notFound();

  const [[account], [matchCount]] = await Promise.all([
    db.select({ name: user.name }).from(user).where(eq(user.id, userId)),
    db
      .select({ total: count() })
      .from(matches)
      .where(eq(matches.poolId, id)),
  ]);

  const isOwner = pool.ownerId === userId;
  const hasMatches = (matchCount?.total ?? 0) > 0;

  return (
    <AppShell userName={account?.name}>
      <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              <ArrowLeftIcon />
              Meus bolões
            </Link>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ink">
            Bolão
          </span>
          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
            {pool.name}
          </h1>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            Código de convite
          </span>
          <div className="flex items-center gap-2">
            <span className="flex h-8 items-center rounded-md border border-line bg-surface px-3 font-mono text-sm font-semibold uppercase tracking-[0.16em] text-ink">
              {pool.inviteCode}
            </span>
            <CopyButton text={pool.inviteCode} />
          </div>
        </div>
      </div>

      {hasMatches || isOwner ? (
        <div className="mb-10 flex flex-col gap-5 border-y border-line py-3">
          {hasMatches ? (
            <nav className="flex flex-wrap items-center gap-6" aria-label="Seções do bolão">
              <a
                href="#palpites"
                className="text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                Palpites
              </a>
              <a
                href="#resultados"
                className="text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                Resultados
              </a>
              <a
                href="#ranking"
                className="text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                Ranking
              </a>
            </nav>
          ) : null}

          {isOwner ? (
            <details className="group">
              <summary className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent-ink transition-opacity hover:opacity-75">
                <PlusIcon />
                Adicionar partida
                <ChevronDownIcon className="transition-transform duration-150 group-open:rotate-180" />
              </summary>
              <div className="mt-5 max-w-md border-t border-line pt-5">
                <CreateMatchForm id={id} />
              </div>
            </details>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col gap-14">
        <MatchesList id={id} />
        <Ranking poolId={id} currentUserId={userId} />
      </div>
    </AppShell>
  );
}
