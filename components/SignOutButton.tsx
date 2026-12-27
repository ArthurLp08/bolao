"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { ExitIcon } from "@/components/ui/Icons";

export default function SignOutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const signOut = async () => {
    setLoading(true);
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={loading}
      aria-label="Sair"
      title="Sair"
      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-transparent px-2 text-xs font-medium text-muted transition-colors duration-150 hover:border-line hover:bg-hover hover:text-ink disabled:opacity-50"
    >
      <ExitIcon />
      <span className="hidden sm:inline">{loading ? "Saindo..." : "Sair"}</span>
    </button>
  );
}
