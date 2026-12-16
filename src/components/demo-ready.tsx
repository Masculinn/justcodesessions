"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function DemoReady({ ready = true }: { ready?: boolean }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || !ready || window.parent === window) return;

    let cancelled = false;
    let paint = 0;

    async function announce() {
      await document.fonts.ready;

      if (cancelled) return;

      paint = requestAnimationFrame(() => {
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
  }, [pathname, ready]);

  return null;
}
