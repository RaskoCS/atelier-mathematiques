"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarProps = {
  onNavigate?: () => void;
};

const navigation = [
  {
    label: "Accueil",
    href: "/",
    number: "01",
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
    number: "02",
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
    number: "03",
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
    number: "04",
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
    number: "05",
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
    number: "06",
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

export default function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-y-auto border-r border-border bg-surface px-5 py-5 shadow-xl lg:px-6">
      {/* Identité */}
      <Link
        href="/"
        onClick={onNavigate}
        className="group/brand mb-8 block shrink-0"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background font-serif text-lg transition-colors duration-200 group-hover/brand:border-accent group-hover/brand:bg-background-secondary">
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
        </span>
      </Link>

      {/* Navigation */}
      <div className="mb-3 flex shrink-0 items-center justify-between px-3">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
          Navigation
        </p>
        <span className="font-mono text-[10px] text-muted">06 pages</span>
      </div>

      <nav
        aria-label="Navigation principale"
        className="flex shrink-0 flex-col gap-1"
      >
        {navigation.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`group/item relative flex min-h-12 items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 transition-colors duration-200 ${
                active
                  ? "bg-background-secondary text-foreground"
                  : "text-muted hover:bg-background hover:text-foreground"
              }`}
            >
              <span
                className={`absolute bottom-2 left-0 top-2 w-[2px] rounded-full ${
                  active
                    ? "bg-accent"
                    : "bg-transparent group-hover/item:bg-accent/50"
                }`}
              />

              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                  active
                    ? "bg-background text-accent"
                    : "text-muted group-hover/item:text-accent"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  {item.icon}
                </svg>
              </span>

              <span className="min-w-0 flex-1 text-sm">{item.label}</span>

              <span className="font-mono text-[10px] text-muted/70">
                {item.number}
              </span>

              <span
                className={`absolute bottom-0 left-0 h-px bg-accent/30 transition-all duration-300 ${
                  active ? "w-full" : "w-0 group-hover/item:w-full"
                }`}
              />
            </Link>
          );
        })}
      </nav>

      {/* Contact */}
      <div className="mt-auto shrink-0 pt-5">
        <div className="mb-4 h-px bg-border" />

        <div className="mb-4 rounded-xl border border-border bg-background p-3.5">
          <div className="mb-2 flex items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>

            <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
              Accompagnement individuel
            </span>
          </div>

          <p className="text-sm leading-5 text-foreground">
            Un parcours adapté à vos objectifs.
          </p>
        </div>

        <Link
          href="/contact"
          onClick={onNavigate}
          aria-current={pathname === "/contact" ? "page" : undefined}
          className="group/contact flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors duration-200 hover:!bg-[#625f49] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          style={{
            backgroundColor: "#292820",
            color: "#f7f4ed",
            textDecoration: "none",
          }}
        >
          <span className="flex items-center gap-3">
            <span className="h-5 w-5">
              <ContactIcon />
            </span>
            <span>Me contacter</span>
          </span>

          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover/contact:translate-x-1 group-hover/contact:-translate-y-0.5"
          >
            ↗
          </span>
        </Link>

        <p className="mt-4 text-center text-[10px] tracking-wide text-muted">
          © 2026 Ryan Kerrache
        </p>
      </div>
    </aside>
  );
}