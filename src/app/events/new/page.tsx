// Yeni etkinlik oluşturma sayfası.
import { EventForm } from "@/components/EventForm";

export default function NewEventPage() {
  return (
    <div className="page-narrow">
      <h1>Yeni etkinlik</h1>
      <EventForm />
    </div>
  );
}
