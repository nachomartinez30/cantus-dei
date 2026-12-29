"use client";

import { useRequest } from "@/components/request/request-provider";
import { moments } from "@/data/music-outline";
import { requestSteps, type RequestStepId } from "@/data/request-steps";
import { formatDate, formatTime } from "@/lib/schedule";
import { getChosenSongs } from "@/lib/whatsapp";

/** What the message will carry, each part with a way back to its step. */
export function RequestReview() {
  const { selection, schedule, location } = useRequest();
  const songs = getChosenSongs(moments, selection);
  const when = [schedule.date && formatDate(schedule.date), schedule.time && formatTime(schedule.time)]
    .filter(Boolean)
    .join(", ");

  return (
    <dl className="mt-10 max-w-3xl divide-y divide-gold-dark/25 rounded-3xl bg-white/50 px-5 shadow-lg ring-1 shadow-gold-deep/10 ring-gold-dark/20 sm:px-8">
      <ReviewItem name="Cantos" stepId="esquema">
        {songs.length > 0 && (
          <ul className="space-y-1">
            {songs.map(({ moment, song }) => (
              <li key={moment}>
                <span className="text-gold-deep italic">{moment}:</span> {song}
              </li>
            ))}
          </ul>
        )}
      </ReviewItem>
      <ReviewItem name="Fecha y hora" stepId="fecha">
        {when}
      </ReviewItem>
      <ReviewItem name="Lugar" stepId="ubicacion">
        {location && (
          <>
            {"name" in location ? location.name : "Su ubicación actual"}
            {location.kind === "place" && <span className="block text-lg text-gold-deep">{location.address}</span>}
          </>
        )}
      </ReviewItem>
    </dl>
  );
}

function ReviewItem({ name, stepId, children }: { name: string; stepId: RequestStepId; children: React.ReactNode }) {
  const { guide } = useRequest();

  return (
    <div className="grid grid-cols-[1fr_auto] items-start gap-x-4 py-5">
      <dt className="pt-2 font-caps text-xl tracking-[0.06em]">{name}</dt>
      <dd className="row-start-2 text-xl leading-snug">
        {children || <span className="text-gold-deep italic">Por definir</span>}
      </dd>
      <dd className="col-start-2 row-start-1">
        <button
          type="button"
          aria-label={`${children ? "Cambiar" : "Agregar"} ${name.toLowerCase()}`}
          onClick={() => guide.goTo(requestSteps.findIndex(({ id }) => id === stepId))}
          className="min-h-11 cursor-pointer text-lg underline decoration-gold-dark underline-offset-4 transition-colors hover:text-gold-deep"
        >
          {children ? "Cambiar" : "Agregar"}
        </button>
      </dd>
    </div>
  );
}
