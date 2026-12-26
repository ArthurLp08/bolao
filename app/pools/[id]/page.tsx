import PoolDetails from "@/components/PoolDetails";
import { tempUser } from "@/lib/constants";
import { getPoolForMember } from "@/lib/pools";
import { notFound } from "next/navigation";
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
  const { id } = await params;
  const poolId = Number(id)

  const pool = await getPoolForMember(poolId, tempUser);
  if (!pool) notFound();

  if (!Number.isInteger(poolId) || poolId <= 0) notFound();

  return <PoolDetails id={poolId} />;
}