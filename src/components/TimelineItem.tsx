import type { ReactNode } from "react";

type TimelineItemProps = {
  icon: ReactNode;
  title: string;
  meta: string;
  children: ReactNode;
};

export function TimelineItem({ icon, title, meta, children }: TimelineItemProps) {
  return (
    <div className="glass-panel grid gap-4 rounded-lg p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-lime text-pitch shadow-neon">
        {icon}
      </div>
      <div>
        <h3 className="font-display text-2xl font-bold uppercase text-soft">{title}</h3>
        <p className="mt-2 leading-7 text-muted">{children}</p>
      </div>
      <p className="font-display text-xs font-bold uppercase tracking-[0.24em] text-lime">{meta}</p>
    </div>
  );
}
