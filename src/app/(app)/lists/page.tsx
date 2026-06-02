"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { ErrorView } from "@/components/ErrorView";
import { PageHeader } from "@/components/PageHeader";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Spinner } from "@/components/Spinner";
import { TaskListCard } from "@/components/TaskListCard";
import { useToast } from "@/components/Toast";
import { ConfirmSheet } from "@/components/sheets/ConfirmSheet";
import { ListActionsSheet } from "@/components/sheets/ListActionsSheet";
import { ListFormSheet } from "@/components/sheets/ListFormSheet";
import { useLists } from "@/hooks/useLists";
import { listService } from "@/services/listService";
import { ApiError, ListSummary } from "@/types/api";

type SheetKind = "create" | "rename" | "delete" | "actions" | null;

export default function ListsPage() {
  const { lists, loading, error, refetch } = useLists();
  const { showError } = useToast();

  const [sheet, setSheet] = useState<SheetKind>(null);
  const [selected, setSelected] = useState<ListSummary | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const closeSheets = () => {
    setSheet(null);
    setSelected(null);
  };

  // Run a mutation, surface errors, then refetch + close on success.
  const mutate = async (op: () => Promise<unknown>) => {
    setSubmitting(true);
    try {
      await op();
      closeSheets();
      await refetch();
    } catch (e) {
      showError((e as ApiError).message);
    } finally {
      setSubmitting(false);
    }
  };

  const openCreate = () => {
    setSelected(null);
    setSheet("create");
  };
  const openActions = (item: ListSummary) => {
    setSelected(item);
    setSheet("actions");
  };

  const handleCreate = (name: string) => mutate(() => listService.createList({ name }));
  const handleRename = (name: string) => {
    if (!selected) return;
    return mutate(() => listService.updateList(selected.id, { name }));
  };
  const handleDelete = () => {
    if (!selected) return;
    return mutate(() => listService.deleteList(selected.id));
  };

  return (
    <ScreenContainer maxW="max-w-5xl">
      <PageHeader
        title="Tus listas"
        action={
          <Button
            title="Nueva lista"
            onClick={openCreate}
            fullWidth={false}
            icon={<Plus size={20} />}
          />
        }
      />

      {loading ? (
        <div className="flex flex-1 items-center justify-center py-16">
          <Spinner size={28} />
        </div>
      ) : error ? (
        <ErrorView message={error} onRetry={refetch} />
      ) : lists.length === 0 ? (
        <EmptyState
          title="Aún no hay listas"
          message="Crea tu primera lista para empezar a organizar tareas."
          icon="tray"
          actionLabel="Nueva lista"
          onAction={openCreate}
        />
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {lists.map((item) => (
            <li key={item.id}>
              <TaskListCard item={item} onMenu={() => openActions(item)} />
            </li>
          ))}
        </ul>
      )}

      <ListFormSheet
        visible={sheet === "create"}
        title="Nueva lista"
        confirmLabel="Crear"
        submitting={submitting}
        onSubmit={handleCreate}
        onCancel={closeSheets}
      />

      <ListFormSheet
        visible={sheet === "rename"}
        title="Renombrar lista"
        confirmLabel="Guardar"
        initialName={selected?.name ?? ""}
        submitting={submitting}
        onSubmit={handleRename}
        onCancel={closeSheets}
      />

      <ListActionsSheet
        visible={sheet === "actions"}
        listName={selected?.name ?? ""}
        onRename={() => setSheet("rename")}
        onDelete={() => setSheet("delete")}
        onCancel={closeSheets}
      />

      <ConfirmSheet
        visible={sheet === "delete"}
        title={`¿Eliminar "${selected?.name ?? ""}"?`}
        message="Esto también elimina permanentemente todas las tareas de esta lista."
        confirmLabel="Eliminar"
        loading={submitting}
        onConfirm={handleDelete}
        onCancel={closeSheets}
      />
    </ScreenContainer>
  );
}
