"use client";

import { TriangleAlert } from "lucide-react";

import { Button } from "@/components/Button";

type Props = {
  message: string;
  onRetry: () => void;
};

export function ErrorView({ message, onRetry }: Props) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
      <TriangleAlert size={44} className="text-brand-danger" strokeWidth={1.75} />
      <p className="mt-4 text-[16px] font-semibold text-brand-danger">{message}</p>
      <div className="mt-6 w-full max-w-[240px]">
        <Button title="Reintentar" onClick={onRetry} variant="secondary" />
      </div>
    </div>
  );
}
