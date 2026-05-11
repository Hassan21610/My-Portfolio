import type { ReactNode } from "react";

export function SkillBadge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-soft/10 bg-pitch/70 px-4 py-3 text-sm font-medium text-soft transition hover:border-lime/50 hover:text-lime">
      {children}
    </span>
  );
}
