"use client";

import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Reveal } from "@/components/motion/reveal";
import { CheckIcon, CloseIcon, PlusIcon } from "@/components/icons";
import type { Moment, Song } from "@/data/music-outline";
import { IconButton, PlayButton, SongCard } from "./song-card";

type MomentRowProps = {
  moment: Moment;
  selectedId: string | undefined;
  isDropAllowed: boolean;
  onSelect: (songId: string | undefined) => void;
  onPlay: (song: Song) => void;
};

export function MomentRow({ moment, selectedId, isDropAllowed, onSelect, onPlay }: MomentRowProps) {
  const { setNodeRef, isOver } = useDroppable({ id: moment.id, disabled: !isDropAllowed });
  const selected = moment.songs.find((song) => song.id === selectedId);

  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className={`absolute top-2 -left-7 size-[11px] -translate-x-px rounded-full border-2 border-gold transition-colors sm:-left-10 ${selected ? "bg-gold" : "bg-ink"}`}
      />
      <Reveal className="grid gap-4 md:grid-cols-2 md:gap-x-12">
        <div>
          <h3 className="font-caps text-2xl leading-tight tracking-[0.06em]">{moment.name}</h3>
          <div ref={setNodeRef} className="mt-4">
            {selected ? (
              <SongCard song={selected} className={`border-gold/50 ${isOver ? "bg-gold/25" : "bg-gold/10"}`}>
                <PlayButton song={selected} onPlay={onPlay} />
                <IconButton label={`Quitar ${selected.title}`} onClick={() => onSelect(undefined)}>
                  <CloseIcon />
                </IconButton>
              </SongCard>
            ) : (
              <p
                className={`grid min-h-15 place-items-center rounded-2xl border border-dashed border-gold/45 px-4 text-lg italic transition-colors ${
                  isOver ? "bg-gold/25" : isDropAllowed ? "bg-gold/10" : "bg-gold/[0.04]"
                }`}
              >
                Arrastre aquí un canto
              </p>
            )}
          </div>
        </div>
        <ul aria-label={`Cantos para ${moment.name}`} className="space-y-2">
          {moment.songs.map((song) => (
            <DraggableSong
              key={song.id}
              song={song}
              isSelected={song.id === selectedId}
              onSelect={() => onSelect(song.id)}
              onPlay={onPlay}
            />
          ))}
        </ul>
      </Reveal>
    </li>
  );
}

type DraggableSongProps = {
  song: Song;
  isSelected: boolean;
  onSelect: () => void;
  onPlay: (song: Song) => void;
};

/** Dragging needs a pointer; the "+" button does the same for keyboard and screen readers. */
function DraggableSong({ song, isSelected, onSelect, onPlay }: DraggableSongProps) {
  const { setNodeRef, listeners, isDragging } = useDraggable({ id: song.id });

  return (
    <li
      ref={setNodeRef}
      {...listeners}
      className={`cursor-grab touch-manipulation select-none [-webkit-touch-callout:none] ${isDragging ? "opacity-40" : ""}`}
    >
      <SongCard song={song} withGrip className="border-gold/15 bg-ink-soft shadow-md shadow-black/30 hover:border-gold/45">
        <PlayButton song={song} onPlay={onPlay} />
        <IconButton label={`Elegir ${song.title}`} pressed={isSelected} onClick={onSelect}>
          {isSelected ? <CheckIcon /> : <PlusIcon />}
        </IconButton>
      </SongCard>
    </li>
  );
}
