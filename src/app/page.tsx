// Ana sayfa: tarihe göre sıralı etkinlik listesi.
import Link from "next/link";
import { connection } from "next/server";
import { formatDay, formatWeekday, groupByMonth } from "@/lib/format";
import { listEvents } from "@/lib/services";
import type { EventWithCount } from "@/lib/types";

export default async function HomePage() {
  await connection(); // sayfa derlemede değil, her istekte güncel veriyle üretilsin
  const events = listEvents();

  return (
    <>
      <h1>Etkinlikler</h1>
      {events.length === 0 ? (
        <div className="group empty">
          <p>Henüz etkinlik yok.</p>
          <Link href="/events/new">İlk etkinliği oluştur</Link>
        </div>
      ) : (
        groupByMonth(events).map(([month, monthEvents]) => (
          <section key={month}>
            <h2>{month}</h2>
            <ul className="group">
              {monthEvents.map((event) => (
                <li key={event.id}>
                  <EventRow event={event} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </>
  );
}

function EventRow({ event }: { event: EventWithCount }) {
  const isFull = event.registeredCount >= event.capacity;
  const fill = Math.min(100, (event.registeredCount / event.capacity) * 100);

  return (
    <Link href={`/events/${event.id}`} className="event-row">
      <span className="date-tile">
        <span className="date-tile-weekday">{formatWeekday(event.date)}</span>
        <span className="date-tile-day">{formatDay(event.date)}</span>
      </span>
      <span className="row-body">
        <span className="row-title">{event.title}</span>
        <span className="row-subtitle">{event.location}</span>
      </span>
      <span
        className={isFull ? "row-meter row-meter-full" : "row-meter"}
        aria-hidden="true"
      >
        <span style={{ width: `${fill}%` }} />
      </span>
      <span className={isFull ? "row-value row-value-full" : "row-value"}>
        {isFull ? "Dolu" : `${event.registeredCount} / ${event.capacity}`}
      </span>
      <svg
        className="chevron"
        viewBox="0 0 8 14"
        width="8"
        height="14"
        aria-hidden="true"
      >
        <path
          d="m1.5 1.5 5 5.5-5 5.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
