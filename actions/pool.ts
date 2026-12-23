"use server"

import { db } from "@/db";
import { pools, members } from "@/db/schema";
import { poolSchema } from "@/lib/schemas";
import { tempUser } from "@/lib/constants";
import { revalidatePath } from "next/cache";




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

    revalidatePath("/")
  return { ok: true as const, pool };
}
