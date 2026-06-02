import { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  /** Content max width. Defaults to a comfortable reading column. */
  maxW?: string;
};

// Centered content column with responsive gutters. Width caps keep line length sane
// on wide desktop viewports (vs. the old full-width-480 mobile column).
export function ScreenContainer({ children, className = "", maxW = "max-w-3xl" }: Props) {
  return (
    <div className={cn("mx-auto flex w-full flex-1 flex-col px-5 py-6 md:px-8 md:py-8", maxW, className)}>
      {children}
    </div>
  );
}
