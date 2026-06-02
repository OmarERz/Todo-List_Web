import { Spinner } from "@/components/Spinner";

// Full-screen brand splash while fonts load or auth state rehydrates.
export function Splash() {
  return (
    <div className="flex min-h-dvh flex-1 items-center justify-center bg-brand-bg">
      <Spinner size={28} />
    </div>
  );
}
