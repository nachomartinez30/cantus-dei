"use client";

import { useEffect, useRef, useState } from "react";
import { fieldClassName, panelClassName } from "@/components/field-styles";
import { ClockIcon } from "@/components/icons";
import { formatTime } from "@/lib/schedule";

const HOURS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
const MINUTES = ["00", "15", "30", "45"];
const PERIODS = ["a.m.", "p.m."];

type Parts = { hour: string; minutes: string; period: string };

function toParts(value: string): Parts | null {
  if (!value) return null;
  const [hours, minutes] = value.split(":");
  const hour = Number(hours);
  return { hour: String(hour % 12 || 12), minutes, period: hour < 12 ? "a.m." : "p.m." };
}

function toValue({ hour, minutes, period }: Parts) {
  const hours = (Number(hour) % 12) + (period === "p.m." ? 12 : 0);
  return `${String(hours).padStart(2, "0")}:${minutes}`;
}

/** Usual half of the day for a Mass at that hour. */
function guessPeriod(hour: string) {
  return Number(hour) >= 7 && Number(hour) <= 11 ? "a.m." : "p.m.";
}

type TimePickerProps = {
  /** `HH:MM` in 24 hours, or empty. */
  value: string;
  onChange: (value: string) => void;
};

/** Time in 12 hours, chosen by tapping the hour, the minutes and the half of the day. */
export function TimePicker({ value, onChange }: TimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Once the visitor picks a.m. or p.m., changing the hour keeps it.
  const [hasPickedPeriod, setHasPickedPeriod] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const parts = toParts(value);

  useEffect(() => {
    if (!isOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  function close() {
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  function change(next: Partial<Parts>) {
    const hour = next.hour ?? parts?.hour ?? "12";
    const keptPeriod = hasPickedPeriod || !next.hour ? parts?.period : undefined;
    onChange(
      toValue({
        hour,
        minutes: next.minutes ?? parts?.minutes ?? "00",
        period: next.period ?? keptPeriod ?? guessPeriod(hour),
      }),
    );
  }

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !isOpen) return;
        // Escape would also close the guide.
        event.preventDefault();
        close();
      }}
    >
      <span id="mass-time-label" className="block text-xl">
        Hora de la misa
      </span>
      <button
        ref={buttonRef}
        id="mass-time"
        type="button"
        aria-labelledby="mass-time-label mass-time"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={`${fieldClassName} flex! cursor-pointer items-center justify-between`}
      >
        {value ? formatTime(value) : <span className="text-ink/65">Elegir hora</span>}
        <ClockIcon className="size-6 shrink-0 text-gold-deep" />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-labelledby="mass-time-label"
          className={`${panelClassName} inset-x-0 space-y-4 p-4 motion-safe:animate-rise-in`}
        >
          <Choices
            legend="Hora"
            options={HOURS}
            selected={parts?.hour}
            onSelect={(hour) => change({ hour })}
            className="grid-cols-4"
          />
          <Choices
            legend="Minutos"
            options={MINUTES}
            selected={parts?.minutes}
            onSelect={(minutes) => change({ minutes })}
            className="grid-cols-4"
          />
          <Choices
            legend="Mañana o tarde"
            options={PERIODS}
            selected={parts?.period}
            onSelect={(period) => {
              setHasPickedPeriod(true);
              change({ period });
            }}
            className="grid-cols-2"
          />
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setHasPickedPeriod(false);
                onChange("");
                close();
              }}
              className="min-h-12 cursor-pointer underline decoration-gold-dark underline-offset-4"
            >
              Quitar hora
            </button>
            <button
              type="button"
              onClick={close}
              className="min-h-12 cursor-pointer rounded-full bg-ink px-7 text-xl text-bone-light transition-colors hover:bg-gold-deep"
            >
              Listo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

type ChoicesProps = {
  legend: string;
  options: string[];
  selected: string | undefined;
  onSelect: (option: string) => void;
  className: string;
};

function Choices({ legend, options, selected, onSelect, className }: ChoicesProps) {
  return (
    <fieldset>
      <legend className="text-base text-gold-deep italic">{legend}</legend>
      <div className={`mt-1.5 grid gap-1.5 ${className}`}>
        {options.map((option) => (
          <label key={option} className="relative cursor-pointer">
            <input
              type="radio"
              name={`mass-time-${legend}`}
              value={option}
              checked={option === selected}
              onChange={() => onSelect(option)}
              className="peer absolute inset-0 cursor-pointer opacity-0"
            />
            <span className="grid min-h-11 place-items-center rounded-xl bg-gold/12 text-xl transition-colors peer-checked:bg-ink peer-checked:text-bone-light peer-hover:bg-gold/30 peer-checked:peer-hover:bg-ink peer-focus-visible:ring-4 peer-focus-visible:ring-gold/60">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
