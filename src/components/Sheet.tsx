"use client";

// Web replacement for the RN bottom-sheet (todo-expo SheetFrame): a Modal + overlay.
// Accessible dialog — Escape + backdrop dismiss, scroll lock, focus moved inside,
// anchored to the bottom of the centered app column. No external dialog lib.

import { ReactNode, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

type Props = {
  visible: boolean;
  onDismiss: () => void;
  dismissDisabled?: boolean;
  ariaLabel: string;
  children: ReactNode;
};

export function Sheet({ visible, onDismiss, dismissDisabled = false, ariaLabel, children }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !dismissDisabled) onDismiss();
    };
    document.addEventListener("keydown", onKey);

    // Lock body scroll while open.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into the sheet.
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, dismissDisabled, onDismiss]);

  if (!visible || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !dismissDisabled) onDismiss();
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />

      {/* Panel — bottom sheet on mobile, centered modal on desktop */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        tabIndex={-1}
        className="animate-sheet-in md:animate-modal-in relative z-10 max-h-[90dvh] w-full max-w-[520px] overflow-y-auto rounded-t-3xl bg-brand-surface px-5 pb-8 pt-2 shadow-[0_-4px_24px_rgba(91,33,182,0.18)] outline-none md:max-w-md md:rounded-3xl md:p-6 md:shadow-[0_12px_40px_rgba(91,33,182,0.22)]"
      >
        {/* Grab handle (mobile only) */}
        <div className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-brand-border md:hidden" aria-hidden="true" />
        {children}
      </div>
    </div>,
    document.body,
  );
}
