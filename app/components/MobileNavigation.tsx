"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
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

function ContactIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  );
}

export default function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-[60] border-b border-border bg-background">
      <div className="flex min-h-[72px] items-center justify-between px-5">
        <Link
          href="/"
          aria-label="Ryan Kerrache, accueil"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface font-serif text-lg text-foreground">
            RK
          </span>

          <span>
            <span className="block text-sm font-semibold tracking-tight">
              Ryan Kerrache
            </span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-muted">
              Cours particuliers
            </span>
          </span>
        </Link>

        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation-menu"
          onClick={() => setOpen((current) => !current)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            aria-hidden="true"
          >
            {open ? (
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Navigation principale"
          className="border-t border-border bg-background px-5 pb-6 pt-4"
        >
          <p className="mb-3 px-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
            Navigation
          </p>

          <div className="flex flex-col gap-1">
            {navigation.map((item, index) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                    active
                      ? "bg-background-secondary text-foreground"
                      : "text-muted hover:bg-surface hover:text-foreground"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      active
                        ? "bg-surface text-accent"
                        : "text-muted"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                  </span>

                  <span className="flex-1 text-sm">{item.label}</span>

                  <span className="font-mono text-[10px] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-4 border-t border-border pt-4">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors hover:!bg-[#625f49]"
              style={{
                backgroundColor: "#292820",
                color: "#f7f4ed",
              }}
            >
              <span className="flex items-center gap-3">
                <span className="h-5 w-5">
                  <ContactIcon />
                </span>
                Me contacter
              </span>

              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <p className="mt-5 text-center text-[10px] tracking-wide text-muted">
            © 2026 Ryan Kerrache
          </p>
        </nav>
      )}
    </header>
  );
}