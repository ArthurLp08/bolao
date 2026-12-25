"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPool } from "@/actions/pools";
import { poolSchema, type PoolInput } from "@/lib/schemas";
import { useRef } from "react";

export default function PoolForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PoolInput>({ resolver: zodResolver(poolSchema) });
  const ref = useRef<HTMLFormElement>(null);

  const onSubmit = async (values: PoolInput) => {
    const result = await createPool(values);
    ref.current?.reset();

    if (!result.ok) {
      setError("name", {
        message: result.errors.name?.[0] ?? "Erro ao criar bolão",
      });
      return;
    }

  };

  return (
    <form ref={ref} onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <input
        {...register("name")}
        placeholder="Nome do bolão"
        className="border p-2"
      />
      {errors.name && <p>{errors.name.message}</p>}
      <button disabled={isSubmitting}>Criar bolão</button>
    </form>
  );
}
