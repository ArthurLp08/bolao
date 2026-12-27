import type { InputHTMLAttributes, ReactNode } from "react";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: ReactNode;
  hint?: string;
  mono?: boolean;
}

export default function Field({
  label,
  error,
  hint,
  mono,
  id,
  className = "",
  ...props
}: FieldProps) {
  const fieldId = id ?? props.name;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted"
      >
        {label}
      </label>
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        className={`h-10 w-full rounded-md border bg-surface px-3 text-sm text-ink placeholder:text-subtle transition-colors duration-150 hover:border-line-strong focus:border-ink focus:outline-none disabled:cursor-not-allowed disabled:bg-hover disabled:text-muted ${
          mono ? "font-mono tabular-nums" : ""
        } ${error ? "border-danger" : "border-line"} ${className}`}
        {...props}
      />
      {error ? (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-subtle">{hint}</p>
      ) : null}
    </div>
  );
}
