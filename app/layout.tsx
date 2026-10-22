import type { Metadata } from "next";
import "./globals.css";

import DesktopNavigation from "./components/DesktopNavigation";
import MobileNavigation from "./components/MobileNavigation";

export const metadata: Metadata = {
  title: "Ryan Kerrache | Cours particuliers",
  description:
    "Cours particuliers de mathématiques et de physique, du collège aux classes préparatoires.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <div className="min-h-screen">
          {/* Navigation sur ordinateur */}
          <DesktopNavigation />

          {/* Navigation sur mobile */}
          <div className="md:hidden">
            <MobileNavigation />
          </div>

          {/* Contenu principal */}
          <main className="min-h-screen md:pl-[58px]">{children}</main>
        </div>
      </body>
    </html>
  );
}