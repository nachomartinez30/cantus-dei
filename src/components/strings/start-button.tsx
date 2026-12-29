"use client";

import { unlockAudio } from "@/lib/guitar-audio";

type StartButtonProps = { targetId: string; className?: string; children: React.ReactNode };

/**
 * Button without a visible edge that covers a section. Sliding over it scrolls as usual; a
 * tap moves on to the target, and is what browsers ask for to allow the sound
 * of the strings further down.
 */
export function StartButton({ targetId, className = "", children }: StartButtonProps) {
  return (
    <button
      type="button"
      onClick={() => {
        unlockAudio();
        document.getElementById(targetId)?.scrollIntoView();
      }}
      className={`cursor-pointer touch-manipulation -outline-offset-4 [-webkit-tap-highlight-color:transparent] ${className}`}
    >
      {children}
    </button>
  );
}
