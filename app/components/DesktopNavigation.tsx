"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import NavigationRail from "./NavigationRail";

export default function DesktopNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="fixed inset-y-0 left-0 z-50 hidden md:block"
      onMouseEnter={() => setMenuOpen(true)}
      onMouseLeave={() => setMenuOpen(false)}
    >
      <NavigationRail />

      <div
        className={`pointer-events-none absolute inset-y-0 left-[58px] w-[290px] transition-all duration-300 ease-out ${
          menuOpen
            ? "translate-x-0 opacity-100"
            : "-translate-x-3 opacity-0"
        }`}
      >
        <div
          className={`h-full ${
            menuOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <Sidebar onNavigate={() => setMenuOpen(false)} />
        </div>
      </div>
    </div>
  );
}