import Link from "next/link";
import AppShell from "@/components/AppShell";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <AppShell>
      <div className="flex min-h-[50vh] flex-col justify-center">
        <span className="font-mono text-4xl font-semibold tracking-[-0.04em] text-subtle">
          404
        </span>
        <h1 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-ink">
          Bolão não encontrado
        </h1>
        <p className="mt-2 text-sm text-muted">
          Este bolão não existe ou você não faz parte dele.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-opacity hover:opacity-70"
        >
          <ArrowLeftIcon />
          Voltar para meus bolões
        </Link>
      </div>
    </AppShell>
  );
}
