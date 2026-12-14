import { useSyncExternalStore } from "react";
import { getTheme, subscribeTheme } from "./theme";

export function useTheme() {
  return useSyncExternalStore(subscribeTheme, getTheme, getTheme);
}
