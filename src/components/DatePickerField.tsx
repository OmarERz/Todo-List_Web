"use client";

import { cn } from "@/lib/cn";

type Props = {
  label: string;
  /** ISO LocalDateTime string ("YYYY-MM-DDTHH:mm:ss"), or empty string when unset. */
  value: string;
  onChange: (iso: string) => void;
  error?: string;
  disabled?: boolean;
};

// Native <input type="datetime-local">. Backend wants LocalDateTime with seconds,
// the input gives "YYYY-MM-DDTHH:mm" — append ":00" on the way out, slice on the way in.
export function DatePickerField({ label, value, onChange, error, disabled = false }: Props) {
  return (
    <div className="mb-4">
      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.8px] text-brand-text-secondary">
        {label}
      </label>
      <input
        type="datetime-local"
        aria-label={label}
        aria-invalid={!!error}
        disabled={disabled}
        value={value ? value.slice(0, 16) : ""}
        onChange={(e) => onChange(e.target.value ? `${e.target.value}:00` : "")}
        className={cn(
          "h-12 w-full rounded-lg border bg-brand-surface px-3.5 text-[16px] text-brand-text",
          "outline-none transition focus:border-2 focus:border-brand-primary disabled:opacity-50",
          error ? "border-2 border-brand-danger" : "border-brand-border",
        )}
      />
      {error ? (
        <p className="mt-1 text-[13px] font-medium text-brand-danger" aria-live="polite">
          {error}
        </p>
      ) : null}
    </div>
  );
}
