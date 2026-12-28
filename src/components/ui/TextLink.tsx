import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface TextLinkProps extends ComponentPropsWithoutRef<"a"> {
  href: string;
  external?: boolean;
}

const linkClasses =
  "inline-flex items-center gap-1.5 font-medium text-accent underline-offset-4 transition-colors duration-150 hover:text-accent-hover hover:underline";

export function TextLink({
  href,
  external = false,
  className,
  children,
  ...props
}: TextLinkProps) {
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    const isHttp = external || href.startsWith("http");
    return (
      <a
        href={href}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        className={cn(linkClasses, className)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(linkClasses, className)} {...props}>
      {children}
    </Link>
  );
}
