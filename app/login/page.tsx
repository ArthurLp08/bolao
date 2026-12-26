"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type LogInInput, logInSchema,} from "@/lib/schemas";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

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
        message: "Erro ao fazer login",
      });
      return;
    }

    redirect("/")
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <input
        {...register("email")}
        placeholder={"seuemail@gmail.com"}
        className="border p-2"
        type="email"
      />
      <input
        {...register("password")}
        placeholder={"**********"}
        className="border p-2"
        type="password"
      />
        {errors.root && <p>{errors.root.message}</p>}
        <button disabled={isSubmitting}>Entrar</button>
    </form>
  );
}
