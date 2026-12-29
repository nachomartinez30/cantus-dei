import type { CelebrationIconId } from "@/data/celebrations";
import { ScrollDrawing } from "./scroll-drawing";

const drawings: Record<CelebrationIconId, React.ReactNode> = {
  // Host over the chalice.
  chalice: (
    <>
      <circle pathLength={1} cx="24" cy="10" r="6" />
      <path pathLength={1} d="M24 7v6M21 10h6" />
      <path pathLength={1} d="M13 20h22c0 8-4.5 13-11 13s-11-5-11-13Z" />
      <path pathLength={1} d="M24 33v7M20.5 36.5h7M15.5 43c1-2.2 4.5-3 8.5-3s7.5.8 8.5 3Z" />
    </>
  ),
  // Baptismal shell and three drops.
  shell: (
    <>
      <path pathLength={1} d="M20 30 8 20.5C8 11.5 15 5 24 5s16 6.5 16 15.5L28 30" />
      <path pathLength={1} d="M20 30h8l1.5 3.5h-11Z" />
      <path pathLength={1} d="M22 30 15 9M24 30V5M26 30l7-21" />
      <path pathLength={1} d="M16 38.5c0 1.4-.9 2.3-2 2.3s-2-.9-2-2.3c0-1.2 2-3.7 2-3.7s2 2.5 2 3.7ZM26 41.5c0 1.4-.9 2.3-2 2.3s-2-.9-2-2.3c0-1.2 2-3.7 2-3.7s2 2.5 2 3.7ZM36 38.5c0 1.4-.9 2.3-2 2.3s-2-.9-2-2.3c0-1.2 2-3.7 2-3.7s2 2.5 2 3.7Z" />
    </>
  ),
  // Linked rings: each one is cut where it passes under the other.
  rings: (
    <>
      <path pathLength={1} d="M22.16 38.22A11 11 0 1 1 25.42 35.58" />
      <path pathLength={1} d="M25.75 18.83A11 11 0 1 1 22.51 21.5" />
      <path pathLength={1} d="m31 17.5-4.5-5.5 2-3h5l2 3ZM26.5 12h9" />
    </>
  ),
  // Cross with a soft radiance.
  cross: (
    <>
      <path pathLength={1} d="M21.5 5h5v10.5H36v5h-9.5V43h-5V20.5H12v-5h9.5Z" />
      <path pathLength={1} d="m14.5 8.5 2.5 2.5M33.5 8.5 31 11M14.5 27.5 17 25M33.5 27.5 31 25" />
    </>
  ),
  // One candle for each day.
  candles: (
    <>
      <path pathLength={1} d="M20.5 18h7v23h-7ZM8 25h7v16H8ZM33 25h7v16h-7ZM5 41h38" />
      <path pathLength={1} d="M24 18v-2.5M11.5 25v-2.5M36.5 25v-2.5" />
      <path pathLength={1} d="M24 5.5c2 2.7 3 4.4 3 6.2a3 3 0 0 1-6 0c0-1.8 1-3.5 3-6.2ZM11.5 12.5c2 2.7 3 4.4 3 6.2a3 3 0 0 1-6 0c0-1.8 1-3.5 3-6.2ZM36.5 12.5c2 2.7 3 4.4 3 6.2a3 3 0 0 1-6 0c0-1.8 1-3.5 3-6.2Z" />
    </>
  ),
  // Olive branch, sign of peace.
  branch: (
    <>
      <path pathLength={1} d="M10 43C14 30 22 18 37 7" />
      <path pathLength={1} d="M37 7c-1.5 5-5 7.5-9.5 7.8C28.5 10.5 32 7.5 37 7Z" />
      <path pathLength={1} d="M22.5 20.5c-5-1-7.5-4.5-7-10 5 1.3 7.7 5 7 10ZM16 30c-5.3-.2-8.5-3.3-9-8.7 5.3.4 8.7 3.7 9 8.7Z" />
      <path pathLength={1} d="M24.5 18.5c4.8-1.8 9-.5 11.5 4.2-5 2-9.2.6-11.5-4.2ZM18 27.5c4.8-1.5 8.8.2 11 5-5 1.7-9 .1-11-5ZM13.5 35.5c4.3-.9 7.7.9 9.3 5.2-4.5 1-7.9-.8-9.3-5.2Z" />
    </>
  ),
};

/** Drawing for each celebration, always next to its name. */
export function CelebrationIcon({ id, className }: { id: CelebrationIconId; className?: string }) {
  return <ScrollDrawing className={className}>{drawings[id]}</ScrollDrawing>;
}
