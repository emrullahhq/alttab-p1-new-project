// Katılımcı kayıt formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState } from "react";
import { registerAttendeeAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";

export function RegistrationForm({ eventId }: { eventId: number }) {
  const [state, formAction, isPending] = useActionState(
    registerAttendeeAction.bind(null, eventId),
    { errors: [], values: {} },
  );

  return (
    <form action={formAction} className="form" noValidate>
      <div className="group">
        <label className="field">
          <span>Ad soyad</span>
          <input
            name="fullName"
            autoComplete="off"
            defaultValue={state.values.fullName}
          />
        </label>
        <label className="field">
          <span>E-posta</span>
          <input
            name="email"
            type="email"
            autoComplete="off"
            defaultValue={state.values.email}
          />
        </label>
      </div>
      <FormErrors errors={state.errors} />
      <button className="button" disabled={isPending}>
        Kaydet
      </button>
    </form>
  );
}
