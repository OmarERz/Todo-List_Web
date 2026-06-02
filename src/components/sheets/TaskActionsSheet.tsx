"use client";

import { Button } from "@/components/Button";
import { Sheet } from "@/components/Sheet";

type Props = {
  visible: boolean;
  taskTitle: string;
  onEdit: () => void;
  onDelete: () => void;
  onCancel: () => void;
};

export function TaskActionsSheet({ visible, taskTitle, onEdit, onDelete, onCancel }: Props) {
  const title = taskTitle || "Acciones de tarea";
  return (
    <Sheet visible={visible} onDismiss={onCancel} ariaLabel={`Acciones de ${title}`}>
      <h2 className="mb-6 mt-4 truncate text-[18px] font-bold text-brand-text">{title}</h2>
      <div className="flex flex-col gap-3">
        <Button title="Editar" onClick={onEdit} variant="secondary" />
        <Button title="Eliminar" onClick={onDelete} variant="danger" />
        <Button title="Cancelar" onClick={onCancel} variant="secondary" />
      </div>
    </Sheet>
  );
}
