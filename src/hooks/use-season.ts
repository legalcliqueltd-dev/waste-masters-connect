import { useEffect, useState, useSyncExternalStore } from "react";
import { getSeason, now, subscribeSeason } from "@/lib/season";

/** The active season: "christmas", "newyear", or null for the normal site. */
export const useSeason = () => useSyncExternalStore(subscribeSeason, getSeason, () => null);

/** The (preview-aware) time, refreshed every second while mounted. */
export function useNow() {
  const [t, setT] = useState(now);
  useEffect(() => {
    const id = window.setInterval(() => setT(now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}
