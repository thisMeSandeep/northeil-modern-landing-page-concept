"use client";

import type { ReactNode } from "react";
import { useScrolled } from "@/shared/useScrolled";

// Only the <header> is a client component; the nav itself stays server-rendered and
// is passed through, so none of the links or icons reach the client bundle.
export function NavbarShell({ children }: { children: ReactNode }) {
  const scrolled = useScrolled(80);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-ground/70 backdrop-blur-md"
          : "bg-transparent backdrop-blur-none"
      }`}
    >
      {children}
    </header>
  );
}
