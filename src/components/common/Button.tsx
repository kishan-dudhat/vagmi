import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "light" | "outlineLight";
type Size = "md" | "sm";

interface SharedProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

function buildClassName(variant: Variant, size: Size, className?: string) {
  return [styles.button, styles[variant], size === "sm" ? styles.small : "", className].filter(Boolean).join(" ");
}

type ButtonLinkProps = SharedProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, keyof SharedProps | "href">;

/** A link that looks like a button. External links open in a new tab, safely. */
export function ButtonLink({ href, variant = "primary", size = "md", icon, className, children, ...rest }: ButtonLinkProps) {
  const classes = buildClassName(variant, size, className);
  const isExternal = /^https?:\/\//.test(href);

  if (isExternal) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {icon}
        <span>{children}</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {icon}
      <span>{children}</span>
    </Link>
  );
}

type ButtonProps = SharedProps & Omit<ComponentPropsWithoutRef<"button">, keyof SharedProps>;

export function Button({ variant = "primary", size = "md", icon, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={buildClassName(variant, size, className)} {...rest}>
      {icon}
      <span>{children}</span>
    </button>
  );
}
