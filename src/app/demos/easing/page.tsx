"use client";

import { DemoReady } from "@/components/demo-ready";
import { useState } from "react";

export default function EasingDemo() {
  const [end, setEnd] = useState(false);

  return (
    <section className="mx-auto grid min-h-svh max-w-md content-center gap-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold tracking-tight">Same duration</h1>
        <button
          type="button"
          className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background motion-safe:transition-transform active:scale-95"
          onClick={() => setEnd(!end)}
        >
          {end ? "Reverse" : "Play"}
        </button>
      </div>
      {(["linear", "ease-out"] as const).map((curve) => (
        <div key={curve} className="grid gap-3">
          <div className="flex justify-between font-secondary text-xs">
            <span>{curve}</span>
            <span className="opacity-60">800 ms</span>
          </div>
          <div className="rounded-full bg-foreground/5 p-1.5 pr-8">
            <div
              className="motion-safe:transition-transform motion-safe:duration-[800ms]"
              style={{
                transform: end ? "translateX(100%)" : "translateX(0)",
                transitionTimingFunction: curve,
              }}
            >
              <div
                className={`size-6 rounded-full ${curve === "linear" ? "bg-foreground" : "bg-primary"}`}
              />
            </div>
          </div>
        </div>
      ))}
      <DemoReady />
    </section>
  );
}
