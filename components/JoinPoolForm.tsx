"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { joinPool } from "@/actions/pools";
import { type JoinInput, joinSchema } from "@/lib/schemas";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";

export default function JoinPoolForm() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<JoinInput>({ resolver: zodResolver(joinSchema) });

  const onSubmit = async (values: JoinInput) => {
    const result = await joinPool(values);
    reset();

    if (!result.ok) {
      setError("inviteCode", {
        message:
          ("errors" in result ? result.errors?.inviteCode?.[0] : result.error) ??
          "Código inválido",
      });
      return;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <Field
        label="Código de convite"
        placeholder="8 caracteres"
        maxLength={8}
        mono
        autoCapitalize="characters"
        spellCheck={false}
        className="uppercase tracking-[0.14em] placeholder:tracking-normal"
        error={errors.inviteCode?.message}
        {...register("inviteCode")}
      />
      <Button
        type="submit"
        variant="secondary"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? "Entrando..." : "Entrar no bolão"}
      </Button>
    </form>
  );
}
