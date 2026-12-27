import { Suspense } from "react";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import AppShell from "@/components/AppShell";
import CreatePoolForm from "@/components/CreatePoolForm";
import PoolList from "@/components/PoolList";
import JoinPoolForm from "@/components/JoinPoolForm";
import { db } from "@/db";
import { user } from "@/db/schema";
import { getCurrentUserId } from "@/lib/session";

export default async function Home() {
  const userId = await getCurrentUserId();

  if (!userId) redirect("/login");

  const [account] = await db
    .select({ name: user.name })
    .from(user)
    .where(eq(user.id, userId));

  return (
    <AppShell userName={account?.name}>
      <div className="mb-10 flex flex-col gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ink">
          Plataforma de bolões
        </span>
        <h1 className="text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
          Seus bolões
        </h1>
        <p className="text-sm text-muted">
          Palpites, resultados e ranking com a sua turma.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
        <Suspense
          fallback={
            <div className="flex flex-col gap-4">
              <div className="h-8 w-48 rounded skeleton" />
              <div className="h-16 w-full rounded skeleton" />
              <div className="h-16 w-full rounded skeleton" />
            </div>
          }
        >
          <PoolList />
        </Suspense>

        <aside className="flex flex-col gap-8 lg:border-l lg:border-line lg:pl-10">
          <section className="flex flex-col gap-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Criar bolão
            </h2>
            <CreatePoolForm />
          </section>

          <section className="flex flex-col gap-4 border-t border-line pt-8">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Entrar com convite
            </h2>
            <JoinPoolForm />
          </section>
        </aside>
      </div>
    </AppShell>
  );
}
