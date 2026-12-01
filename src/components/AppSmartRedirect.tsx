"use client";

import { useEffect } from "react";
import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  detectStoreFromUserAgent,
} from "@/lib/appStoreLink";

/**
 * Instant client redirect for static `out/` deploys (no Edge/middleware).
 * Desktop stays on the branded page.
 */
export function AppSmartRedirect() {
  useEffect(() => {
    const store = detectStoreFromUserAgent(navigator.userAgent);
    if (store === "ios") {
      window.location.replace(APP_STORE_URL);
    } else if (store === "android") {
      window.location.replace(PLAY_STORE_URL);
    }
  }, []);

  return null;
}
