"use client";

// Bottom tab navigation (replaces expo-router Tabs). Shown only on the three top-level
// tab routes; detail screens use AppHeader instead. Pinned to the bottom of the app column.

import { House, Search, User, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

type Tab = { href: string; label: string; Icon: LucideIcon };

const TABS: Tab[] = [
  { href: "/lists", label: "Inicio", Icon: House },
  { href: "/search", label: "Buscar", Icon: Search },
  { href: "/profile", label: "Perfil", Icon: User },
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación principal"
      className="flex shrink-0 border-t border-brand-border bg-brand-surface md:hidden"
    >
      {TABS.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 transition",
              active ? "text-brand-primary" : "text-brand-text-secondary hover:text-brand-primary",
            )}
          >
            <Icon size={24} strokeWidth={active ? 2.4 : 2} />
            <span className="text-[11px] font-semibold">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
