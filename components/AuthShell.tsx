import type { ReactNode } from "react";
import { SiteHeader } from "./AppShell";

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-5 py-16">
        {children}
      </main>
    </div>
  );
}
