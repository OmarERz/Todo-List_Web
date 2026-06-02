"use client";

// Loads the user's lists from the frozen backend (GET /list → [{id,name}]).
// Hand-written hook (no TanStack, per locked decision). Reloads on window focus
// so the Home list reflects CRUD + returns from list-detail.

import { useCallback, useState } from "react";

import { useFocusRefetch } from "@/hooks/useFocusRefetch";
import { listService } from "@/services/listService";
import { ApiError, ListSummary } from "@/types/api";

export function useLists() {
  const [lists, setLists] = useState<ListSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await listService.getLists();
      setLists(data);
    } catch (e) {
      setError((e as ApiError).message);
      setLists([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusRefetch(load);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  return { lists, loading, refreshing, error, refetch: load, onRefresh };
}
