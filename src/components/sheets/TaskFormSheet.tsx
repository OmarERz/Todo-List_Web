"use client";

import { useState } from "react";

import { Button } from "@/components/Button";
import { DatePickerField } from "@/components/DatePickerField";
import { FormField } from "@/components/FormField";
import { Sheet } from "@/components/Sheet";

export type TaskFormValues = {
  title: string;
  description: string;
  dueDate: string;
};

type Props = {
  visible: boolean;
  mode: "create" | "edit";
  initialTitle?: string;
  initialDescription?: string;
  initialDueDate?: string;
  submitting?: boolean;
  onSubmit: (values: TaskFormValues) => void;
  onCancel: () => void;
};

type Errors = { title?: string; description?: string; dueDate?: string };

// Inner form mounts only while the sheet is open, so useState seeds fresh from props
// on each open — no reset effect needed. Edit prefills description from GET /todo/{id}.
function TaskForm({
  mode,
  initialTitle,
  initialDescription,
  initialDueDate,
  submitting,
  onSubmit,
  onCancel,
}: {
  mode: "create" | "edit";
  initialTitle: string;
  initialDescription: string;
  initialDueDate: string;
  submitting: boolean;
  onSubmit: (values: TaskFormValues) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [dueDate, setDueDate] = useState(initialDueDate);
  const [errors, setErrors] = useState<Errors>({});

  const handleSubmit = () => {
    const next: Errors = {};
    const trimmedTitle = title.trim();
    if (!trimmedTitle) next.title = "El título es obligatorio.";
    if (!description.trim()) next.description = "La descripción es obligatoria.";
    if (!dueDate) next.dueDate = "La fecha límite es obligatoria.";

    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    onSubmit({ title: trimmedTitle, description: description.trim(), dueDate });
  };

  return (
    <>
      <FormField
        label="Título"
        value={title}
        onChange={(t) => {
          setTitle(t);
          if (errors.title) setErrors((e) => ({ ...e, title: undefined }));
        }}
        error={errors.title}
        autoFocus
        placeholder="ej. Comprar leche"
        disabled={submitting}
      />

      <FormField
        label="Descripción"
        value={description}
        onChange={(t) => {
          setDescription(t);
          if (errors.description) setErrors((e) => ({ ...e, description: undefined }));
        }}
        error={errors.description}
        placeholder="Agrega algún detalle"
        multiline
        disabled={submitting}
      />

      <DatePickerField
        label="Fecha límite"
        value={dueDate}
        onChange={(iso) => {
          setDueDate(iso);
          if (errors.dueDate) setErrors((e) => ({ ...e, dueDate: undefined }));
        }}
        error={errors.dueDate}
        disabled={submitting}
      />

      <div className="flex flex-col gap-3">
        <Button
          title={mode === "create" ? "Agregar tarea" : "Guardar"}
          onClick={handleSubmit}
          loading={submitting}
        />
        <Button title="Cancelar" onClick={onCancel} variant="secondary" disabled={submitting} />
      </div>
    </>
  );
}

export function TaskFormSheet({
  visible,
  mode,
  initialTitle = "",
  initialDescription = "",
  initialDueDate = "",
  submitting = false,
  onSubmit,
  onCancel,
}: Props) {
  const sheetTitle = mode === "create" ? "Nueva tarea" : "Editar tarea";

  // key forces a fresh form mount when the prefilled edit values arrive (async GET /todo/{id}).
  const formKey = `${initialTitle}|${initialDescription}|${initialDueDate}`;

  return (
    <Sheet visible={visible} onDismiss={onCancel} dismissDisabled={submitting} ariaLabel={sheetTitle}>
      <h2 className="mb-4 mt-4 text-[18px] font-bold text-brand-text">{sheetTitle}</h2>
      <TaskForm
        key={formKey}
        mode={mode}
        initialTitle={initialTitle}
        initialDescription={initialDescription}
        initialDueDate={initialDueDate}
        submitting={submitting}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    </Sheet>
  );
}
