"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPool } from "@/actions/pools";
import { poolSchema, type PoolInput } from "@/lib/schemas";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";

export default function PoolForm() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PoolInput>({ resolver: zodResolver(poolSchema) });

  const onSubmit = async (values: PoolInput) => {
    const result = await createPool(values);
    reset();

    if (!result.ok) {
      setError("name", {
        message: result.errors.name?.[0] ?? "Erro ao criar bolão",
      });
      return;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <Field
        label="Nome do bolão"
        placeholder="Ex. Copa da Turma"
        maxLength={50}
        error={errors.name?.message}
        {...register("name")}
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Criando..." : "Criar bolão"}
      </Button>
    </form>
  );
}
