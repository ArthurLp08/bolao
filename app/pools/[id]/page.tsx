import PoolDetails from "@/components/PoolDetails";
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

  return <PoolDetails id={Number(id)} />;
}