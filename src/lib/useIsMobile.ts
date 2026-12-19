"use client";

import { useState, useEffect } from "react";

const MOBILE_QUERY = "(max-width: 899px)";

/**
 * Returns true when viewport width is strictly below 900px.
 * Defaults to false on SSR so desktop markup is unaffected.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return isMobile;
}

/**
 * Checks whether connection allows streaming hero video on mobile
 * (disables on Save-Data or slow 2g/3g).
 */
export function shouldStreamMobileVideo(): boolean {
  if (typeof navigator === "undefined") return true;
  const conn = (
    navigator as unknown as {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (!conn) return true;
  if (conn.saveData) return false;
  if (conn.effectiveType === "slow-2g" || conn.effectiveType === "2g") {
    return false;
  }
  return true;
}
