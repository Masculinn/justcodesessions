"use client";

import { useEffect } from "react";

// Mount inside the resolved demo, never in the app shell or loading fallback.
export function DemoReady({ ready = true }: { ready?: boolean }) {
  useEffect(() => {
    if (!ready || window.parent === window) return;

    let cancelled = false;
    let paint = 0;
    async function announce() {
      await document.fonts.ready;
      if (cancelled) return;
      paint = requestAnimationFrame(() => {
        // Only a public lifecycle event. No URL, state or user data is sent.
        window.parent.postMessage("justcodebase:ready", "*");
      });
    }

    if (document.readyState === "complete") void announce();
    else window.addEventListener("load", announce, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", announce);
      cancelAnimationFrame(paint);
    };
  }, [ready]);

  return null;
}
