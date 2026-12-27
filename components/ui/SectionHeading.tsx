import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  title,
  meta,
  action,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  meta?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4 ${className}`}
    >
      <div className="flex flex-col gap-1">
        {eyebrow ? (
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            {eyebrow}
          </span>
        ) : null}
        <div className="flex items-baseline gap-3">
          <h2 className="text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl">
            {title}
          </h2>
          {meta ? (
            <span className="font-mono text-xs tabular-nums text-subtle">{meta}</span>
          ) : null}
        </div>
      </div>
      {action}
    </div>
  );
}
