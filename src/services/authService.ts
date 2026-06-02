// Auth-related backend calls. Login itself is client-side Firebase;
// register goes through the backend, which creates the Firebase user.

import api from "@/lib/api";
import { RegisterRequest, User } from "@/types/api";

/** POST /user (public) — backend creates the Firebase user and returns the full profile. */
export async function register(body: RegisterRequest): Promise<User> {
  const res = await api.post<User>("/user", body);
  return res.data;
}

/** GET /auth/user — current user's full profile (requires a valid token). */
export async function getProfile(): Promise<User> {
  const res = await api.get<User>("/auth/user");
  return res.data;
}

export const authService = { register, getProfile };
