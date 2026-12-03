import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { cn } from "@/lib/utils";

interface PageFrameProps {
  children: ReactNode;
  showFooter?: boolean;
  className?: string;
}

/**
 * The framed page column: a sheet of paper centred in the viewport, with a
 * hairline rule at each edge once the viewport is wider than the sheet.
 */
export function PageFrame({ children, showFooter = true, className }: PageFrameProps) {
  return (
    <div className={cn("flex flex-1 justify-center bg-canvas", className)}>
      <div className="flex min-h-screen w-full max-w-6xl flex-col bg-canvas min-[1216px]:border-x min-[1216px]:border-neutral-200">
        {children}
        {showFooter && <SiteFooter />}
      </div>
    </div>
  );
}
