import { db } from "@/db";
import { eq } from "drizzle-orm";
import { pools, members } from "@/db/schema";
import Link from "next/link";

export default async function Home() {
  const myPools = await db
    .select({ id: pools.id, name: pools.name })
    .from(pools)
    .innerJoin(members, eq(members.poolId, pools.id))
    .where(eq(members.userId, "temp-user")); //TODO: pegar sessão

  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">Meus bolões</h1>

      <ul className="space-y-2">
        {myPools.map((pool) => (
          <li key={pool.id}>
            <Link href={`/pools/${pool.id}`}>{pool.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
