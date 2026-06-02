"use client";

// Loads one list with its slim todos (GET /list/{id} → {id,name,todos:[slim]}).
// Mirrors useLists: hand-written, focus-load, loading/refreshing/error. Exposes
// setDetail so the screen can optimistically flip a todo's completed state.

import { useCallback, useState } from "react";

import { useFocusRefetch } from "@/hooks/useFocusRefetch";
import { listService } from "@/services/listService";
import { ApiError, ListDetail } from "@/types/api";

export function useListDetail(id: string) {
  const [detail, setDetail] = useState<ListDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await listService.getListDetail(id);
      setDetail(data);
    } catch (e) {
      setError((e as ApiError).message);
      setDetail(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useFocusRefetch(load);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  return { detail, loading, refreshing, error, refetch: load, onRefresh, setDetail };
}
