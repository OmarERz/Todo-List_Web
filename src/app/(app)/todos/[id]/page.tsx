"use client";

import { Calendar, Check } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/Button";
import { ErrorView } from "@/components/ErrorView";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Spinner } from "@/components/Spinner";
import { useToast } from "@/components/Toast";
import { ConfirmSheet } from "@/components/sheets/ConfirmSheet";
import { TaskFormSheet, TaskFormValues } from "@/components/sheets/TaskFormSheet";
import { useTodoDetail } from "@/hooks/useTodoDetail";
import { cn } from "@/lib/cn";
import { formatDueDate, isOverdue } from "@/lib/date";
import { todoService } from "@/services/todoService";
import { ApiError } from "@/types/api";

type SheetKind = "edit" | "delete" | null;

export default function TodoDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const router = useRouter();
  const { showError } = useToast();

  const { todo, loading, error, refetch, setTodo } = useTodoDetail(id);

  const [sheet, setSheet] = useState<SheetKind>(null);
  const [submitting, setSubmitting] = useState(false);

  const closeSheet = () => setSheet(null);

  const mutate = async (op: () => Promise<unknown>, afterSuccess?: () => void) => {
    setSubmitting(true);
    try {
      await op();
      closeSheet();
      if (afterSuccess) afterSuccess();
      else await refetch();
    } catch (e) {
      showError((e as ApiError).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async () => {
    if (!todo) return;
    const next = !todo.completed;
    setTodo((prev) => (prev ? { ...prev, completed: next } : prev));
    try {
      await todoService.toggleComplete(todo.id, next);
    } catch (e) {
      setTodo((prev) => (prev ? { ...prev, completed: !next } : prev));
      showError((e as ApiError).message);
    }
  };

  const handleEdit = (v: TaskFormValues) =>
    mutate(() => todoService.updateTodo(id, { title: v.title, description: v.description, dueDate: v.dueDate }));

  const handleDelete = () =>
    mutate(
      () => todoService.deleteTodo(id),
      () => {
        closeSheet();
        router.back();
      },
    );

  const overdue = todo ? isOverdue(todo.dueDate, todo.completed) : false;

  return (
    <>
      <AppHeader title="Tarea" />
      <ScreenContainer maxW="max-w-2xl">
        {loading ? (
          <div className="flex flex-1 items-center justify-center py-24">
            <Spinner size={28} />
          </div>
        ) : error || !todo ? (
          <ErrorView message={error ?? "Tarea no encontrada."} onRetry={refetch} />
        ) : (
          <>
            <button
              type="button"
              role="checkbox"
              aria-checked={todo.completed}
              aria-label={todo.completed ? `Marcar ${todo.title} como incompleta` : `Marcar ${todo.title} como completa`}
              onClick={handleToggle}
              className="mb-6 mt-4 flex items-center gap-3"
            >
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border-2 transition",
                  todo.completed ? "border-brand-success bg-brand-success" : "border-brand-primary",
                )}
              >
                {todo.completed ? <Check size={16} className="text-brand-surface" strokeWidth={3} /> : null}
              </span>
              <span className="text-[15px] font-semibold text-brand-text-secondary">
                {todo.completed ? "Completada" : "Marcar como completa"}
              </span>
            </button>

            <h1
              className={cn(
                "text-[26px] font-extrabold",
                todo.completed ? "text-brand-text-secondary line-through" : "text-brand-text",
              )}
            >
              {todo.title}
            </h1>

            {todo.dueDate ? (
              <div className="mt-3 flex items-center gap-2">
                <Calendar size={18} className={overdue ? "text-brand-danger" : "text-brand-text-secondary"} />
                <span className={cn("text-[15px] font-medium", overdue ? "text-brand-danger" : "text-brand-text-secondary")}>
                  {formatDueDate(todo.dueDate)}
                  {overdue ? " - Vencida" : ""}
                </span>
              </div>
            ) : null}

            <p className="mb-2 mt-7 text-[11px] font-bold uppercase tracking-[0.8px] text-brand-text-secondary">
              Descripción
            </p>
            <p className="text-[16px] leading-6 text-brand-text">
              {todo.description?.trim() ? todo.description : "Sin descripción."}
            </p>

            <div className="mt-10 flex flex-col gap-3">
              <Button title="Editar" onClick={() => setSheet("edit")} />
              <Button title="Eliminar" variant="danger" onClick={() => setSheet("delete")} />
            </div>

            <TaskFormSheet
              visible={sheet === "edit"}
              mode="edit"
              initialTitle={todo.title}
              initialDescription={todo.description ?? ""}
              initialDueDate={todo.dueDate}
              submitting={submitting}
              onSubmit={handleEdit}
              onCancel={closeSheet}
            />

            <ConfirmSheet
              visible={sheet === "delete"}
              title={`¿Eliminar "${todo.title}"?`}
              message="Esto elimina permanentemente esta tarea."
              confirmLabel="Eliminar"
              loading={submitting}
              onConfirm={handleDelete}
              onCancel={closeSheet}
            />
          </>
        )}
      </ScreenContainer>
    </>
  );
}
