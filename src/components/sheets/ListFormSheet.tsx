"use client";

import { useState } from "react";

import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { Sheet } from "@/components/Sheet";

type Props = {
  visible: boolean;
  title: string;
  initialName?: string;
  confirmLabel?: string;
  submitting?: boolean;
  onSubmit: (name: string) => void;
  onCancel: () => void;
};

// Inner form mounts only while the sheet is open (Sheet renders nothing when closed),
// so useState seeds fresh from props on each open — no reset effect needed.
function ListForm({
  initialName,
  confirmLabel,
  submitting,
  onSubmit,
  onCancel,
}: {
  initialName: string;
  confirmLabel: string;
  submitting: boolean;
  onSubmit: (name: string) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState<string | undefined>();

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError("El nombre de la lista es obligatorio.");
      return;
    }
    onSubmit(trimmed);
  };

  return (
    <>
      <FormField
        label="Nombre de la lista"
        value={name}
        onChange={(t) => {
          setName(t);
          if (error) setError(undefined);
        }}
        error={error}
        autoFocus
        placeholder="ej. Compras"
        disabled={submitting}
        onSubmit={handleSubmit}
      />

      <div className="flex flex-col gap-3">
        <Button title={confirmLabel} onClick={handleSubmit} loading={submitting} />
        <Button title="Cancelar" onClick={onCancel} variant="secondary" disabled={submitting} />
      </div>
    </>
  );
}

export function ListFormSheet({
  visible,
  title,
  initialName = "",
  confirmLabel = "Guardar",
  submitting = false,
  onSubmit,
  onCancel,
}: Props) {
  return (
    <Sheet visible={visible} onDismiss={onCancel} dismissDisabled={submitting} ariaLabel={title}>
      <h2 className="mb-4 mt-4 text-[18px] font-bold text-brand-text">{title}</h2>
      <ListForm
        initialName={initialName}
        confirmLabel={confirmLabel}
        submitting={submitting}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    </Sheet>
  );
}
