"use client";

import { useEffect, useRef } from "react";
import { G_MAJOR_STRINGS, canPlayNow, playNotes, unlockAudio } from "@/lib/guitar-audio";

/** From the thinnest string to the thickest one. */
const THICKNESS = [1, 1.5, 2, 3, 4, 5];
/** Center line of a string, in the units of its viewBox. */
const REST_Y = 22;
const VIBRATION_MS = 1400;
/** Strings of the arpeggio in order, counted from the thinnest one: bass, up to the first string and back. */
const ARPEGGIO = [5, 3, 2, 1, 0, 1, 2];
const ARPEGGIO_STEP_SECONDS = 0.26;

const drawString = (bend: number) => `M0 ${REST_Y}Q500 ${REST_Y + bend} 1000 ${REST_Y}`;

type DrawnString = { path: SVGPathElement | null; frame: number };

/** Moves the string once for each delay. */
function vibrate(string: DrawnString, delaysMs: number[]) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const now = performance.now();
  const plucks = delaysMs.map((delay) => now + delay);
  const end = Math.max(...plucks) + VIBRATION_MS;
  cancelAnimationFrame(string.frame);

  function draw(now: number) {
    const lastPluck = plucks.findLast((pluck) => pluck <= now);
    const time = lastPluck === undefined ? VIBRATION_MS : now - lastPluck;
    const bend = time < VIBRATION_MS ? 30 * Math.exp(-time / 320) * Math.cos(time / 16) : 0;
    string.path?.setAttribute("d", drawString(bend));
    if (now < end) string.frame = requestAnimationFrame(draw);
  }
  string.frame = requestAnimationFrame(draw);
}

/** Each string moves when its note sounds. */
function playArpeggio(strings: DrawnString[], withSound: boolean) {
  const notes = ARPEGGIO.map((index, step) => ({
    index,
    hertz: G_MAJOR_STRINGS[index].hertz,
    delaySeconds: step * ARPEGGIO_STEP_SECONDS,
  }));
  if (withSound) playNotes(notes);
  strings.forEach((string, index) => {
    const delaysMs = notes.filter((note) => note.index === index).map(({ delaySeconds }) => delaySeconds * 1000);
    if (delaysMs.length > 0) vibrate(string, delaysMs);
  });
}

/** Six strings that play G major: each one when tapped, and as an arpeggio when the page scrolls down to them. */
export function GuitarStrings() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stringsRef = useRef<DrawnString[]>(G_MAJOR_STRINGS.map(() => ({ path: null, frame: 0 })));

  function pluck(index: number) {
    unlockAudio();
    vibrate(stringsRef.current[index], [0]);
    playNotes([{ hertz: G_MAJOR_STRINGS[index].hertz, delaySeconds: 0 }]);
  }

  useEffect(() => {
    const strings = stringsRef.current;
    let lastScrollY = window.scrollY;
    let lastArpeggio = 0;
    /** Since the strings last came into view from below. */
    let hasSounded = false;

    function isInView() {
      const box = rootRef.current?.getBoundingClientRect();
      return box !== undefined && box.top < window.innerHeight * 0.8 && box.bottom > 0;
    }

    function handleScroll() {
      const isGoingDown = window.scrollY > lastScrollY;
      lastScrollY = window.scrollY;
      const box = rootRef.current?.getBoundingClientRect();
      if (box && box.top > window.innerHeight) hasSounded = false;
      if (!isGoingDown || !isInView()) return;

      const now = performance.now();
      const withSound = !hasSounded && canPlayNow();
      const isMoving = lastArpeggio > 0 && now - lastArpeggio < ARPEGGIO.length * ARPEGGIO_STEP_SECONDS * 1000;
      if (isMoving && !withSound) return;
      playArpeggio(strings, withSound);
      hasSounded ||= withSound;
      lastArpeggio = now;
    }

    /**
     * Browsers block sound until a tap; sliding a finger does not count. Whoever
     * only slid down to the strings hears the arpeggio with the first tap.
     */
    function handleTap(event: Event) {
      unlockAudio();
      const isOnString = rootRef.current?.contains(event.target as Node);
      if (hasSounded || isOnString || !isInView()) return;
      playArpeggio(strings, true);
      hasSounded = true;
      lastArpeggio = performance.now();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("click", handleTap);
    window.addEventListener("keydown", unlockAudio);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("click", handleTap);
      window.removeEventListener("keydown", unlockAudio);
      strings.forEach(({ frame }) => cancelAnimationFrame(frame));
    };
  }, []);

  return (
    <div ref={rootRef}>
      {G_MAJOR_STRINGS.map(({ note, hertz }, index) => (
        <button
          key={hertz}
          type="button"
          aria-label={`Tocar la cuerda ${index + 1}, ${note}`}
          // On press, not on release: a string sounds when it is touched.
          onPointerDown={(event) => event.pointerType === "mouse" && pluck(index)}
          onClick={(event) => {
            const pointerType = (event.nativeEvent as PointerEvent).pointerType;
            if (pointerType !== "mouse") pluck(index);
          }}
          className="block h-11 w-full cursor-pointer -outline-offset-2"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 44"
            preserveAspectRatio="none"
            className="pointer-events-none size-full overflow-visible"
          >
            <path
              ref={(element) => {
                stringsRef.current[index].path = element;
              }}
              d={drawString(0)}
              fill="none"
              strokeWidth={THICKNESS[index]}
              vectorEffect="non-scaling-stroke"
              className={index < 3 ? "stroke-bone" : "stroke-gold"}
            />
          </svg>
        </button>
      ))}
    </div>
  );
}
