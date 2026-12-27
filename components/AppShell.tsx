import Link from "next/link";
import type { ReactNode } from "react";
import ThemeToggle from "./ui/ThemeToggle";
import SignOutButton from "./SignOutButton";
import { BrandMark } from "./ui/Icons";

export function SiteHeader({ userName }: { userName?: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-ink transition-opacity duration-150 hover:opacity-75"
        >
          <BrandMark className="text-accent" />
          <span className="text-[15px] font-semibold uppercase tracking-[0.14em]">
            Placar
          </span>
        </Link>
        <div className="flex items-center gap-3">
          {userName ? (
            <>
              <div className="flex items-center gap-2 border-r border-line pr-3">
                <span className="flex h-6 w-6 items-center justify-center rounded border border-line-strong bg-surface font-mono text-[11px] font-semibold uppercase text-ink">
                  {userName.slice(0, 1)}
                </span>
                <span className="hidden max-w-28 truncate text-xs font-medium text-muted sm:inline">
                  {userName}
                </span>
              </div>
              <SignOutButton />
            </>
          ) : null}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default function AppShell({
  children,
  userName,
}: {
  children: ReactNode;
  userName?: string;
}) {
  return (
    <>
      <SiteHeader userName={userName} />
      <div className="mx-auto w-full max-w-5xl px-5 pb-24 pt-10 sm:px-8 sm:pt-12">
        {children}
      </div>
    </>
  );
}
