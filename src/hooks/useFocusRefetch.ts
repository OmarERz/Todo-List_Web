"use client";

// Web replacement for expo-router's useFocusEffect. Runs `load` on mount and again
// whenever the tab/window regains focus (covers back-navigation + tab switches),
// matching the app's focus-driven refresh behavior.

import { useEffect } from "react";

export function useFocusRefetch(load: () => void) {
  useEffect(() => {
    load();

    const onFocus = () => load();
    const onVisible = () => {
      if (document.visibilityState === "visible") load();
    };

    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load]);
}
