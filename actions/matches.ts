"use server";

import { db } from "@/db";
import { pools, matches } from "@/db/schema";
import { matchSchema} from "@/lib/schemas";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getCurrentUserId } from "@/lib/session";

export async function createMatch(input: unknown) {
  const userId = await getCurrentUserId();
  const parsed = matchSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false as const, errors: parsed.error.flatten().fieldErrors };
  }

  const [pool] = await db.select({ ownerId: pools.ownerId }).from(pools).where(eq(pools.id, parsed.data.poolId));

  if (!pool) return { ok: false as const, error: "Bolão não encontrado" };

  if (pool.ownerId !== userId){
    return { ok: false as const, error: "Apenas o dono pode adicionar uma partida"};
  }

  const [match] = await db.insert(matches).values({poolId: parsed.data.poolId, awayTeam: parsed.data.awayTeam, homeTeam: parsed.data.homeTeam, kickOff: parsed.data.kickOff, homeScore: 0, awayScore: 0}).returning()

  revalidatePath(`/pools/${match.poolId}`)

  return { ok: true as const, match };

}
