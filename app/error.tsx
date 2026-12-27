"use client";

import Button from "@/components/ui/Button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-lg flex-col justify-center px-5 py-16">
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-danger">
        Erro
      </span>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-ink">
        Não foi possível carregar
      </h1>
      <p className="mt-2 text-sm text-muted">
        Ocorreu um problema ao buscar os dados desta página. Tente novamente.
      </p>
      <Button onClick={reset} className="mt-8 self-start">
        Tentar novamente
      </Button>
    </div>
  );
}
