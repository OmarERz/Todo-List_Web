"use client";

import { cn } from "@/lib/cn";

type BaseProps = {
  /** Optional all-caps field label. Omit when a FormField owns the label. */
  label?: string;
  /** Render error-state border. FormField passes this when it has an error. */
  hasError?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  multiline?: boolean;
  type?: "text" | "email" | "password" | "search";
  autoFocus?: boolean;
  autoComplete?: string;
  ariaLabel?: string;
  onSubmit?: () => void;
};

const FIELD =
  "w-full rounded-lg border bg-brand-surface px-3.5 text-[16px] text-brand-text " +
  "placeholder:text-brand-placeholder outline-none transition " +
  "focus:border-2 focus:border-brand-primary disabled:opacity-50";

export function Input({
  label,
  hasError,
  value,
  onChange,
  placeholder,
  disabled,
  multiline,
  type = "text",
  autoFocus,
  autoComplete,
  ariaLabel,
  onSubmit,
}: BaseProps) {
  const borderClass = hasError ? "border-2 border-brand-danger" : "border-brand-border";

  return (
    <div>
      {label ? (
        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.8px] text-brand-text-secondary">
          {label}
        </label>
      ) : null}

      {multiline ? (
        <textarea
          aria-label={ariaLabel ?? label ?? placeholder}
          aria-invalid={!!hasError}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          className={cn(FIELD, borderClass, "min-h-[104px] resize-y py-3 leading-6")}
        />
      ) : (
        <input
          type={type}
          aria-label={ariaLabel ?? label ?? placeholder}
          aria-invalid={!!hasError}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && onSubmit) {
              e.preventDefault();
              onSubmit();
            }
          }}
          className={cn(FIELD, borderClass, "h-12")}
        />
      )}
    </div>
  );
}
