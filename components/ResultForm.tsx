"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resultSchema, type ResultInput } from "@/lib/schemas";
import { setResult } from "@/actions/results";

export default function ResultForm({
  matchId,
}: {
  matchId: number;
}) {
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
    const result = await setResult(values);

    if (!result.ok) {
      setError("root", {
        message: "Erro ao definir resultado",
      });
      return;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <input
        {...register("homeScore", { valueAsNumber: true })}
        placeholder={"Time da casa"}
        className="border p-2"
        type="number"
      />
      <input
        {...register("awayScore", { valueAsNumber: true })}
        placeholder={"Time Visitante"}
        className="border p-2"
        type="number"
      />

      {errors.root && <p>{errors.root.message}</p>}
      {<button disabled={isSubmitting}>Definir Resultado</button>}
    </form>
  );
}
