"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { predictionSchema, type PredictionInput } from "@/lib/schemas";
import { createPrediction } from "@/actions/predictions";

export default function PredictionForm({
  matchId,
  initial,
  locked,
}: {
  matchId: number;
  initial: { homeScore: number; awayScore: number } | undefined;
  locked: boolean;
}) {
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
  const result = await createPrediction(values);

    if (!result.ok) {
      setError("root", {
        message: "Erro ao criar palpite",
      });
      return;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <input
        {...register("homeScore", {valueAsNumber: true})}
        placeholder={"Time da casa"}
        className="border p-2"
        type="number"
        disabled={locked}
      />
      <input
        {...register("awayScore", {valueAsNumber: true})}
        placeholder={"Time Visitante"}
        className="border p-2"
        type="number"
        disabled={locked}
      />

      {errors.root && <p>{errors.root.message}</p>}
      {!locked && <button disabled={isSubmitting}>Palpitar</button>}
    </form>
  );
}
