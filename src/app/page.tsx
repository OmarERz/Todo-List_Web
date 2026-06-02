"use client";

// Entry redirect: bounce to /lists when signed in, /login otherwise.
// Auth is client-side (Firebase), so this resolves after onAuthStateChanged.

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Splash } from "@/components/Splash";
import { useAuth } from "@/hooks/useAuth";

export default function IndexPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    router.replace(user ? "/lists" : "/login");
  }, [user, loading, router]);

  return <Splash />;
}
