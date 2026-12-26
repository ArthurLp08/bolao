"use server";

import { db } from "@/db";
import { matches, members, predictions } from "@/db/schema";
import { predictionSchema } from "@/lib/schemas";
import { getCurrentUserId } from "@/lib/session";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function createPrediction(input: unknown) {
  const userId = await getCurrentUserId();
  const parsed = predictionSchema.safeParse(input);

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

    const [membership] = await db
    .select({ userId: members.userId })
    .from(members)
    .where(and(eq(members.poolId, match.poolId), eq(members.userId, userId)));

  if (!membership) {
    return { ok: false as const, error: "Você não participa deste bolão" };
  }

  if (!match) return { ok: false as const, error: "Partida não encontrada" };
  if (match.kickOff <= new Date()) {
    return {
      ok: false as const,
      error: "Os palpites deste jogo já foram encerrados",
    };
  }

  const [prediction] = await db
    .insert(predictions)
    .values({
      awayScore: parsed.data.awayScore,
      homeScore: parsed.data.homeScore,
      matchId: match.id,
      userId: userId,
    })
    .onConflictDoUpdate({
    target: [predictions.userId, predictions.matchId],
    set: { homeScore: parsed.data.homeScore, awayScore: parsed.data.awayScore },
    })
    .returning();

  revalidatePath(`/pools/${match.poolId}`);

  return { ok: true as const, prediction };
}
