"use client";

// Auth route group. Signed-in users are bounced to /lists; everyone else sees the
// login/register forms in a centered, scrollable column.

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Splash } from "@/components/Splash";
import { useAuth } from "@/hooks/useAuth";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.replace("/lists");
  }, [user, loading, router]);

  if (loading || user) return <Splash />;

  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center bg-brand-bg px-5 py-10">
      {children}
    </main>
  );
}
