"use client";

import { useState, useSyncExternalStore } from "react";
import { fieldClassName } from "@/components/field-styles";
import { useRequest } from "@/components/request/request-provider";
import { getToday } from "@/lib/schedule";
import { TimePicker } from "./time-picker";

const subscribe = () => () => {};

export function SchedulePicker() {
  const { schedule, setSchedule } = useRequest();
  const [date, setDate] = useState(schedule.date);
  const [isEditing, setIsEditing] = useState(false);
  // The server does not know the visitor's day.
  const today = useSyncExternalStore(subscribe, getToday, () => undefined);
  const isPast = date !== "" && today !== undefined && date < today;

  function changeDate(value: string) {
    setDate(value);
    setSchedule({ ...schedule, date: today !== undefined && value >= today ? value : "" });
  }

  return (
    <div className="mt-10">
      <div className="grid gap-5 sm:grid-cols-2 md:max-w-2xl">
        <div>
          <label htmlFor="mass-date" className="block text-xl">
            Fecha de la misa
          </label>
          <input
            id="mass-date"
            type="date"
            min={today}
            max="9999-12-31"
            value={date}
            onChange={(event) => changeDate(event.target.value)}
            onFocus={() => setIsEditing(true)}
            onBlur={() => setIsEditing(false)}
            aria-describedby="mass-date-note"
            className={`${fieldClassName} appearance-none`}
          />
        </div>
        <TimePicker value={schedule.time} onChange={(time) => setSchedule({ ...schedule, time })} />
      </div>
      <p id="mass-date-note" className="mt-3 text-lg text-gold-deep italic">
        {isPast && !isEditing ? (
          <span role="alert" className="text-red-900 not-italic">
            Por favor, elija una fecha a partir de hoy.
          </span>
        ) : (
          "La fecha queda sujeta a disponibilidad."
        )}
      </p>
    </div>
  );
}
