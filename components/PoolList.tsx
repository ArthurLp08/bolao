import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { pools, members } from "@/db/schema";
import { getCurrentUserId } from "@/lib/session";

export default async function PoolList() {
  const userId = await getCurrentUserId();
  const myPools = await db
    .select({ id: pools.id, name: pools.name })
    .from(pools)
    .innerJoin(members, eq(members.poolId, pools.id))
    .where(eq(members.userId, userId)); 

  if (myPools.length === 0) {
    return <p>Você ainda não participa de nenhum bolão.</p>;
  }

  return (
    <ul className="space-y-2">
      {myPools.map((pool) => (
        <li key={pool.id}>
          <Link href={`/pools/${pool.id}`}>{pool.name}</Link>
        </li>
      ))}
    </ul>
  );
}
