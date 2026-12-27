"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createMatch } from "@/actions/matches";
import { MatchOutput, matchSchema } from "@/lib/schemas";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";

interface MatchFormProps {
  id: number;
}

export default function MatchForm({ id }: MatchFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(matchSchema),
    defaultValues: { poolId: Number(id) },
  });

  const onSubmit = async (values: MatchOutput) => {
    const result = await createMatch(values);
    reset();

    if (!result.ok) {
      setError("root", {
        message: "error" in result ? result.error : "Erro ao adicionar partida",
      });
      return;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          label="Time da casa"
          placeholder="Ex. Brasil"
          maxLength={40}
          error={errors.homeTeam?.message}
          {...register("homeTeam")}
        />
        <Field
          label="Time visitante"
          placeholder="Ex. Argentina"
          maxLength={40}
          error={errors.awayTeam?.message}
          {...register("awayTeam")}
        />
      </div>
      <Field
        label="Data e horário"
        type="datetime-local"
        error={errors.kickOff?.message}
        {...register("kickOff")}
      />

      {errors.root ? (
        <p role="alert" className="text-xs text-danger">
          {errors.root.message}
        </p>
      ) : null}

      <Button type="submit" size="sm" disabled={isSubmitting} className="self-start">
        {isSubmitting ? "Adicionando..." : "Adicionar partida"}
      </Button>
    </form>
  );
}
