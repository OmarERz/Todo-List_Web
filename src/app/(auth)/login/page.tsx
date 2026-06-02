"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { useAuth } from "@/hooks/useAuth";
import { firebaseAuthMessage } from "@/lib/authErrors";
import { validateEmail, validatePasswordPresent } from "@/lib/validation";

export default function LoginPage() {
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState<string>();
  const [passwordError, setPasswordError] = useState<string>();
  const [formError, setFormError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    const eErr = validateEmail(email);
    const pErr = validatePasswordPresent(password);
    setEmailError(eErr);
    setPasswordError(pErr);
    setFormError(undefined);
    if (eErr || pErr) return;

    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
      // Success: (auth) layout redirects to /lists once `user` flips.
    } catch (err) {
      setFormError(firebaseAuthMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl bg-brand-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
      <h1 className="text-[30px] font-extrabold text-brand-text">Bienvenido</h1>
      <p className="mb-8 mt-1 text-[16px] font-medium text-brand-text-secondary">
        Inicia sesión para continuar
      </p>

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
        autoComplete="current-password"
        placeholder="••••••••"
        disabled={submitting}
        onSubmit={onSubmit}
      />

      {formError ? (
        <p className="mb-3 text-[14px] font-medium text-brand-danger">{formError}</p>
      ) : null}

      <div className="mt-2">
        <Button title="Iniciar sesión" onClick={onSubmit} loading={submitting} />
      </div>

      <div className="mt-6 flex justify-center text-[15px]">
        <span className="font-medium text-brand-text-secondary">¿No tienes cuenta? </span>
        <Link href="/register" className="ml-1 font-bold text-brand-primary">
          Regístrate
        </Link>
      </div>
    </div>
  );
}
