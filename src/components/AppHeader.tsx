"use client";

// Top header for detail screens (list / todo). Back button + title + optional right action.
// Replaces expo-router's Stack.Screen native header.

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  title: string;
  right?: ReactNode;
};

export function AppHeader({ title, right }: Props) {
  const router = useRouter();
  return (
    <header className="sticky top-0 z-30 border-b border-brand-border bg-brand-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center gap-1 px-3 md:px-8">
        <button
          type="button"
          aria-label="Volver"
          onClick={() => router.back()}
          className="-ml-1 flex h-11 w-11 items-center justify-center rounded-full text-brand-primary transition hover:bg-brand-primary/5"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 truncate text-[18px] font-bold text-brand-text">{title}</h1>
        {right ? <div className="flex items-center">{right}</div> : null}
      </div>
    </header>
  );
}
