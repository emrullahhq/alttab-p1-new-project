// Katılımcı listesi: her satırda check-in butonu veya check-in saati bulunur.
import { checkInAction } from "@/app/actions";
import { formatTime } from "@/lib/format";
import type { Registration } from "@/lib/types";

export function AttendeeList({
  registrations,
}: {
  registrations: Registration[];
}) {
  if (registrations.length === 0) {
    return (
      <div className="group empty">
        <p>Henüz kayıtlı katılımcı yok.</p>
      </div>
    );
  }

  return (
    <ul className="group">
      {registrations.map((registration) => (
        <li key={registration.id} className="attendee-row">
          <span className="row-body">
            <span className="row-title">{registration.fullName}</span>
            <span className="row-subtitle">{registration.email}</span>
          </span>
          <CheckInCell registration={registration} />
        </li>
      ))}
    </ul>
  );
}

function CheckInCell({ registration }: { registration: Registration }) {
  const { id, eventId, checkedInAt } = registration;
  if (checkedInAt) {
    return (
      <span className="checked-in">
        <svg viewBox="0 0 14 12" width="14" height="12" aria-hidden="true">
          <path
            d="m1.5 6.5 3.5 3.5 7.5-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="visually-hidden">Check-in saati: </span>
        {formatTime(checkedInAt)}
      </span>
    );
  }

  return (
    <form action={checkInAction.bind(null, eventId, id)}>
      <button className="button-small">Check-in yap</button>
    </form>
  );
}
