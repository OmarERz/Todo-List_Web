// Axios instance + interceptors for the frozen Quarkus backend.
// - Request: attach the Firebase ID token (auto-refreshed by the SDK) as `Authorization: Bearer`.
// - Response (error): normalize the backend's PLAIN-TEXT error bodies into ApiError {status,message};
//   401 → signOut + redirect to /login; network/timeout → friendly message.

import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { signOut } from "firebase/auth";

import { ApiError } from "@/types/api";
import { auth } from "@/lib/firebase";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 15000,
});

// ── Request: attach Firebase ID token when signed in ─────────────
api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken(); // refreshes automatically when near expiry (~1h)
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Friendly Spanish fallbacks per status when the body is empty.
function fallbackMessage(status: number): string {
  switch (status) {
    case 400:
      return "Solicitud inválida.";
    case 401:
      return "No autorizado.";
    case 403:
      return "Acceso denegado.";
    case 404:
      return "No se encontró el recurso.";
    case 500:
      return "Error del servidor. Intenta de nuevo.";
    default:
      return "Ocurrió un error.";
  }
}

// ── Response: pass through; normalize errors to ApiError ─────────
api.interceptors.response.use(
  (res: AxiosResponse) => res,
  async (error: AxiosError) => {
    // No response → network failure or timeout.
    if (!error.response) {
      const apiError: ApiError = {
        status: 0,
        message: "No se pudo conectar con el servidor. Revisa tu conexión.",
      };
      return Promise.reject(apiError);
    }

    const status = error.response.status;
    const body = error.response.data;
    // Backend errors are plain-text bodies (not JSON).
    const text = typeof body === "string" ? body.trim() : "";
    const message = text || fallbackMessage(status);

    if (status === 401) {
      // Token invalid/expired → clear session and bounce to login.
      try {
        await signOut(auth);
      } catch {
        // ignore — already signed out
      }
      // Hard redirect: interceptor runs outside React, so we can't use the router here.
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }

    const apiError: ApiError = { status, message };
    return Promise.reject(apiError);
  },
);

export default api;
