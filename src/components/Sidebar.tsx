// Masaüstü kenar çubuğu: etkinlikler arasında gezinme ve yeni etkinlik bağlantısı.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { formatShortDate, groupByMonth } from "@/lib/format";
import type { EventWithCount } from "@/lib/types";
import { ThemeToggle } from "./ThemeToggle";

export function Sidebar({ events }: { events: EventWithCount[] }) {
  const pathname = usePathname();
  const current = (href: string) =>
    pathname === href ? ("page" as const) : undefined;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Link href="/" className="sidebar-brand">
          Etkinlik Kayıt
        </Link>
        <ThemeToggle className="sidebar-new" />
        <Link
          href="/events/new"
          className="sidebar-new"
          aria-label="Yeni etkinlik"
          title="Yeni etkinlik"
          aria-current={current("/events/new")}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
            <path
              d="M10 3v14M3 10h14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </Link>
      </div>
      <nav aria-label="Etkinlikler">
        <Link href="/" className="sidebar-item" aria-current={current("/")}>
          <span className="sidebar-item-title">Tüm etkinlikler</span>
          <span className="sidebar-item-meta">{events.length}</span>
        </Link>
        {groupByMonth(events).map(([month, monthEvents]) => (
          <section key={month}>
            <h2 className="sidebar-heading">{month}</h2>
            {monthEvents.map((event) => (
              <Link
                key={event.id}
                href={`/events/${event.id}`}
                className="sidebar-item"
                aria-current={current(`/events/${event.id}`)}
              >
                <span className="sidebar-item-title">{event.title}</span>
                <span className="sidebar-item-meta">
                  {formatShortDate(event.date)}
                </span>
              </Link>
            ))}
          </section>
        ))}
      </nav>
    </aside>
  );
}
