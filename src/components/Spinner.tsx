"use client";

import { cn } from "@/lib/cn";

type Props = {
  /** Tailwind text-color class controls the spinner color (currentColor). */
  className?: string;
  size?: number;
};

// Brand-tinted loading spinner (CSS border spinner, color via currentColor).
export function Spinner({ className = "text-brand-primary", size = 22 }: Props) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn("inline-block animate-spin rounded-full border-2 border-current border-t-transparent", className)}
      style={{ width: size, height: size }}
    />
  );
}
