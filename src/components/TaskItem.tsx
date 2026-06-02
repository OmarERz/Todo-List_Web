"use client";

import { Check, Ellipsis } from "lucide-react";

import { cn } from "@/lib/cn";
import { formatDueDate, isOverdue } from "@/lib/date";
import { TodoSummary } from "@/types/api";

type Props = {
  todo: TodoSummary;
  onToggle: (id: string) => void;
  onMenu: (id: string) => void;
  /** Click the title/due area to open task detail. */
  onPress?: (id: string) => void;
};

export function TaskItem({ todo, onToggle, onMenu, onPress }: Props) {
  const overdue = isOverdue(todo.dueDate, todo.completed);

  return (
    <div
      className={cn(
        "mb-3 flex items-center justify-between gap-2 rounded-2xl p-4",
        todo.completed ? "bg-brand-surface-muted" : "bg-brand-surface shadow-[var(--shadow-card)]",
      )}
    >
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          role="checkbox"
          aria-checked={todo.completed}
          aria-label={todo.completed ? `Marcar ${todo.title} como incompleta` : `Marcar ${todo.title} como completa`}
          onClick={() => onToggle(todo.id)}
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition",
            todo.completed ? "border-brand-success bg-brand-success" : "border-brand-primary hover:bg-brand-primary/5",
          )}
        >
          {todo.completed ? <Check size={14} className="text-brand-surface" strokeWidth={3} /> : null}
        </button>

        <button
          type="button"
          disabled={!onPress}
          onClick={() => onPress?.(todo.id)}
          className="flex-1 text-left disabled:cursor-default"
        >
          <span
            className={cn(
              "block text-[16px] font-semibold",
              todo.completed ? "text-brand-text-secondary line-through" : "text-brand-text",
            )}
          >
            {todo.title}
          </span>
          {todo.dueDate ? (
            <span
              className={cn(
                "mt-0.5 block text-[13px] font-medium",
                overdue ? "text-brand-danger" : "text-brand-text-secondary",
              )}
            >
              {formatDueDate(todo.dueDate)}
              {overdue ? " - Vencida" : ""}
            </span>
          ) : null}
        </button>
      </div>

      <button
        type="button"
        aria-label={`Opciones de la tarea ${todo.title}`}
        onClick={() => onMenu(todo.id)}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-brand-text-secondary transition hover:bg-brand-primary/5"
      >
        <Ellipsis size={20} />
      </button>
    </div>
  );
}
