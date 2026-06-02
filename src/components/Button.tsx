"use client";

import { ReactNode } from "react";

import { cn } from "@/lib/cn";
import { Spinner } from "@/components/Spinner";

type Variant = "primary" | "secondary" | "danger";

type Props = {
  title: string;
  onClick: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
  /** Full-width block button (default). Set false for an inline auto-width action. */
  fullWidth?: boolean;
  /** Optional leading icon. */
  icon?: ReactNode;
};

// MASTER: primary = accent fill 52px; secondary = outlined primary 48px; danger = danger fill 52px.
const CONTAINER: Record<Variant, string> = {
  primary: "bg-brand-accent h-[52px] hover:brightness-105 active:brightness-95",
  secondary:
    "bg-transparent border-[1.5px] border-brand-primary h-[48px] hover:bg-brand-primary/5 active:bg-brand-primary/10",
  danger: "bg-brand-danger h-[52px] hover:brightness-105 active:brightness-95",
};

const LABEL: Record<Variant, string> = {
  primary: "text-brand-surface",
  secondary: "text-brand-primary",
  danger: "text-brand-surface",
};

const SPINNER: Record<Variant, string> = {
  primary: "text-brand-surface",
  secondary: "text-brand-primary",
  danger: "text-brand-surface",
};

export function Button({
  title,
  onClick,
  variant = "primary",
  loading = false,
  disabled = false,
  type = "button",
  ariaLabel,
  fullWidth = true,
  icon,
}: Props) {
  const isDisabled = disabled || loading;
  return (
    <button
      type={type}
      aria-label={ariaLabel ?? title}
      aria-busy={loading}
      disabled={isDisabled}
      onClick={onClick}
      className={cn(
        "flex items-center justify-center gap-2 rounded-2xl text-[16px] font-bold transition",
        "outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
        fullWidth ? "w-full px-4" : "w-auto px-5",
        CONTAINER[variant],
        LABEL[variant],
        isDisabled && "opacity-50",
      )}
    >
      {loading ? (
        <Spinner className={SPINNER[variant]} size={20} />
      ) : (
        <>
          {icon}
          {title}
        </>
      )}
    </button>
  );
}
