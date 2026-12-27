"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resultSchema, type ResultInput } from "@/lib/schemas";
import { setResult } from "@/actions/results";
import Button from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";

export default function ResultForm({ matchId }: { matchId: number }) {
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResultInput>({
    resolver: zodResolver(resultSchema),
    defaultValues: { matchId },
  });

  const onSubmit = async (values: ResultInput) => {
    setSaved(false);
    const result = await setResult(values);

    if (!result.ok) {
      setError("root", {
        message: "Erro ao definir resultado",
      });
      return;
    }

    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-start gap-2">
      <div className="flex items-center gap-2">
        <input
          {...register("homeScore", { valueAsNumber: true })}
          aria-label="Gols do time da casa"
          placeholder="0"
          min={0}
          max={99}
          inputMode="numeric"
          className="h-9 w-12 rounded-md border border-line bg-surface text-center font-mono text-base font-semibold tabular-nums text-ink placeholder:text-subtle transition-colors hover:border-line-strong focus:border-ink focus:outline-none"
          type="number"
        />
        <span className="font-mono text-xs text-subtle">×</span>
        <input
          {...register("awayScore", { valueAsNumber: true })}
          aria-label="Gols do time visitante"
          placeholder="0"
          min={0}
          max={99}
          inputMode="numeric"
          className="h-9 w-12 rounded-md border border-line bg-surface text-center font-mono text-base font-semibold tabular-nums text-ink placeholder:text-subtle transition-colors hover:border-line-strong focus:border-ink focus:outline-none"
          type="number"
        />
        <Button type="submit" size="sm" variant="secondary" disabled={isSubmitting}>
          {isSubmitting ? "Salvando..." : "Salvar"}
        </Button>
        {saved ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-success">
            <CheckIcon width={12} height={12} />
            Salvo
          </span>
        ) : null}
      </div>

      {errors.root || errors.homeScore || errors.awayScore ? (
        <p role="alert" className="text-xs text-danger">
          {errors.root?.message ?? "Informe números inteiros entre 0 e 99"}
        </p>
      ) : null}
    </form>
  );
}
