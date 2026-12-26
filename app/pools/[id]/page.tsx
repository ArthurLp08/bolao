import PoolDetails from "@/components/PoolDetails";
import { getPoolForMember } from "@/lib/pools";
import { getCurrentUserId } from "@/lib/session";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<p>Carregando bolão...</p>}>
      <PoolPage params={params} />
    </Suspense>
  );
}

async function PoolPage({ params }: PageProps) {
  const userId = await getCurrentUserId();
  const { id } = await params;
  const poolId = Number(id)

  if (!userId) redirect("/login")

  const pool = await getPoolForMember(poolId, userId);
  if (!pool) notFound();

  if (!Number.isInteger(poolId) || poolId <= 0) notFound();

  return <PoolDetails id={poolId} />;
}