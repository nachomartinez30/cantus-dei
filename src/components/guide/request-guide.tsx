"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { motion } from "motion/react";
import { CloseIcon, WhatsAppIcon } from "@/components/icons";
import { LocationPicker } from "@/components/location/location-picker";
import { MusicOutline } from "@/components/music-outline/music-outline";
import { useRequest } from "@/components/request/request-provider";
import { SchedulePicker } from "@/components/schedule/schedule-picker";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { moments } from "@/data/music-outline";
import { requestSteps } from "@/data/request-steps";
import { RequestReview } from "./request-review";

const mainActionClassName =
  "inline-flex min-h-13 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gold px-7 text-xl text-ink transition-colors hover:bg-bone-light";

/** Full-screen guide that collects a request one step at a time. Closed until the visitor asks for it. */
export function RequestGuide() {
  const { guide } = useRequest();
  return guide.position ? <OpenGuide {...guide.position} /> : null;
}

function OpenGuide({ step, direction }: { step: number; direction: 1 | -1 }) {
  const { guide, chosenCount, placeToConfirm } = useRequest();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const confirmPlaceRef = useRef<HTMLButtonElement>(null);
  const { id, title, help } = requestSteps[step];
  const isLast = step === requestSteps.length - 1;
  const isDark = id === "esquema";

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    // Closing before it leaves the page gives the focus back to the button that opened it.
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  function next() {
    // The map shows a place that would be lost: ask for the answer first.
    if (id === "ubicacion" && placeToConfirm) confirmPlaceRef.current?.focus();
    else guide.goTo(step + 1);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Guía para solicitar música"
      onClose={(event) => {
        if (!event.currentTarget.open) guide.close();
      }}
      className="m-0 flex h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-ink text-bone"
    >
      <header className="shrink-0 border-b border-gold/25">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-2 sm:px-8">
          <p className="shrink-0 text-lg text-gold italic">
            Paso {step + 1} de {requestSteps.length}
          </p>
          <div aria-hidden="true" className="flex flex-1 gap-1.5">
            {requestSteps.map((item, index) => (
              <span key={item.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-gold/25">
                <span
                  className={`block h-full origin-left bg-gold transition-transform duration-500 motion-reduce:transition-none ${index <= step ? "" : "scale-x-0"}`}
                />
              </span>
            ))}
          </div>
          <button
            type="button"
            aria-label="Cerrar la guía"
            onClick={() => dialogRef.current?.close()}
            className="-mr-2.5 grid size-12 shrink-0 cursor-pointer place-items-center rounded-full text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            <CloseIcon />
          </button>
        </div>
      </header>

      <div
        ref={scrollRef}
        className={`relative flex-1 overflow-x-hidden overflow-y-auto overscroll-contain transition-colors duration-500 ${isDark ? "bg-ink" : "bg-bone text-ink"}`}
      >
        <motion.section
          key={id}
          id={id}
          aria-labelledby="guide-step-title"
          initial={{ opacity: 0, x: direction * 64 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16"
        >
          <h2
            ref={headingRef}
            id="guide-step-title"
            tabIndex={-1}
            className="font-display text-[clamp(2.25rem,7vw,4rem)] leading-none outline-none"
          >
            {title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-xl sm:text-2xl">{help}</p>
          {id === "esquema" && <MusicOutline moments={moments} scrollRef={scrollRef} />}
          {id === "fecha" && <SchedulePicker />}
          {id === "ubicacion" && <LocationPicker confirmRef={confirmPlaceRef} />}
          {id === "resumen" && <RequestReview />}
        </motion.section>
      </div>

      <footer className="shrink-0 border-t border-gold/25">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => window.history.back()}
              className="min-h-13 cursor-pointer pr-3 text-xl underline decoration-gold underline-offset-4 transition-colors hover:text-gold"
            >
              Atrás
            </button>
          ) : (
            <p role="status" className="text-lg text-gold italic">
              {chosenCount} de {moments.length} cantos
            </p>
          )}
          {isLast ? (
            <WhatsAppLink withRequest className={mainActionClassName}>
              <WhatsAppIcon className="size-6 shrink-0" />
              <span>
                Enviar<span className="max-sm:sr-only"> por WhatsApp</span>
              </span>
            </WhatsAppLink>
          ) : (
            <button type="button" onClick={next} className={mainActionClassName}>
              Siguiente
            </button>
          )}
        </div>
      </footer>
    </dialog>
  );
}
