"use server";

import { db } from "@/db";
import { pools, members, user } from "@/db/schema";
import { joinSchema, poolSchema } from "@/lib/schemas";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { getCurrentUserId } from "@/lib/session";

export async function createPool(input: unknown) {
  const userId = await getCurrentUserId();
  const parsed = poolSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false as const, errors: parsed.error.flatten().fieldErrors };
  }

  const [pool] = await db
    .insert(pools)
    .values({
      name: parsed.data.name,
      inviteCode: crypto.randomUUID().slice(0, 8),
      ownerId: userId, 
    })
    .returning();

  await db.insert(members).values({ userId: userId, poolId: pool.id });

  //TODO: vers�o mais robusta que tenta de novo caso o id j� exista (raro, mas n�o imposs�vel)

  revalidatePath("/");
  return { ok: true as const, pool };
}

export async function joinPool(input: unknown) {
  const userId = await getCurrentUserId();
  const parsed = joinSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, errors: parsed.error.flatten().fieldErrors };
  }

  const [pool] = await db
    .select({ id: pools.id })
    .from(pools)
    .where(eq(pools.inviteCode, parsed.data.inviteCode));

  if (!pool) return { ok: false as const, error: "Codigo não encontrado" };

  await db.insert(members).values({ poolId: pool.id, userId: userId }).onConflictDoNothing();

  redirect(`/pools/${pool.id}`);
}
