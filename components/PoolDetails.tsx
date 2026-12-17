import { db } from "@/db";
import { pools } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

interface PoolDetailsProps {
  id: number;
}

export default async function PoolDetails({ id }: PoolDetailsProps) {
  const [pool] = await db
    .select({ name: pools.name, inviteCode: pools.inviteCode })
    .from(pools)
    .where(eq(pools.id, id));

  if (!pool) notFound();

  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">{pool.name}</h1>
      <p className="mb-4 text-2xl font-bold">Codigo: {pool.inviteCode}</p>
    </main>
  );
}

// TODO: verificar se o usuário é membro deste bolão
