"use client";

// Lightweight toast — replaces RN's Alert.alert for mutation errors. Bottom-centered,
// auto-dismiss. useToast().showError(message) from any client component.

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { createPortal } from "react-dom";

type Toast = { id: number; message: string; tone: "error" | "info" };
type ToastContextValue = { showError: (message: string) => void; showInfo: (message: string) => void };

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  // Portal renders only after mount so the first client render matches the server
  // (both skip the portal) — avoids a hydration mismatch.
  const [mounted, setMounted] = useState(false);
  // Canonical SSR portal guard: flip after mount so server + first client render match.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional mount flag
  useEffect(() => setMounted(true), []);

  const push = useCallback((message: string, tone: Toast["tone"]) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({
      showError: (m) => push(m, "error"),
      showInfo: (m) => push(m, "info"),
    }),
    [push],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {mounted &&
        createPortal(
          <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 px-4">
            {toasts.map((t) => (
              <div
                key={t.id}
                role="alert"
                className={
                  "pointer-events-auto w-full max-w-[440px] rounded-2xl px-4 py-3 text-[14px] font-semibold text-brand-surface shadow-[0_4px_16px_rgba(0,0,0,0.2)] " +
                  (t.tone === "error" ? "bg-brand-danger" : "bg-brand-primary")
                }
              >
                {t.message}
              </div>
            ))}
          </div>,
          document.body,
        )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
}
