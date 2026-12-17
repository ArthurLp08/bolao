"use server"

import { db } from "@/db";
import { pools, members } from "@/db/schema";
import { poolSchema } from "@/lib/schemas";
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
      ownerId: "temp-user", //TODO: pegar a sessão
    })
    .returning();

    await db.insert(members).values({ userId: "temp-user", poolId: pool.id }); //TODO: pegar a sessão

    //TODO: versão mais robusta que tenta de novo caso o id já exista (raro, mas não impossível)

    revalidatePath("/")
  return { ok: true as const, pool };
}
