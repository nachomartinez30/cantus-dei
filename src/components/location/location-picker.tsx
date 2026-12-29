"use client";

import { useState } from "react";
import { PinIcon } from "@/components/icons";
import { useRequest } from "@/components/request/request-provider";
import { getMapEmbedUrl, getMapsUrl, type MassPlace } from "@/lib/google-maps";
import { PlaceSearch } from "./place-search";

const GEOLOCATION_TIMEOUT_MS = 10_000;

function describeGeolocationError(error: GeolocationPositionError) {
  return error.code === error.PERMISSION_DENIED
    ? "El sitio no tiene permiso para consultar su ubicación. Puede activarlo en su navegador o buscar el lugar por su nombre."
    : "No fue posible obtener su ubicación. Inténtelo de nuevo o busque el lugar por su nombre.";
}

/** `confirmRef` gives access to the answer that is pending when a place needs confirmation. */
export function LocationPicker({ confirmRef }: { confirmRef: React.Ref<HTMLButtonElement> }) {
  const { location, setLocation, placeToConfirm, setPlaceToConfirm } = useRequest();
  const [query, setQuery] = useState(() => {
    const known = location ?? placeToConfirm;
    return known && "name" in known ? known.name : "";
  });
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function changeQuery(value: string) {
    setQuery(value);
    setError(null);
    // Edited text no longer names the chosen place.
    setLocation(null);
    setPlaceToConfirm(null);
  }

  function choose(place: MassPlace) {
    setQuery(place.name);
    setLocation(place);
  }

  function confirmPlace() {
    setLocation(placeToConfirm);
    setPlaceToConfirm(null);
  }

  function locate() {
    setError(null);
    if (!navigator.geolocation) {
      setError("Su navegador no permite compartir la ubicación. Por favor, busque el lugar por su nombre.");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setIsLocating(false);
        setQuery("");
        setPlaceToConfirm(null);
        setLocation({ kind: "coordinates", latitude: coords.latitude, longitude: coords.longitude });
      },
      (reason) => {
        setIsLocating(false);
        setError(describeGeolocationError(reason));
      },
      { enableHighAccuracy: true, timeout: GEOLOCATION_TIMEOUT_MS },
    );
  }

  function remove() {
    changeQuery("");
  }

  const shown = location ?? placeToConfirm;

  return (
    <div className="mt-10 grid gap-8 md:grid-cols-[2fr_3fr] md:gap-12">
      <div>
        <PlaceSearch
          query={query}
          isChosen={location !== null && location.kind !== "coordinates"}
          onQueryChange={changeQuery}
          onChoose={choose}
          onSearchGoogle={(name) => setPlaceToConfirm({ kind: "google", name })}
        />
        <button
          type="button"
          onClick={locate}
          disabled={isLocating}
          className="mt-5 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-ink/35 px-6 text-xl transition-colors hover:bg-ink hover:text-bone-light disabled:cursor-wait"
        >
          <PinIcon className="size-6 shrink-0" />
          {isLocating ? "Buscando su ubicación…" : "Usar mi ubicación actual"}
        </button>
        <p className="mt-4 text-base text-ink/75">
          Búsqueda con datos de{" "}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            © OpenStreetMap
          </a>
        </p>
        {error && (
          <p role="alert" className="mt-4 text-lg leading-snug text-red-900">
            {error}
          </p>
        )}
      </div>

      <div>
        <div className="grid aspect-square w-full place-items-center overflow-hidden rounded-3xl bg-white/40 shadow-lg ring-1 shadow-gold-deep/15 ring-gold-dark/25 sm:aspect-[4/3]">
          {shown ? (
            <iframe
              title="Mapa del lugar de la misa"
              src={getMapEmbedUrl(shown)}
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="size-full"
            />
          ) : (
            <p className="max-w-[24ch] px-6 text-center text-lg text-gold-deep italic">
              Aquí aparecerá el mapa, para que confirme que es el lugar correcto.
            </p>
          )}
        </div>
        {/* The row keeps its height when empty so that nothing below moves under a tap. */}
        <div className="mt-3 flex min-h-12 flex-wrap items-center justify-between gap-x-6 gap-y-3">
          {placeToConfirm && (
            <>
              <p id="confirm-place" role="status" className="w-full text-xl leading-snug">
                ¿El mapa muestra el lugar correcto?
              </p>
              <button
                ref={confirmRef}
                type="button"
                aria-describedby="confirm-place"
                onClick={confirmPlace}
                className="min-h-12 cursor-pointer rounded-full bg-ink px-6 text-xl text-bone-light transition-colors hover:bg-gold-deep"
              >
                Sí, es este lugar
              </button>
              <button
                type="button"
                onClick={remove}
                className="min-h-12 cursor-pointer underline decoration-gold-dark underline-offset-4"
              >
                No, buscar otro
              </button>
            </>
          )}
          {location && (
            <>
              <a
                href={getMapsUrl(location)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center underline decoration-gold-dark underline-offset-4"
              >
                Abrir en Google Maps
              </a>
              <button
                type="button"
                onClick={remove}
                className="min-h-12 cursor-pointer underline decoration-gold-dark underline-offset-4"
              >
                Quitar ubicación
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
