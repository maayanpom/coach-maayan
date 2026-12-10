"use client";

import { useSyncExternalStore } from "react";

/**
 * Reads one localStorage entry as a raw string, without a setState-in-effect round trip.
 * The server (and the first client render) sees null, so there's no hydration mismatch.
 * Write with writeStoredString so every component using the key updates.
 */
const EVENT = "maayan-storage";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function useStoredString(key: string) {
  return useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null,
  );
}

export function writeStoredString(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage blocked (private mode etc.): nothing is kept, the tool still works for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}
