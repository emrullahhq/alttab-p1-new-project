// Etkinlik detayı: bilgiler, özet kartı, kayıt formu ve katılımcı listesi.
import { notFound } from "next/navigation";
import { AttendeeList } from "@/components/AttendeeList";
import { RegistrationForm } from "@/components/RegistrationForm";
import { SummaryCard } from "@/components/SummaryCard";
import { formatDate } from "@/lib/format";
import { getEventDetail } from "@/lib/services";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const detail = getEventDetail(Number(id));
  if (!detail.ok) notFound();

  const { event, registrations, summary } = detail.value;

  return (
    <>
      <h1>{event.title}</h1>
      {event.description && (
        <p className="lead event-description">{event.description}</p>
      )}
      <div className="detail-layout">
        <div className="detail-side">
          <dl className="group info-list">
            <div>
              <dt>Tarih</dt>
              <dd>{formatDate(event.date)}</dd>
            </div>
            <div>
              <dt>Yer</dt>
              <dd>{event.location}</dd>
            </div>
            <div>
              <dt>Kontenjan</dt>
              <dd>{event.capacity}</dd>
            </div>
          </dl>
          <SummaryCard summary={summary} />

          <section>
            <h2>Katılımcı kaydı</h2>
            {summary.available > 0 ? (
              <RegistrationForm eventId={event.id} />
            ) : (
              <p className="group notice">Kontenjan doldu</p>
            )}
          </section>
        </div>

        <section className="detail-main">
          <h2>Katılımcılar</h2>
          <AttendeeList registrations={registrations} />
        </section>
      </div>
    </>
  );
}
