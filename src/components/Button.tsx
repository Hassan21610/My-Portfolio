import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
};

export function Button({ children, href, variant = "primary", className = "", ...props }: ButtonProps) {
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 font-display text-sm font-bold uppercase tracking-[0.18em] transition duration-300 focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch";
  const styles =
    variant === "primary"
      ? "bg-lime text-pitch shadow-neon hover:bg-soft"
      : "border border-soft/15 bg-soft/5 text-soft hover:border-lime/60 hover:text-lime";

  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  return href.startsWith("#") || isExternal ? (
    <a href={href} className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </a>
  ) : (
    <Link href={href} className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </Link>
  );
}
