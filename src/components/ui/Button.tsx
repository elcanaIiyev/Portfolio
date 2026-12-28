import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-contrast hover:bg-accent-hover",
  secondary:
    "border border-border-strong bg-surface text-primary hover:bg-elevated",
  ghost: "text-secondary hover:bg-elevated hover:text-primary",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-body",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-150 active:scale-98 disabled:pointer-events-none disabled:opacity-50";

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type ButtonAsButton = StyleProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof StyleProps> & {
    href?: never;
    external?: never;
  };

type ButtonAsLink = StyleProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof StyleProps | "href"> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  if (typeof props.href === "string") {
    const {
      variant = "primary",
      size = "md",
      className,
      href,
      external,
      download,
      ...rest
    } = props;
    const classes = buttonClasses(variant, size, className);

    if (external || download !== undefined) {
      return (
        <a
          href={href}
          download={download}
          target={external ? "_blank" : rest.target}
          rel={external ? "noopener noreferrer" : rest.rel}
          className={classes}
          {...rest}
        />
      );
    }

    return <Link href={href} className={classes} {...rest} />;
  }

  const {
    variant = "primary",
    size = "md",
    className,
    type = "button",
    ...rest
  } = props;
  // Remove keys typed as never before spreading onto <button>
  delete (rest as { href?: unknown }).href;
  delete (rest as { external?: unknown }).external;

  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest} />
  );
}
