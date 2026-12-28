"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/portfolio";

export interface ActiveNavLinksProps {
  items: NavItem[];
}

function getSectionId(href: string): string | null {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return null;
  return href.slice(hashIndex + 1) || null;
}

export function ActiveNavLinks({ items }: ActiveNavLinksProps) {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = items
      .map((item) => getSectionId(item.href))
      .filter((id): id is string => Boolean(id));

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }

        let bestId: string | null = null;
        let bestRatio = 0;

        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, [items, pathname]);

  const currentActiveId = pathname === "/" ? activeId : null;

  return (
    <ul className="flex items-center gap-1">
      {items.map((item) => {
        const sectionId = getSectionId(item.href);
        const isActive =
          (sectionId !== null && currentActiveId === sectionId) ||
          (pathname.startsWith("/projects") && sectionId === "projects");

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "relative rounded-md px-3 py-2 text-sm transition-colors duration-150",
                isActive
                  ? "bg-elevated text-primary"
                  : "text-secondary hover:bg-elevated hover:text-primary",
              )}
            >
              {item.label}
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-accent"
                />
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
