"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPool, joinPool } from "@/actions/pools";
import { type JoinInput, joinSchema } from "@/lib/schemas";
import { useRef } from "react";

export default function JoinPoolForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<JoinInput>({ resolver: zodResolver(joinSchema) });
  const ref = useRef<HTMLFormElement>(null);

  const onSubmit = async (values: JoinInput) => {
    const result = await joinPool(values);
    ref.current?.reset();

    if (!result.ok) {
      setError("inviteCode", {
        message: result.errors?.inviteCode?.[0] ?? "Erro ao entrar no bolão",
      });
      return;
    }

  };

  return (
    <form ref={ref} onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <input
        {...register("inviteCode")}
        placeholder="Codigo de convite"
        className="border p-2"
      />
      {errors.inviteCode && <p>{errors.inviteCode.message}</p>}
      <button disabled={isSubmitting}>Entrar</button>
    </form>
  );
}
