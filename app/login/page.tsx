"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type LogInInput, logInSchema } from "@/lib/schemas";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";

export default function Login() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LogInInput>({
    resolver: zodResolver(logInSchema),
  });

  const onSubmit = async (values: LogInInput) => {
    const result = await authClient.signIn.email(values);

    if (!result.data) {
      setError("root", {
        message: "E-mail ou senha inválidos",
      });
      return;
    }

    redirect("/");
  };

  return (
    <AuthShell>
      <div className="mb-9 flex flex-col gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ink">
          Acesso
        </span>
        <h1 className="text-3xl font-semibold tracking-[-0.035em] text-ink">
          Entrar
        </h1>
        <p className="text-sm text-muted">
          Acesse seus bolões e continue palpando.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Field
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="voce@email.com"
          error={errors.email && "Informe um e-mail válido"}
          {...register("email")}
        />
        <Field
          label="Senha"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          error={errors.password && "A senha deve ter ao menos 6 caracteres"}
          {...register("password")}
        />

        {errors.root ? (
          <p
            role="alert"
            className="border border-danger/30 bg-danger-bg px-3 py-2 text-xs text-danger rounded-md"
          >
            {errors.root.message}
          </p>
        ) : null}

        <Button type="submit" disabled={isSubmitting} className="mt-2 w-full">
          {isSubmitting ? "Entrando..." : "Entrar"}
        </Button>
      </form>

      <p className="mt-8 border-t border-line pt-5 text-sm text-muted">
        Ainda não tem conta?{" "}
        <Link
          href="/signup"
          className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
        >
          Criar conta
        </Link>
      </p>
    </AuthShell>
  );
}
