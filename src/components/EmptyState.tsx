"use client";

import { Inbox, Search, type LucideIcon } from "lucide-react";

import { Button } from "@/components/Button";

type IconName = "tray" | "magnifyingglass";

const ICONS: Record<IconName, LucideIcon> = {
  tray: Inbox,
  magnifyingglass: Search,
};

type Props = {
  title: string;
  message?: string;
  icon?: IconName;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, message, icon = "tray", actionLabel, onAction }: Props) {
  const Icon = ICONS[icon];
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
      <Icon size={48} className="text-brand-primary-light" strokeWidth={1.75} />
      <h2 className="mt-4 text-[18px] font-bold text-brand-text">{title}</h2>
      {message ? <p className="mt-2 text-[16px] text-brand-text-secondary">{message}</p> : null}
      {actionLabel && onAction ? (
        <div className="mt-6 w-full max-w-[240px]">
          <Button title={actionLabel} onClick={onAction} variant="secondary" />
        </div>
      ) : null}
    </div>
  );
}
