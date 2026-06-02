"use client";

import { useState } from "react";

import { Button } from "@/components/Button";
import { ErrorView } from "@/components/ErrorView";
import { PageHeader } from "@/components/PageHeader";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Spinner } from "@/components/Spinner";
import { ConfirmSheet } from "@/components/sheets/ConfirmSheet";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";

// First letters of the first two words, uppercased.
function initials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export default function ProfilePage() {
  const { profile, loading, error, refetch } = useProfile();
  const { signOut } = useAuth();
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      // onAuthStateChanged flips `user`; (app) layout redirects to /login.
      await signOut();
    } finally {
      setSigningOut(false);
      setConfirmVisible(false);
    }
  };

  return (
    <ScreenContainer maxW="max-w-2xl">
      <PageHeader title="Perfil" subtitle="Detalles de tu cuenta." />

      <div className="flex flex-col">
        {loading ? (
          <div className="flex flex-1 items-center justify-center py-16">
            <Spinner size={28} />
          </div>
        ) : error ? (
          <ErrorView message={error} onRetry={refetch} />
        ) : profile ? (
          <>
            {/* Profile card */}
            <div className="flex items-center rounded-3xl bg-brand-surface p-5 shadow-[var(--shadow-card)]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary">
                <span className="text-[22px] font-bold text-brand-surface">
                  {initials(profile.fullName)}
                </span>
              </div>
              <div className="ml-4 min-w-0 flex-1">
                <p className="truncate text-[18px] font-bold text-brand-text">{profile.fullName}</p>
                <p className="mt-0.5 truncate text-[14px] text-brand-text-secondary">{profile.email}</p>
                <span className="mt-2 inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-[12px] font-semibold text-brand-primary">
                  {profile.role}
                </span>
              </div>
            </div>

            {/* About blurb */}
            <div className="mt-4 rounded-3xl bg-brand-surface p-5 shadow-[var(--shadow-card)]">
              <h2 className="text-[16px] font-bold text-brand-text">Acerca de esta app</h2>
              <p className="mt-2 text-[14px] leading-[21px] text-brand-text-secondary">
                Una app de tareas sencilla: organiza tus pendientes en listas, define fechas
                límite y márcalos como completados. Versión web construida con Next.js y React.
              </p>
            </div>

            {/* Logout */}
            <div className="mt-6">
              <Button
                title="Cerrar sesión"
                variant="danger"
                onClick={() => setConfirmVisible(true)}
                loading={signingOut}
                fullWidth={false}
              />
            </div>
          </>
        ) : null}
      </div>

      <ConfirmSheet
        visible={confirmVisible}
        title="¿Cerrar sesión?"
        message="Necesitarás iniciar sesión de nuevo para acceder a tus listas."
        confirmLabel="Cerrar sesión"
        loading={signingOut}
        onConfirm={handleSignOut}
        onCancel={() => setConfirmVisible(false)}
      />
    </ScreenContainer>
  );
}
