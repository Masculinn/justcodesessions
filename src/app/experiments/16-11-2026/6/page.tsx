import images from "@/constants/16-11-2026/data";
import { getGridSpan } from "@/utils/16-11-2026/getGridSpan";
import { cn } from "cn";
import { MotionContainer } from "motion-provider";

export default function () {
  return (
    <section id="gallery" className="px-3 py-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <ul className="grid auto-rows-[clamp(6.5rem,11vw,9rem)] grid-flow-dense grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-6">
          {images.map((image, index) => (
            <MotionContainer
              key={image.src}
              elementType="li"
              animation={{
                mode: [
                  index % 2 === 0 ? "fadeRight" : "fadeLeft",
                  "filterBlurIn",
                ],
                duration: 0.8,
                transition: "gentle",
                delay: (index % 6) * 0.035,
              }}
              controller={{
                configView: {
                  once: false,
                  amount: "some",
                },
                scroll: {
                  axis: "y",
                  mode: "view",
                  start: 0.08,
                  end: 0.88,
                },
              }}
              className={cn(
                "group relative isolate min-h-0 overflow-hidden rounded-xl bg-zinc-200",
                getGridSpan(index),
              )}
            >
              <figure>
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover group-hover:scale-105"
                />

                <figcaption className="pointer-events-none absolute inset-0 z-20 bg-linear-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="absolute bottom-3 left-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white/90">
                    Frame {String(index + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            </MotionContainer>
          ))}
        </ul>
      </div>
    </section>
  );
}
