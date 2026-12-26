import { db } from "@/db";
import { pools } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import MatchForm from "./CreateMatchForm";
import MatchesList from "./MatchesList";
import Ranking from "./Ranking";
import CopyButton from "./CopyButton";
import { getCurrentUserId } from "@/lib/session";

interface PoolDetailsProps {
  id: number;
}

export default async function PoolDetails({ id }: PoolDetailsProps) {
  const userId = await getCurrentUserId();
  const [pool] = await db
    .select({ name: pools.name, inviteCode: pools.inviteCode })
    .from(pools)
    .where(eq(pools.id, id));

  if (!pool) notFound();

    const [owner] = await db
    .select({ ownerId: pools.ownerId })
    .from(pools)
    .where(eq(pools.id, id));


  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">{pool.name}</h1>
      <p className="mb-4 text-2xl font-bold">Codigo: {pool.inviteCode}</p>
      <CopyButton text={pool.inviteCode} />
      {owner.ownerId === userId && <MatchForm id={id} />}

      <MatchesList id={id} />
      <Ranking poolId={id} />
    </main>
  );
}

