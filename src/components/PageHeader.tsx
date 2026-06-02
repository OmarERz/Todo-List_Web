import { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  /** Optional right-aligned action (e.g. a primary button). */
  action?: ReactNode;
};

// Page heading row: title (+ optional subtitle) on the left, primary action on the right.
// Replaces the mobile floating FAB with a conventional web header action.
export function PageHeader({ title, subtitle, action }: Props) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-[28px] font-extrabold text-brand-text">{title}</h1>
        {subtitle ? <p className="mt-1 text-[14px] text-brand-text-secondary">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
