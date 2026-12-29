import { GripIcon, PlayIcon } from "@/components/icons";
import type { Song } from "@/data/music-outline";

type SongCardProps = {
  song: Song;
  className?: string;
  withGrip?: boolean;
  children?: React.ReactNode;
};

export function SongCard({ song, className = "", withGrip = false, children }: SongCardProps) {
  return (
    <div className={`flex min-h-15 items-center gap-1 rounded-2xl border pr-1.5 pl-3 transition-colors ${className}`}>
      {withGrip && <GripIcon className="-ml-1 size-5 shrink-0 text-gold" />}
      <span className="min-w-0 flex-1 px-1 py-2 text-xl leading-tight">{song.title}</span>
      {children}
    </div>
  );
}

type IconButtonProps = {
  label: string;
  onClick: () => void;
  pressed?: boolean;
  children: React.ReactNode;
};

export function IconButton({ label, onClick, pressed, children }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-gold transition-colors hover:bg-gold hover:text-ink"
    >
      {children}
    </button>
  );
}

export function PlayButton({ song, onPlay }: { song: Song; onPlay: (song: Song) => void }) {
  return (
    <IconButton label={`Reproducir ${song.title}`} onClick={() => onPlay(song)}>
      <PlayIcon />
    </IconButton>
  );
}
