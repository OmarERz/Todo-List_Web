// Client-side validators mirroring the frozen backend rules (docs/IMPLEMENTATION_PLAN.md).
// Validate before submit — don't rely on the backend's plain-text 400s for UX.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// 8–64 chars + at least one lower, one upper, one digit.
const PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

export const PASSWORD_HELP = "Mínimo 8 caracteres, con mayúscula, minúscula y número.";

/** Returns an error message, or undefined if valid. */
export function validateEmail(email: string): string | undefined {
  const v = email.trim();
  if (!v) return "El correo es obligatorio.";
  if (v.length > 150) return "El correo es demasiado largo.";
  if (!EMAIL_RE.test(v)) return "Correo inválido.";
  return undefined;
}

export function validatePassword(password: string): string | undefined {
  if (!password) return "La contraseña es obligatoria.";
  if (password.length < 8 || password.length > 64) return "Debe tener entre 8 y 64 caracteres.";
  if (!PASSWORD_RE.test(password)) return PASSWORD_HELP;
  return undefined;
}

/** Login only checks the password is present (rules are enforced at register). */
export function validatePasswordPresent(password: string): string | undefined {
  if (!password) return "La contraseña es obligatoria.";
  return undefined;
}

export function validateFullName(fullName: string): string | undefined {
  const v = fullName.trim();
  if (!v) return "El nombre es obligatorio.";
  if (v.length < 2 || v.length > 100) return "Debe tener entre 2 y 100 caracteres.";
  return undefined;
}
