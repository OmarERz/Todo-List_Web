"use client";

import { Button } from "@/components/Button";
import { Sheet } from "@/components/Sheet";

type Props = {
  visible: boolean;
  listName: string;
  onRename: () => void;
  onDelete: () => void;
  onCancel: () => void;
};

export function ListActionsSheet({ visible, listName, onRename, onDelete, onCancel }: Props) {
  const title = listName || "Acciones de lista";
  return (
    <Sheet visible={visible} onDismiss={onCancel} ariaLabel={`Acciones de ${title}`}>
      <h2 className="mb-6 mt-4 truncate text-[18px] font-bold text-brand-text">{title}</h2>
      <div className="flex flex-col gap-3">
        <Button title="Renombrar" onClick={onRename} variant="secondary" />
        <Button title="Eliminar" onClick={onDelete} variant="danger" />
        <Button title="Cancelar" onClick={onCancel} variant="secondary" />
      </div>
    </Sheet>
  );
}
