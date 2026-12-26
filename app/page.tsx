import { Suspense } from "react";
import CreatePoolForm from "@/components/CreatePoolForm";
import PoolList from "@/components/PoolList";
import JoinPoolForm from "@/components/JoinPoolForm";
import { getCurrentUserId } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function Home() {
  const userId = await getCurrentUserId();

  if (!userId) redirect("/login");
  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">Meus bolões</h1>
      <CreatePoolForm />
      <JoinPoolForm />
      <Suspense fallback={<p>Carregando bolões...</p>}>
        <PoolList />
      </Suspense>
    </main>
  );
}
