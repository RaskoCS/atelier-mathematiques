"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  {
    label: "Accueil",
    href: "/",
    icon: (
      <path
        d="M3.5 10.5 12 3.8l8.5 6.7M5.5 9.5v10h13v-10M9.5 19.5v-6h5v6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Mon parcours",
    href: "/parcours",
    icon: (
      <>
        <path
          d="M4 19.5h16M6 16V9m6 7V4m6 12v-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="6" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  },
  {
    label: "Ma méthode",
    href: "/methode",
    icon: (
      <path
        d="M5 4.5h14v15H5zM8 8h8M8 12h8M8 16h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Les cours",
    href: "/cours",
    icon: (
      <>
        <path
          d="M4 5.5c3.2-1.5 5.8-.8 8 1.2 2.2-2 4.8-2.7 8-1.2v13c-3.2-1.5-5.8-.8-8 1.2-2.2-2-4.8-2.7-8-1.2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M12 6.7v13" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  },
  {
    label: "Témoignages",
    href: "/temoignages",
    icon: (
      <>
        <path
          d="M5 5.5h14v10H12l-5 4v-4H5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9 9.5h6m-6 3h4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    label: "Tarifs",
    href: "/tarifs",
    icon: (
      <>
        <circle
          cx="12"
          cy="12"
          r="8.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M14.8 8.5c-.6-.7-1.5-1-2.8-1-1.6 0-2.7.8-2.7 2s1.1 1.8 2.7 2.2 2.7 1 2.7 2.2-1.1 2-2.7 2c-1.3 0-2.3-.4-2.9-1.2M12 6v12"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </>
    ),
  },
];

export default function NavigationRail() {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Navigation rapide"
      className="relative flex h-dvh min-h-[480px] w-[58px] flex-col items-center border-r border-border bg-background/95 py-5 backdrop-blur-sm"
    >
      <Link
        href="/"
        aria-label="Ryan Kerrache, accueil"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface font-serif text-lg transition-colors duration-200 hover:border-accent hover:bg-background-secondary"
      >
        RK
      </Link>

      <nav
        aria-label="Navigation rapide"
        className="mt-9 flex w-full flex-col items-center gap-3"
      >
        {items.map((item, index) => {
          const active = pathname === item.href;

          return (
            <div key={item.href} className="group/tip relative">
              <Link
                href={item.href}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? "bg-background-secondary text-accent"
                    : "text-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                {active && (
                  <span className="absolute -left-[9px] h-5 w-[2px] rounded-full bg-accent" />
                )}

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  {item.icon}
                </svg>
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

      {/* Accès rapide au contact */}
      <div className="mt-auto flex flex-col items-center gap-3 pb-1">
        <span className="h-8 w-px bg-border" />

        <div className="group/contact relative">
          <Link
            href="/contact"
            aria-label="Me contacter"
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              pathname === "/contact"
                ? "border-accent bg-background-secondary text-accent"
                : "border-border bg-surface text-muted hover:border-accent hover:text-accent"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <rect
                x="3.5"
                y="5.5"
                width="17"
                height="13"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="m4.5 7 7.5 6 7.5-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-0 left-12 z-[60] translate-x-1 whitespace-nowrap rounded-lg border border-border bg-surface px-3 py-2 text-xs text-foreground opacity-0 shadow-sm transition-all duration-150 group-hover/contact:translate-x-0 group-hover/contact:opacity-100"
          >
            Me contacter
          </span>
        </div>
      </div>
    </aside>
  );
}