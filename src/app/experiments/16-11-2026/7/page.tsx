"use client";

import initialImages from "@/constants/16-11-2026/data";
import { getGridSpan } from "@/utils/16-11-2026/getGridSpan";
import { cn } from "cn";
import { MotionContainer, useController } from "motion-provider";
import { useEffect, useEffectEvent, useRef, useState } from "react";

export default function Gallery() {
  const { images, status, fetchNext, imageSettled } = useMediaFetch();

  return (
    <section id="gallery" className="px-3 py-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <ul className="grid auto-rows-[clamp(6.5rem,11vw,9rem)] grid-flow-dense grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-6">
          {images.map((item, index) => (
            <MediaItem
              key={item.src}
              {...item}
              index={index}
              imageSettled={imageSettled}
            />
          ))}
        </ul>
        {status === "idle" && <FetchThreshold onIntersect={fetchNext} />}
        {status === "loading" && (
          <p role="status" className="text-center">
            Loading photos…
          </p>
        )}
        {status === "error" && (
          <button type="button" onClick={fetchNext} className="py-4 underline">
            Couldn’t load photos. Try again
          </button>
        )}
      </div>
    </section>
  );
}

function FetchThreshold({ onIntersect }: { onIntersect: () => void }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const notify = useEffectEvent(onIntersect);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) notify();
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} aria-hidden="true" className="h-px w-full" />;
}

const batchSize = 20;

function useMediaFetch() {
  const [images, setImages] = useState<{ src: string; alt: string }[]>([
    ...initialImages,
  ]);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "done">(
    "idle",
  );
  const page = useRef(1);
  const request = useRef<AbortController | null>(null);
  const pending = useRef(0);

  useEffect(() => () => request.current?.abort(), []);

  async function fetchNext() {
    if (request.current || pending.current || status === "done") return;

    const controller = new AbortController();
    request.current = controller;
    setStatus("loading");

    try {
      const response = await fetch(
        `https://picsum.photos/v2/list?page=${page.current}&limit=${batchSize}`,
        { signal: controller.signal },
      );
      if (!response.ok) throw new Error(`Picsum returned ${response.status}`);

      const photos: { id: string; author: string }[] = await response.json();
      if (controller.signal.aborted) return;

      const batch = photos.slice(0, batchSize).map(({ id, author }) => ({
        src: `https://picsum.photos/id/${id}/900/700`,
        alt: `Photograph by ${author}`,
      }));

      page.current++;
      pending.current = batch.length;

      setImages((previous) => [...previous, ...batch]);
      if (batch.length < batchSize) setStatus("done");
    } catch {
      if (!controller.signal.aborted) setStatus("error");
    } finally {
      request.current = null;
    }
  }

  function imageSettled() {
    pending.current--;
    if (pending.current === 0 && status !== "done") setStatus("idle");
  }

  return { images, status, fetchNext, imageSettled };
}

function MediaItem({
  src,
  alt,
  index,
  imageSettled,
}: {
  src: string;
  alt: string;
  index: number;
  imageSettled: () => void;
}) {
  const isFetched = index >= initialImages.length;

  const [status, setStatus] = useState<"loading" | "loaded" | "error">(() =>
    isFetched ? "loading" : "loaded",
  );

  const controller = useController();
  const settled = useRef(false);

  function settle(result: "loaded" | "error") {
    if (settled.current) return;
    settled.current = true;
    setStatus(result);

    if (isFetched) imageSettled();
  }

  return (
    <li
      className={cn(
        "group relative isolate min-h-0 overflow-hidden rounded-xl",
        getGridSpan(index),
      )}
    >
      {status === "loading" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-stone-800 motion-safe:animate-pulse"
        />
      )}
      {status === "error" ? (
        <span className="absolute inset-0 grid place-items-center text-sm text-zinc-600">
          Image unavailable
        </span>
      ) : (
        <MotionContainer
          elementType="figure"
          className="absolute inset-0"
          animation={{
            mode: [index % 2 === 0 ? "fadeRight" : "fadeLeft", "filterBlurIn"],
            duration: 0.8,
            transition: "gentle",
            delay: (index % 6) * 0.035,
          }}
          controller={{
            controls: controller,
            configView: { once: false, amount: "some" },
            // Release playback to the viewport on load. Calling play() would take over.
            trigger: status === "loading" ? false : undefined,
          }}
        >
          <img
            src={src}
            alt={alt}
            decoding="async"
            loading={isFetched ? "eager" : "lazy"}
            onLoad={() => settle("loaded")}
            onError={() => settle("error")}
            className={cn(
              "absolute inset-0 size-full object-cover group-hover:scale-105",
              status === "loading" && "invisible",
            )}
          />

          <figcaption className="pointer-events-none absolute inset-0 z-20 bg-linear-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="absolute bottom-3 left-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white/90">
              Frame {String(index + 1).padStart(2, "0")}
            </span>
          </figcaption>
        </MotionContainer>
      )}
    </li>
  );
}
