"use client";

// Desktop left navigation rail. Hidden below md (the TabBar takes over on mobile).

import { House, ListChecks, LogOut, Search, User, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";
import { useAuth } from "@/hooks/useAuth";

type Item = { href: string; label: string; Icon: LucideIcon };

const ITEMS: Item[] = [
  { href: "/lists", label: "Inicio", Icon: House },
  { href: "/search", label: "Buscar", Icon: Search },
  { href: "/profile", label: "Perfil", Icon: User },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const isActive = (href: string) =>
    pathname === href || (href === "/lists" && pathname.startsWith("/lists"));

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-brand-border bg-brand-surface md:flex">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2 px-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary text-brand-surface">
          <ListChecks size={20} />
        </span>
        <span className="text-[18px] font-extrabold text-brand-text">Todo</span>
      </div>

      {/* Nav */}
      <nav aria-label="Navegación principal" className="flex flex-1 flex-col gap-1 px-3 py-2">
        {ITEMS.map(({ href, label, Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition-colors",
                active
                  ? "bg-brand-primary/10 text-brand-primary"
                  : "text-brand-text-secondary hover:bg-brand-primary/5 hover:text-brand-primary",
              )}
            >
              <Icon size={20} strokeWidth={active ? 2.4 : 2} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User + sign out */}
      <div className="border-t border-brand-border p-3">
        <div className="mb-2 flex items-center gap-3 px-3 py-1">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary text-[13px] font-bold text-brand-surface">
            {(user?.email?.[0] ?? "?").toUpperCase()}
          </span>
          <span className="truncate text-[13px] font-medium text-brand-text-secondary">{user?.email}</span>
        </div>
        <button
          type="button"
          onClick={() => signOut()}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-brand-text-secondary transition-colors hover:bg-brand-danger/10 hover:text-brand-danger"
        >
          <LogOut size={20} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
