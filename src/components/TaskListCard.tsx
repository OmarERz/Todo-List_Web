"use client";

import { ChevronRight, Ellipsis } from "lucide-react";
import { useRouter } from "next/navigation";

import { ListSummary } from "@/types/api";

type Props = {
  item: ListSummary;
  onMenu?: () => void;
};

// Card uses a div with role=button (not a <button>) so the optional menu <button>
// can nest without invalid interactive-in-interactive HTML.
export function TaskListCard({ item, onMenu }: Props) {
  const router = useRouter();
  const open = () => router.push(`/lists/${item.id}`);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Abrir lista ${item.name}`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      className="flex h-full cursor-pointer items-stretch overflow-hidden rounded-3xl bg-brand-surface shadow-[var(--shadow-card)] outline-none transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(91,33,182,0.12)] focus-visible:ring-2 focus-visible:ring-brand-primary"
    >
      {/* Left accent bar (5px, full height) */}
      <span aria-hidden="true" className="w-[5px] shrink-0 bg-brand-primary-light" />

      <div className="flex flex-1 items-center justify-between gap-1 py-[18px] pl-4 pr-4">
        <span className="flex-1 truncate text-[16px] font-semibold text-brand-text">{item.name}</span>

        {onMenu ? (
          <button
            type="button"
            aria-label={`Opciones de ${item.name}`}
            onClick={(e) => {
              e.stopPropagation();
              onMenu();
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full text-brand-text-secondary transition hover:bg-brand-primary/5"
          >
            <Ellipsis size={22} />
          </button>
        ) : null}

        <ChevronRight size={22} className="shrink-0 text-brand-text-secondary" />
      </div>
    </div>
  );
}
