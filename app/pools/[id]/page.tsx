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
    <Suspense
      fallback={
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 pb-24 pt-12 sm:px-8">
          <div className="h-4 w-28 rounded skeleton" />
          <div className="h-9 w-64 rounded skeleton" />
          <div className="h-16 w-full rounded skeleton" />
          <div className="h-20 w-full rounded skeleton" />
          <div className="h-20 w-full rounded skeleton" />
        </div>
      }
    >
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
