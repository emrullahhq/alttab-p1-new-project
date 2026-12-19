// Üst gezinme çubuğu: alt sayfalarda geri bağlantısı, sağda yeni etkinlik butonu.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="nav-bar">
      <nav className="nav-bar-inner">
        <div className="nav-side">
          {pathname !== "/" && (
            <Link href="/" className="nav-back">
              <svg
                viewBox="0 0 12 20"
                width="12"
                height="20"
                aria-hidden="true"
              >
                <path
                  d="M10 2 2 10l8 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Etkinlikler
            </Link>
          )}
        </div>
        <span className="nav-title">Etkinlik Kayıt</span>
        <div className="nav-side nav-side-end">
          <ThemeToggle className="nav-action" />
          {pathname !== "/events/new" && (
            <Link
              href="/events/new"
              className="nav-action"
              aria-label="Yeni etkinlik"
              title="Yeni etkinlik"
            >
              <svg
                viewBox="0 0 20 20"
                width="20"
                height="20"
                aria-hidden="true"
              >
                <path
                  d="M10 3v14M3 10h14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
