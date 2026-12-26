"use server";

import { db } from "@/db";
import { pools, members } from "@/db/schema";
import { joinSchema, poolSchema } from "@/lib/schemas";
import { tempUser } from "@/lib/constants";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";

export async function createPool(input: unknown) {
  const parsed = poolSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false as const, errors: parsed.error.flatten().fieldErrors };
  }

  const [pool] = await db
    .insert(pools)
    .values({
      name: parsed.data.name,
      inviteCode: crypto.randomUUID().slice(0, 8),
      ownerId: tempUser, //TODO: pegar a sess�o
    })
    .returning();

  await db.insert(members).values({ userId: tempUser, poolId: pool.id }); //TODO: pegar a sess�o

  //TODO: vers�o mais robusta que tenta de novo caso o id j� exista (raro, mas n�o imposs�vel)

  revalidatePath("/");
  return { ok: true as const, pool };
}

export async function joinPool(input: unknown) {
  const parsed = joinSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, errors: parsed.error.flatten().fieldErrors };
  }

  const [pool] = await db
    .select({ id: pools.id })
    .from(pools)
    .where(eq(pools.inviteCode, parsed.data.inviteCode));

  if (!pool) return { ok: false as const, error: "Codigo não encontrado" };

  await db.insert(members).values({ poolId: pool.id, userId: tempUser }).onConflictDoNothing();

  redirect(`/pools/${pool.id}`);
}
