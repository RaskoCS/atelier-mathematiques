import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import NavigationRail from "./components/NavigationRail";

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
          {/* Navigation latérale et menu rétractable */}
          <div className="group/navigation fixed inset-y-0 left-0 z-50 hidden md:block">
            <NavigationRail />

            <div className="pointer-events-none absolute inset-y-0 left-[58px] w-[290px]">
              <div className="h-full -translate-x-3 opacity-0 transition-all duration-300 ease-out group-hover/navigation:pointer-events-auto group-hover/navigation:translate-x-0 group-hover/navigation:opacity-100">
                <Sidebar />
              </div>
            </div>
          </div>

          {/* Contenu principal */}
          <main className="min-h-screen md:pl-[58px]">{children}</main>
        </div>
      </body>
    </html>
  );
}