"use client";

import { Button } from "@/components/Button";
import { Sheet } from "@/components/Sheet";

type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmSheet({
  visible,
  title,
  message,
  confirmLabel = "Eliminar",
  loading = false,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <Sheet visible={visible} onDismiss={onCancel} dismissDisabled={loading} ariaLabel={title}>
      <h2 className="mt-4 text-[18px] font-bold text-brand-text">{title}</h2>
      <p className="mt-2 text-[16px] text-brand-text-secondary">{message}</p>

      <div className="mt-6 flex flex-col gap-3">
        <Button title={confirmLabel} onClick={onConfirm} variant="danger" loading={loading} />
        <Button title="Cancelar" onClick={onCancel} variant="secondary" disabled={loading} />
      </div>
    </Sheet>
  );
}
