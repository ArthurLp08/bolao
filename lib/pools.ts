import { db } from "@/db";
import { members, pools } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export async function getPoolForMember(poolId: number, userId: string) {
    const [row] = await db.select({id: pools.id, name: pools.name, ownerId: pools.ownerId}).from(pools).innerJoin(members, eq(members.poolId, pools.id)).where(and(eq(pools.id, poolId), eq(members.userId, userId)))

    return row ?? null;
}