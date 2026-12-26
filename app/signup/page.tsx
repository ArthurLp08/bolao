"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpInput } from "@/lib/schemas";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

export default function SignUp() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (values: SignUpInput) => {
    const result = await authClient.signUp.email(values);

    if (!result.data) {
      setError("root", {
        message: "Erro ao criar conta",
      });
      return;
    }

    redirect("/")
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <input
        {...register("name")}
        placeholder={"Seu Nome"}
        className="border p-2"
        type="text"
      />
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
        <button disabled={isSubmitting}>Criar conta</button>
    </form>
  );
}
