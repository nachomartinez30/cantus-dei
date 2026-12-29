"use client";

import { useEffect, useRef, useState } from "react";
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  pointerWithin,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { motion, useScroll } from "motion/react";
import { useRequest } from "@/components/request/request-provider";
import { clearSelection, selectSong } from "@/components/request/use-saved-selection";
import type { Moment, Song } from "@/data/music-outline";
import { MomentRow } from "./moment-row";
import { SongCard } from "./song-card";

const announcements: Announcements = {
  onDragStart: () => "Canto levantado.",
  onDragOver: ({ over }) => (over ? "Sobre su lugar en el esquema." : "Fuera de su lugar."),
  onDragEnd: ({ over }) => (over ? "Canto agregado al esquema." : "El canto volvió a la lista."),
  onDragCancel: () => "Movimiento cancelado.",
};

const NOTICE_MS = 3500;

type MusicOutlineProps = {
  moments: Moment[];
  /** Element that scrolls the outline. */
  scrollRef: React.RefObject<HTMLElement | null>;
};

export function MusicOutline({ moments, scrollRef }: MusicOutlineProps) {
  const { selection, chosenCount } = useRequest();
  const [active, setActive] = useState<{ momentId: string; song: Song } | null>(null);
  const [notice, setNotice] = useState<{ text: string } | null>(null);

  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef, target: listRef, offset: ["start 70%", "end 70%"] });

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    // Holding first keeps the page scrollable with a finger over a song.
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } }),
  );

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), NOTICE_MS);
    return () => clearTimeout(timer);
  }, [notice]);

  function handleDragStart({ active: dragged }: DragStartEvent) {
    const moment = moments.find((m) => m.songs.some((song) => song.id === dragged.id));
    const song = moment?.songs.find((s) => s.id === dragged.id);
    if (moment && song) setActive({ momentId: moment.id, song });
  }

  function handleDragEnd({ over }: DragEndEvent) {
    if (active && over?.id === active.momentId) selectSong(active.momentId, active.song.id);
    setActive(null);
  }

  function handlePlay(song: Song) {
    setNotice({ text: `La grabación de «${song.title}» estará disponible próximamente.` });
  }

  return (
    <DndContext
      id="music-outline"
      sensors={sensors}
      collisionDetection={pointerWithin}
      accessibility={{ announcements }}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActive(null)}
    >
      <p className="mt-4 max-w-[60ch] text-base text-gold italic">
        Este esquema puede cambiar según las indicaciones del presbítero.
      </p>
      <div className="relative mt-12 pl-7 sm:pl-10">
        {/* One guitar string joins the whole Mass and fills in with the scroll. */}
        <div aria-hidden="true" className="absolute inset-y-0 left-1 w-px bg-gold/30" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: scrollYProgress }}
          className="absolute inset-y-0 left-[3px] w-[3px] origin-top bg-gold motion-reduce:hidden"
        />
        <ol ref={listRef} className="space-y-16 md:space-y-20">
          {moments.map((moment) => (
            <MomentRow
              key={moment.id}
              moment={moment}
              selectedId={selection[moment.id]}
              isDropAllowed={active?.momentId === moment.id}
              onSelect={(songId) => selectSong(moment.id, songId)}
              onPlay={handlePlay}
            />
          ))}
        </ol>
      </div>
      {chosenCount > 0 && (
        <button
          type="button"
          onClick={clearSelection}
          className="mx-auto mt-10 block min-h-12 cursor-pointer px-4 underline decoration-gold underline-offset-4 transition-colors hover:text-gold"
        >
          Borrar esquema
        </button>
      )}

      <DragOverlay>
        {active && <SongCard song={active.song} className="border-gold/60 bg-ink-soft shadow-2xl shadow-black" />}
      </DragOverlay>

      <div role="status" className="pointer-events-none fixed inset-x-5 bottom-24 z-40 flex justify-center">
        {notice && (
          <p className="rounded-2xl bg-bone px-5 py-3 text-center text-lg leading-snug text-ink shadow-xl shadow-black/40">
            {notice.text}
          </p>
        )}
      </div>
    </DndContext>
  );
}
