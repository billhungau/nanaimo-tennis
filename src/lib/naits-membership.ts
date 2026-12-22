import { useSyncExternalStore } from "react";

export const COURTRESERVE_URL = "https://courtreserve.com/players/courts/nanaimo-area-indoor-tennis-society-naits";

// The Early Bird signup window ends at midnight in Nanaimo, after December 27.
export const EARLY_BIRD_END = Date.parse("2026-12-28T00:00:00-08:00");
const getSnapshot = () => Date.now() < EARLY_BIRD_END;
function subscribe(onChange: () => void) {
  const remaining = EARLY_BIRD_END - Date.now();
  const timer = remaining > 0 ? window.setTimeout(onChange, remaining) : undefined;
  window.addEventListener("focus", onChange);
  return () => {
    if (timer !== undefined) window.clearTimeout(timer);
    window.removeEventListener("focus", onChange);
  };
}
export function useEarlyBirdOpen() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
export const regularRates = [
  { name: "Individual", monthly: "$66", deposit: "$198" },
  { name: "Couple", monthly: "$100", deposit: "$300" },
  { name: "Family", monthly: "$118", deposit: "$354" },
  { name: "Junior", monthly: "$30", deposit: "$90" },
];
