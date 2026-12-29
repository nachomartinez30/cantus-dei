"use client";

import { useEffect, useState } from "react";
import { fieldClassName, panelClassName } from "@/components/field-styles";
import type { MassPlace } from "@/lib/google-maps";
import { searchPlaces } from "@/lib/place-search";

const MIN_LETTERS = 3;
const DEBOUNCE_MS = 350;
const LIST_ID = "mass-place-options";

type PlaceSearchProps = {
  query: string;
  /** Whether the text is that of the chosen place, so there is nothing to search. */
  isChosen: boolean;
  onQueryChange: (query: string) => void;
  onChoose: (place: MassPlace) => void;
  onSearchGoogle: (term: string) => void;
};

/**
 * Search box that only accepts one of the places it suggests. The last option
 * looks the text up in Google Maps, which knows places that the search does not.
 */
export function PlaceSearch({ query, isChosen, onQueryChange, onChoose, onSearchGoogle }: PlaceSearchProps) {
  const [result, setResult] = useState<{ term: string; places: MassPlace[] | null }>({ term: "", places: [] });
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const term = query.trim();
  const canSearch = !isChosen && term.length >= MIN_LETTERS;
  const isReady = canSearch && result.term === term;
  const places = isReady ? (result.places ?? []) : [];
  // Nothing until the search ends: options that move could be tapped by mistake.
  const optionCount = isReady ? places.length + 1 : 0;
  const isListVisible = isOpen && optionCount > 0;

  useEffect(() => {
    if (!canSearch) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const found = await searchPlaces(term, controller.signal);
        if (!controller.signal.aborted) setResult({ term, places: found });
      } catch {
        if (!controller.signal.aborted) setResult({ term, places: null });
      }
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [canSearch, term]);

  function choose(index: number) {
    setIsOpen(false);
    setActiveIndex(-1);
    if (index < places.length) onChoose(places[index]);
    else onSearchGoogle(term);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      // Escape would also close the guide.
      if (isListVisible) event.preventDefault();
      setIsOpen(false);
      setActiveIndex(-1);
    } else if (optionCount > 0 && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      setIsOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      const start = activeIndex === -1 && step === -1 ? 0 : activeIndex;
      setActiveIndex((start + step + optionCount) % optionCount);
    } else if (event.key === "Enter" && isListVisible && activeIndex >= 0) {
      event.preventDefault();
      choose(activeIndex);
    }
  }

  function getMessage() {
    if (!canSearch) return "Escriba al menos tres letras y elija un lugar de la lista.";
    if (!isReady) return "Buscando…";
    if (result.places === null) {
      return "La lista de lugares no está disponible por ahora. Puede buscarlo en Google Maps.";
    }
    if (places.length === 0) {
      return "No se encontró en la lista. Puede buscarlo en Google Maps.";
    }
    return "Elija un lugar de la lista.";
  }

  return (
    <div>
      <label htmlFor="mass-place" className="block text-xl">
        Nombre o dirección del lugar
      </label>
      <div className="relative">
        <input
          id="mass-place"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={isListVisible}
          aria-controls={LIST_ID}
          aria-activedescendant={isListVisible && activeIndex >= 0 ? `${LIST_ID}-${activeIndex}` : undefined}
          aria-describedby="mass-place-note"
          autoComplete="off"
          spellCheck={false}
          placeholder="Por ejemplo, Templo Expiatorio"
          value={query}
          onChange={(event) => {
            setIsOpen(true);
            setActiveIndex(-1);
            onQueryChange(event.target.value);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          onKeyDown={handleKeyDown}
          className={fieldClassName}
        />
        <ul
          id={LIST_ID}
          role="listbox"
          aria-label="Lugares encontrados"
          hidden={!isListVisible}
          className={`${panelClassName} inset-x-0 max-h-96 overflow-y-auto p-1.5`}
        >
          {isListVisible && (
            <>
              {places.map((place, index) => (
                <Option
                  key={`${place.name}|${place.address}`}
                  index={index}
                  isActive={index === activeIndex}
                  title={place.name}
                  detail={place.address}
                  onChoose={choose}
                />
              ))}
              <Option
                index={places.length}
                isActive={places.length === activeIndex}
                title="¿No aparece en la lista?"
                detail={`Buscar «${term}» en Google Maps`}
                onChoose={choose}
              />
            </>
          )}
        </ul>
      </div>
      <p id="mass-place-note" role="status" className="mt-2 text-lg leading-snug text-gold-deep italic">
        {isChosen ? "Lugar elegido." : getMessage()}
      </p>
    </div>
  );
}

type OptionProps = {
  index: number;
  isActive: boolean;
  title: string;
  detail: string;
  onChoose: (index: number) => void;
};

function Option({ index, isActive, title, detail, onChoose }: OptionProps) {
  return (
    <li
      id={`${LIST_ID}-${index}`}
      role="option"
      aria-selected={isActive}
      // Keeps the focus in the box, whose blur would close the list before the click.
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => onChoose(index)}
      className="cursor-pointer rounded-xl px-3.5 py-2.5 leading-snug transition-colors hover:bg-gold/20 aria-selected:bg-gold/30"
    >
      <span className="block text-xl">{title}</span>
      <span className="block text-base text-gold-deep">{detail}</span>
    </li>
  );
}
