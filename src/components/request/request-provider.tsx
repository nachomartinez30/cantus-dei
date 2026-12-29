"use client";

import { createContext, useContext, useState } from "react";
import { useGuideSteps } from "@/components/guide/use-guide-steps";
import { moments } from "@/data/music-outline";
import type { GooglePlace, MassLocation } from "@/lib/google-maps";
import type { MassSchedule } from "@/lib/schedule";
import { getChosenSongs, type OutlineSelection } from "@/lib/whatsapp";
import { useSavedSelection } from "./use-saved-selection";

type RequestContextValue = {
  guide: ReturnType<typeof useGuideSteps>;
  selection: OutlineSelection;
  chosenCount: number;
  location: MassLocation | null;
  setLocation: (location: MassLocation | null) => void;
  /** Found by Google Maps and waiting for the visitor to confirm it. */
  placeToConfirm: GooglePlace | null;
  setPlaceToConfirm: (place: GooglePlace | null) => void;
  schedule: MassSchedule;
  setSchedule: (schedule: MassSchedule) => void;
};

const RequestContext = createContext<RequestContextValue | null>(null);

/**
 * Shares what the visitor prepares in the guide.
 * The outline stays on their device; the date and the place are kept only while the page is open.
 */
export function RequestProvider({ children }: { children: React.ReactNode }) {
  const guide = useGuideSteps();
  const selection = useSavedSelection();
  const [location, setLocation] = useState<MassLocation | null>(null);
  const [placeToConfirm, setPlaceToConfirm] = useState<GooglePlace | null>(null);
  const [schedule, setSchedule] = useState<MassSchedule>({ date: "", time: "" });

  const value: RequestContextValue = {
    guide,
    selection,
    chosenCount: getChosenSongs(moments, selection).length,
    location,
    setLocation,
    placeToConfirm,
    setPlaceToConfirm,
    schedule,
    setSchedule,
  };

  return <RequestContext value={value}>{children}</RequestContext>;
}

export function useRequest() {
  const value = useContext(RequestContext);
  if (!value) throw new Error("useRequest must be used inside RequestProvider");
  return value;
}
