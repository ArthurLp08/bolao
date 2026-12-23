"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createMatch } from "@/actions/matches";
import { MatchOutput, matchSchema, type MatchInput } from "@/lib/schemas";
import { useRef } from "react";

interface MatchFormProps {
  id: number;
}

export default function MatchForm({ id }: MatchFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(matchSchema),
    defaultValues: { poolId: Number(id) },
  });
  const ref = useRef<HTMLFormElement>(null);

  const onSubmit = async (values: MatchOutput) => {
    const result = await createMatch(values);
    ref.current?.reset();

    if (!result.ok) {
      setError("root", {
        message: "Erro ao adicionar partida",
      });
      return;
    }
    
  };

  return (
    <form ref={ref} onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <input
        {...register("homeTeam")}
        placeholder="Time da casa"
        className="border p-2"
      />
      {errors.homeTeam && <p>{errors.homeTeam.message}</p>}
      <input
        {...register("awayTeam")}
        placeholder="Time de fora"
        className="border p-2"
      />
      {errors.awayTeam && <p>{errors.awayTeam.message}</p>}
      <input
        {...register("kickOff")}
        placeholder="Horario de Inicio"
        className="border p-2"
        type="datetime-local"
      />
      {errors.kickOff && <p>{errors.kickOff.message}</p>}
      <button disabled={isSubmitting}>Adicionar partida</button>
    </form>
  );
}
