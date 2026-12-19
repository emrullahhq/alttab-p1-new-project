// Etkinlik oluşturma formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState } from "react";
import { createEventAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";

export function EventForm() {
  const [state, formAction, isPending] = useActionState(createEventAction, {
    errors: [],
    values: {},
  });

  return (
    <form action={formAction} className="form" noValidate>
      <div className="group">
        <label className="field">
          <span>Başlık</span>
          <input name="title" defaultValue={state.values.title} />
        </label>
        <label className="field">
          <span>Tarih</span>
          <input name="date" type="date" defaultValue={state.values.date} />
        </label>
        <label className="field">
          <span>Yer</span>
          <input name="location" defaultValue={state.values.location} />
        </label>
        <label className="field">
          <span>Kontenjan</span>
          <input
            name="capacity"
            type="number"
            inputMode="numeric"
            defaultValue={state.values.capacity}
          />
        </label>
      </div>
      <div className="group">
        <label className="field field-stacked">
          <span>Açıklama (isteğe bağlı)</span>
          <textarea
            name="description"
            rows={4}
            maxLength={500}
            defaultValue={state.values.description}
          />
        </label>
      </div>
      <FormErrors errors={state.errors} />
      <button className="button" disabled={isPending}>
        Etkinliği oluştur
      </button>
    </form>
  );
}
