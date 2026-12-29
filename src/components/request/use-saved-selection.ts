import { useSyncExternalStore } from "react";
import type { OutlineSelection } from "@/lib/whatsapp";

const STORAGE_KEY = "cantus-dei:outline";
const EMPTY: OutlineSelection = {};

const listeners = new Set<() => void>();
let cache: OutlineSelection | null = null;

function read(): OutlineSelection {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    // Ids that no longer exist are ignored later, when the songs are looked up.
    return saved && typeof saved === "object" && !Array.isArray(saved) ? (saved as OutlineSelection) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function getSnapshot() {
  return (cache ??= read());
}

function notify() {
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== STORAGE_KEY) return;
  cache = null;
  notify();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
}

function save(selection: OutlineSelection) {
  cache = selection;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  } catch {
    // Storage can be blocked or full: the outline still works until the page closes.
  }
  notify();
}

export function selectSong(momentId: string, songId: string | undefined) {
  save({ ...getSnapshot(), [momentId]: songId });
}

export function clearSelection() {
  save(EMPTY);
}

/** Outline kept on the visitor's device. The server always renders it empty. */
export function useSavedSelection() {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
