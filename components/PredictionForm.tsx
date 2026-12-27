"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { predictionSchema, type PredictionInput } from "@/lib/schemas";
import { createPrediction } from "@/actions/predictions";
import Button from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";

export default function PredictionForm({
  matchId,
  initial,
  locked,
}: {
  matchId: number;
  initial: { homeScore: number; awayScore: number } | undefined;
  locked: boolean;
}) {
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PredictionInput>({
    resolver: zodResolver(predictionSchema),
    defaultValues: { matchId, homeScore: initial?.homeScore, awayScore: initial?.awayScore },
  });

  const onSubmit = async (values: PredictionInput) => {
    setSaved(false);
    const result = await createPrediction(values);

    if (!result.ok) {
      setError("root", {
        message: "Erro ao salvar palpite",
      });
      return;
    }

    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-start gap-2 sm:items-end">
      <div className="flex items-center gap-1.5">
        <input
          {...register("homeScore", { valueAsNumber: true })}
          aria-label="Gols do time da casa"
          placeholder="0"
          min={0}
          max={99}
          inputMode="numeric"
          className="h-9 w-12 rounded-md border border-line bg-surface text-center font-mono text-base font-semibold tabular-nums text-ink placeholder:text-subtle transition-colors hover:border-line-strong focus:border-ink focus:outline-none disabled:bg-hover disabled:text-muted"
          type="number"
          disabled={locked}
        />
        <span className="font-mono text-xs text-subtle">×</span>
        <input
          {...register("awayScore", { valueAsNumber: true })}
          aria-label="Gols do time visitante"
          placeholder="0"
          min={0}
          max={99}
          inputMode="numeric"
          className="h-9 w-12 rounded-md border border-line bg-surface text-center font-mono text-base font-semibold tabular-nums text-ink placeholder:text-subtle transition-colors hover:border-line-strong focus:border-ink focus:outline-none disabled:bg-hover disabled:text-muted"
          type="number"
          disabled={locked}
        />
      </div>

      {errors.root ? (
        <p role="alert" className="text-xs text-danger">
          {errors.root.message}
        </p>
      ) : errors.homeScore || errors.awayScore ? (
        <p role="alert" className="text-xs text-danger">
          Informe números inteiros entre 0 e 99
        </p>
      ) : null}

      {!locked ? (
        <div className="flex items-center gap-2">
          {saved ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-success">
              <CheckIcon width={12} height={12} />
              Salvo
            </span>
          ) : null}
          <Button
            type="submit"
            size="sm"
            variant={initial ? "secondary" : "primary"}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Salvando..."
              : initial
                ? "Atualizar palpite"
                : "Palpitar"}
          </Button>
        </div>
      ) : null}
    </form>
  );
}
