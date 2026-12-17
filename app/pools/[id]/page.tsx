import PoolDetails from "@/components/PoolDetails";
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

  if (!Number.isInteger(poolId) || poolId <= 0) notFound();

  return <PoolDetails id={poolId} />;
}