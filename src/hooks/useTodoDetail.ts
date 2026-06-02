"use client";

// Loads a single full todo (GET /todo/{id} → TodoFull incl. description/listId).
// Hand-written, focus-load like useListDetail. Exposes setTodo for optimistic toggle.

import { useCallback, useState } from "react";

import { useFocusRefetch } from "@/hooks/useFocusRefetch";
import { todoService } from "@/services/todoService";
import { ApiError, TodoFull } from "@/types/api";

export function useTodoDetail(id: string) {
  const [todo, setTodo] = useState<TodoFull | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await todoService.getTodo(id);
      setTodo(data);
    } catch (e) {
      setError((e as ApiError).message);
      setTodo(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useFocusRefetch(load);

  return { todo, loading, error, refetch: load, setTodo };
}
