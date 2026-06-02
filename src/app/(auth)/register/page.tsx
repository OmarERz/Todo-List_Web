"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { useAuth } from "@/hooks/useAuth";
import { firebaseAuthMessage } from "@/lib/authErrors";
import {
  PASSWORD_HELP,
  validateEmail,
  validateFullName,
  validatePassword,
} from "@/lib/validation";
import { ApiError } from "@/types/api";

export default function RegisterPage() {
  const { signUp } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nameError, setNameError] = useState<string>();
  const [emailError, setEmailError] = useState<string>();
  const [passwordError, setPasswordError] = useState<string>();
  const [formError, setFormError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    const nErr = validateFullName(fullName);
    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    setNameError(nErr);
    setEmailError(eErr);
    setPasswordError(pErr);
    setFormError(undefined);
    if (nErr || eErr || pErr) return;

    setSubmitting(true);
    try {
      await signUp({ fullName: fullName.trim(), email: email.trim(), password });
      // Success: signUp auto-signs-in → (auth) layout redirects to /lists.
    } catch (err) {
      // register() throws normalized ApiError (plain-text backend body, e.g. email taken);
      // the chained signIn throws a Firebase error → map to Spanish.
      const apiErr = err as Partial<ApiError>;
      setFormError(
        typeof apiErr?.message === "string" && typeof apiErr?.status === "number"
          ? apiErr.message
          : firebaseAuthMessage(err),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl bg-brand-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
      <h1 className="text-[30px] font-extrabold text-brand-text">Crear cuenta</h1>
      <p className="mb-8 mt-1 text-[16px] font-medium text-brand-text-secondary">
        Empieza a organizar tus tareas
      </p>

      <FormField
        label="Nombre completo"
        value={fullName}
        onChange={setFullName}
        error={nameError}
        autoComplete="name"
        placeholder="Tu nombre"
        disabled={submitting}
      />
      <FormField
        label="Correo"
        type="email"
        value={email}
        onChange={setEmail}
        error={emailError}
        autoComplete="email"
        placeholder="tu@correo.com"
        disabled={submitting}
      />
      <FormField
        label="Contraseña"
        type="password"
        value={password}
        onChange={setPassword}
        error={passwordError}
        autoComplete="new-password"
        placeholder="••••••••"
        disabled={submitting}
        onSubmit={onSubmit}
      />
      {!passwordError ? (
        <p className="-mt-2 mb-4 text-[13px] text-brand-text-secondary">{PASSWORD_HELP}</p>
      ) : null}

      {formError ? (
        <p className="mb-3 text-[14px] font-medium text-brand-danger">{formError}</p>
      ) : null}

      <div className="mt-2">
        <Button title="Crear cuenta" onClick={onSubmit} loading={submitting} />
      </div>

      <div className="mt-6 flex justify-center text-[15px]">
        <span className="font-medium text-brand-text-secondary">¿Ya tienes cuenta? </span>
        <Link href="/login" className="ml-1 font-bold text-brand-primary">
          Inicia sesión
        </Link>
      </div>
    </div>
  );
}
