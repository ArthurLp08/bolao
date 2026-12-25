"use server";

import { db } from "@/db";
import { matches, pools } from "@/db/schema";
import { tempUser } from "@/lib/constants";
import { resultSchema } from "@/lib/schemas";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function setResult(input: unknown) {
  const parsed = resultSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false as const, errors: parsed.error.flatten().fieldErrors };
  }

  const [match] = await db
    .select({
      id: matches.id,
      kickOff: matches.kickOff,
      poolId: matches.poolId,
    })
    .from(matches)
    .where(eq(matches.id, parsed.data.matchId));

  const [owner] = await db
    .select({ ownerId: pools.ownerId })
    .from(pools)
    .where(eq(pools.id, match.poolId));

  if (owner.ownerId !== tempUser) {
    return { ok: false as const, error: "Você não é dono deste bolão" };
  }

  if (!match) return { ok: false as const, error: "Partida não encontrada" };
  if (match.kickOff >= new Date()) {
    return {
      ok: false as const,
      error: "Esse jogo ainda não começou",
    };
  }

  const [result] = await db
    .update(matches)
    .set({
      awayScore: parsed.data.awayScore,
      homeScore: parsed.data.homeScore,
    })
    .where(eq(matches.id, parsed.data.matchId))
    .returning();

  revalidatePath(`/pools/${match.poolId}`);

  return { ok: true as const, result };
}
