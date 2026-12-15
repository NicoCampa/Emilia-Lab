import Link from "@/components/Link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "lime" | "text";
  className?: string;
  arrow?: boolean;
}) {
  const inner = (
    <>
      {children}
      {arrow ? <ArrowRight aria-hidden="true" size={19} /> : null}
    </>
  );
  const classes = `button button-${variant} ${className}`;
  return href.startsWith("mailto:") || href.startsWith("https:") ? (
    <a className={classes} href={href}>
      {inner}
    </a>
  ) : (
    <Link className={classes} href={href}>
      {inner}
    </Link>
  );
}
