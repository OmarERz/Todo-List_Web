"use client";

// Authenticated route group. Guards every child (redirect to /login when signed out)
// and shows the bottom TabBar only on the three top-level tab routes — detail screens
// (/lists/[id], /todos/[id]) render their own AppHeader instead.

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Sidebar } from "@/components/Sidebar";
import { Splash } from "@/components/Splash";
import { TabBar } from "@/components/TabBar";
import { useAuth } from "@/hooks/useAuth";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  if (loading || !user) return <Splash />;

  return (
    <div className="flex min-h-dvh bg-brand-bg">
      {/* Desktop nav rail */}
      <Sidebar />

      {/* Content column */}
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
        <main className="relative flex flex-1 flex-col overflow-y-auto">{children}</main>
        {/* Mobile bottom nav (TabBar hides itself at md+) */}
        <TabBar />
      </div>
    </div>
  );
}
