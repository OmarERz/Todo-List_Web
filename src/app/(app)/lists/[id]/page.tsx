"use client";

import { Ellipsis, Plus } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { ErrorView } from "@/components/ErrorView";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Spinner } from "@/components/Spinner";
import { TaskItem } from "@/components/TaskItem";
import { useToast } from "@/components/Toast";
import { ConfirmSheet } from "@/components/sheets/ConfirmSheet";
import { ListActionsSheet } from "@/components/sheets/ListActionsSheet";
import { ListFormSheet } from "@/components/sheets/ListFormSheet";
import { TaskActionsSheet } from "@/components/sheets/TaskActionsSheet";
import { TaskFormSheet, TaskFormValues } from "@/components/sheets/TaskFormSheet";
import { useListDetail } from "@/hooks/useListDetail";
import { listService } from "@/services/listService";
import { todoService } from "@/services/todoService";
import { ApiError, TodoFull, TodoSummary } from "@/types/api";

type SheetKind =
  | "taskCreate"
  | "taskEdit"
  | "taskDelete"
  | "taskActions"
  | "listActions"
  | "listRename"
  | "listDelete"
  | null;

export default function ListDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const router = useRouter();
  const { showError } = useToast();

  const { detail, loading, error, refetch, setDetail } = useListDetail(id);

  const [sheet, setSheet] = useState<SheetKind>(null);
  const [selected, setSelected] = useState<TodoSummary | null>(null);
  const [editTodo, setEditTodo] = useState<TodoFull | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const todos = detail?.todos ?? [];
  const remaining = todos.filter((t) => !t.completed).length;

  const closeSheets = () => {
    setSheet(null);
    setSelected(null);
  };

  // Run a mutation, surface errors, then refetch + close on success.
  const mutate = async (op: () => Promise<unknown>, afterSuccess?: () => void) => {
    setSubmitting(true);
    try {
      await op();
      closeSheets();
      if (afterSuccess) afterSuccess();
      else await refetch();
    } catch (e) {
      showError((e as ApiError).message);
    } finally {
      setSubmitting(false);
    }
  };

  // Optimistic toggle: flip locally, call API, rollback on error.
  const handleToggle = async (todoId: string) => {
    const target = todos.find((t) => t.id === todoId);
    if (!target) return;
    const next = !target.completed;

    setDetail((prev) =>
      prev
        ? { ...prev, todos: prev.todos.map((t) => (t.id === todoId ? { ...t, completed: next } : t)) }
        : prev,
    );

    try {
      await todoService.toggleComplete(todoId, next);
    } catch (e) {
      setDetail((prev) =>
        prev
          ? { ...prev, todos: prev.todos.map((t) => (t.id === todoId ? { ...t, completed: !next } : t)) }
          : prev,
      );
      showError((e as ApiError).message);
    }
  };

  const openTaskActions = (todoId: string) => {
    const target = todos.find((t) => t.id === todoId);
    if (!target) return;
    setSelected(target);
    setSheet("taskActions");
  };

  const openTodo = (todoId: string) => router.push(`/todos/${todoId}`);

  const handleCreateTask = (v: TaskFormValues) =>
    mutate(() => todoService.createTodo({ title: v.title, description: v.description, dueDate: v.dueDate, listId: id }));

  const handleDeleteTask = () => {
    if (!selected) return;
    return mutate(() => todoService.deleteTodo(selected.id));
  };

  const handleEditTask = (v: TaskFormValues) => {
    if (!editTodo) return;
    return mutate(() =>
      todoService.updateTodo(editTodo.id, { title: v.title, description: v.description, dueDate: v.dueDate }),
    );
  };

  const handleRenameList = (name: string) => mutate(() => listService.updateList(id, { name }));

  const handleDeleteList = () =>
    mutate(
      () => listService.deleteList(id),
      () => {
        closeSheets();
        router.push("/lists"); // Home refetches on focus.
      },
    );

  return (
    <>
      <AppHeader
        title={detail?.name ?? "Lista"}
        right={
          detail ? (
            <button
              type="button"
              aria-label={`Opciones de la lista ${detail.name}`}
              onClick={() => setSheet("listActions")}
              className="flex h-11 w-11 items-center justify-center rounded-full text-brand-text-secondary transition hover:bg-brand-primary/5"
            >
              <Ellipsis size={22} />
            </button>
          ) : null
        }
      />

      <ScreenContainer>
        {loading ? (
          <div className="flex flex-1 items-center justify-center py-16">
            <Spinner size={28} />
          </div>
        ) : error ? (
          <ErrorView message={error} onRetry={refetch} />
        ) : todos.length === 0 ? (
          <EmptyState
            title="Aún no hay tareas"
            message="Agrega tu primera tarea a esta lista."
            icon="tray"
            actionLabel="Agregar tarea"
            onAction={() => setSheet("taskCreate")}
          />
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="text-[22px] font-extrabold text-brand-text">Tareas</h2>
                <span className="rounded-full bg-brand-surface-muted px-3 py-1 text-[13px] font-semibold text-brand-text-secondary">
                  {remaining} pendientes
                </span>
              </div>
              <Button
                title="Agregar tarea"
                onClick={() => setSheet("taskCreate")}
                fullWidth={false}
                icon={<Plus size={20} />}
              />
            </div>

            <ul>
              {todos.map((item) => (
                <li key={item.id}>
                  <TaskItem todo={item} onToggle={handleToggle} onMenu={openTaskActions} onPress={openTodo} />
                </li>
              ))}
            </ul>
          </>
        )}
      </ScreenContainer>

      <TaskFormSheet
        visible={sheet === "taskCreate"}
        mode="create"
        submitting={submitting}
        onSubmit={handleCreateTask}
        onCancel={closeSheets}
      />

      <TaskFormSheet
        visible={sheet === "taskEdit"}
        mode="edit"
        initialTitle={editTodo?.title ?? ""}
        initialDescription={editTodo?.description ?? ""}
        initialDueDate={editTodo?.dueDate ?? ""}
        submitting={submitting}
        onSubmit={handleEditTask}
        onCancel={() => {
          setSheet(null);
          setEditTodo(null);
        }}
      />

      <TaskActionsSheet
        visible={sheet === "taskActions"}
        taskTitle={selected?.title ?? ""}
        onEdit={() => {
          if (!selected) return;
          const target = selected;
          closeSheets();
          // Seed with slim data, then hydrate description from GET /todo/{id}.
          setEditTodo({ ...target, description: "", listId: "" });
          setSheet("taskEdit");
          todoService.getTodo(target.id).then(setEditTodo).catch(() => {});
        }}
        onDelete={() => setSheet("taskDelete")}
        onCancel={closeSheets}
      />

      <ConfirmSheet
        visible={sheet === "taskDelete"}
        title={`¿Eliminar "${selected?.title ?? ""}"?`}
        message="Esto elimina permanentemente esta tarea."
        confirmLabel="Eliminar"
        loading={submitting}
        onConfirm={handleDeleteTask}
        onCancel={closeSheets}
      />

      <ListActionsSheet
        visible={sheet === "listActions"}
        listName={detail?.name ?? ""}
        onRename={() => setSheet("listRename")}
        onDelete={() => setSheet("listDelete")}
        onCancel={closeSheets}
      />

      <ListFormSheet
        visible={sheet === "listRename"}
        title="Renombrar lista"
        confirmLabel="Guardar"
        initialName={detail?.name ?? ""}
        submitting={submitting}
        onSubmit={handleRenameList}
        onCancel={closeSheets}
      />

      <ConfirmSheet
        visible={sheet === "listDelete"}
        title={`¿Eliminar "${detail?.name ?? ""}"?`}
        message="Esto también elimina permanentemente todas las tareas de esta lista."
        confirmLabel="Eliminar"
        loading={submitting}
        onConfirm={handleDeleteList}
        onCancel={closeSheets}
      />
    </>
  );
}
