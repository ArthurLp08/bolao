import { db } from "@/db";
import { pools } from "@/db/schema";
import { eq } from "drizzle-orm";

interface PoolDetailsProps {
  id: number;
}

export default async function PoolDetails({ id }: PoolDetailsProps) {
  const poolData = await db
    .select({ name: pools.name, inviteCode: pools.inviteCode })
    .from(pools)
    .where(eq(pools.id, id));

  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">{poolData[0].name}</h1>
      <h1 className="mb-4 text-2xl font-bold">Codigo: {poolData[0].inviteCode}</h1>
    </main>
  );
}
