"use client";

/* eslint-disable react-hooks/set-state-in-effect --
   Debounced search: the effect synchronously resets results when the query is cleared
   and toggles loading before the debounce timer. This is the intended pattern. */

// Debounced, server-side list search (GET /list?q=). Lists only — the backend
// has no task-search endpoint. Hand-written (no TanStack), query-driven (not
// focus-driven): each keystroke debounces ~300ms then calls listService.getLists(q).

import { useEffect, useState } from "react";

import { listService } from "@/services/listService";
import { ApiError, ListSummary } from "@/types/api";

const DEBOUNCE_MS = 300;

export function useListSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ListSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // True once a non-empty query has been searched — distinguishes the idle
  // prompt from a genuine "no results".
  const [searched, setSearched] = useState(false);
  // Bumped by retry to re-run the effect for the same query.
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      setError(null);
      setLoading(false);
      setSearched(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        setError(null);
        const data = await listService.getLists(q);
        if (!cancelled) setResults(data);
      } catch (e) {
        if (!cancelled) {
          setError((e as ApiError).message);
          setResults([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
          setSearched(true);
        }
      }
    }, DEBOUNCE_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, nonce]);

  const retry = () => setNonce((n) => n + 1);

  return { query, setQuery, results, loading, error, searched, retry };
}
