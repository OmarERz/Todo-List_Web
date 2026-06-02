"use client";

// Loads the current user's profile from the frozen backend (GET /auth/user → full User).
// Hand-written hook (no TanStack, per locked decision). Reloads on window focus.

import { useCallback, useState } from "react";

import { useFocusRefetch } from "@/hooks/useFocusRefetch";
import { authService } from "@/services/authService";
import { ApiError, User } from "@/types/api";

export function useProfile() {
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await authService.getProfile();
      setProfile(data);
    } catch (e) {
      setError((e as ApiError).message);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusRefetch(load);

  return { profile, loading, error, refetch: load };
}
