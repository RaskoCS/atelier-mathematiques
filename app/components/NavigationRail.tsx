"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { label: "Accueil", href: "/", symbol: "⌂" },
  { label: "Mon parcours", href: "/parcours", symbol: "↗" },
  { label: "Ma méthode", href: "/methode", symbol: "≋" },
  { label: "Les cours", href: "/cours", symbol: "∑" },
  { label: "Témoignages", href: "/temoignages", symbol: "“" },
  { label: "Tarifs", href: "/tarifs", symbol: "€" },
];

export default function NavigationRail() {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Navigation rapide"
      className="relative z-50 flex h-screen w-[58px] flex-col items-center border-r border-border bg-background/95 py-6 backdrop-blur-sm"
    >
      <Link
        href="/"
        aria-label="Ryan Kerrache, accueil"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface font-serif text-lg transition-all duration-200 hover:border-accent hover:bg-background-secondary"
      >
        RK
      </Link>

      <nav
        aria-label="Navigation rapide"
        className="mt-12 flex w-full flex-col items-center gap-3"
      >
        {items.map((item, index) => {
          const active = pathname === item.href;

          return (
            <div key={item.href} className="group/tip relative">
              <Link
                href={item.href}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-10 w-10 items-center justify-center rounded-xl font-serif text-xl transition-all duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? "bg-background-secondary text-accent"
                    : "text-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                {active && (
                  <span className="absolute -left-[9px] h-5 w-[2px] rounded-full bg-accent" />
                )}

                {item.symbol}
              </Link>

              <span
                role="tooltip"
                className="pointer-events-none absolute left-12 top-1/2 z-[60] -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-lg border border-border bg-surface px-3 py-2 text-xs text-foreground opacity-0 shadow-sm transition-all duration-150 group-hover/tip:translate-x-0 group-hover/tip:opacity-100"
              >
                {item.label}
                <span className="ml-2 font-mono text-[10px] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
            </div>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col items-center gap-4">
        <span className="h-10 w-px bg-border" />

        <span
          aria-hidden="true"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-lg text-accent transition-transform duration-200 group-hover/navigation:translate-x-1"
        >
          →
        </span>
      </div>
    </aside>
  );
}