"use client";

import { Input } from "@/components/Input";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  multiline?: boolean;
  type?: "text" | "email" | "password" | "search";
  autoFocus?: boolean;
  autoComplete?: string;
  onSubmit?: () => void;
};

// Label + Input + error text. Reuses Input and keeps the label tied to the field.
export function FormField({ label, error, ...inputProps }: Props) {
  return (
    <div className="mb-4">
      <Input label={label} hasError={!!error} ariaLabel={label} {...inputProps} />
      {error ? (
        <p className="mt-1 text-[13px] font-medium text-brand-danger" aria-live="polite">
          {error}
        </p>
      ) : null}
    </div>
  );
}
