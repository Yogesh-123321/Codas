import React, { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Camera, MapPin, Maximize2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Lightbox from "@/components/gallery/Lightbox";
import { galleryEvents, totalPhotos } from "@/lib/gallery";

const PAGE_SIZE = 9;

// "uniform"  -> every frame is the same size (photos are cropped to fit, full photo opens on click)
// "masonry"  -> frames keep each photo's own proportions (nothing cropped, heights vary)
const LAYOUT = "uniform";
const UNIFORM = LAYOUT === "uniform";
const pad = (n) => String(n).padStart(2, "0");

/* ---------- a single photo "plate" ---------- */
function Tile({ photo, frame, delay, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  const label = photo.caption || photo.eventTitle;

  return (
    <motion.figure
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={UNIFORM ? "" : "mb-5 break-inside-avoid"}
    >
      <button
        type="button"
        onClick={onOpen}
        data-cursor-hover
        aria-label={`Open photo ${frame}: ${label}`}
        className="group block w-full text-left panel rounded-lg p-2 hover:border-copper/50 hover:-translate-y-0.5 transition-all duration-300"
      >
        <div
          className={`relative overflow-hidden rounded-[5px] bg-surface2 ${
            UNIFORM ? "aspect-[4/3]" : loaded ? "" : "min-h-[220px]"
          } ${loaded ? "" : "animate-pulse"}`}
        >
          <img
            src={photo.src}
            alt={label}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`block w-full transition-all duration-700 ease-out group-hover:scale-[1.04] ${
              UNIFORM ? "absolute inset-0 h-full object-cover object-[50%_30%]" : "h-auto"
            } ${loaded ? "opacity-100" : "opacity-0"}`}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* registration marks, like fiducials on a PCB */}
          <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t border-copper-soft opacity-0 group-hover:opacity-100 group-hover:left-3 group-hover:top-3 transition-all duration-300" />
          <span className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r border-t border-copper-soft opacity-0 group-hover:opacity-100 group-hover:right-3 group-hover:top-3 transition-all duration-300" />
          <span className="pointer-events-none absolute left-2 bottom-2 h-4 w-4 border-l border-b border-copper-soft opacity-0 group-hover:opacity-100 group-hover:left-3 group-hover:bottom-3 transition-all duration-300" />
          <span className="pointer-events-none absolute right-2 bottom-2 h-4 w-4 border-r border-b border-copper-soft opacity-0 group-hover:opacity-100 group-hover:right-3 group-hover:bottom-3 transition-all duration-300" />

          <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
            <span className="h-11 w-11 rounded-full bg-black/45 backdrop-blur border border-white/30 inline-flex items-center justify-center text-white">
              <Maximize2 className="h-4 w-4" />
            </span>
          </span>
        </div>

        <figcaption className="flex items-center justify-between gap-3 px-1 pt-2.5 pb-1 data-label">
          <span className="text-[10.5px] tracking-[0.08em] text-copper shrink-0">
            FRM {pad(frame)}
          </span>
          <span className="truncate text-xs text-ink-muted">{label}</span>
        </figcaption>
      </button>
    </motion.figure>
  );
}

/* ---------- section ---------- */
export default function Gallery() {
  const multi = galleryEvents.length > 1;
  const [activeId, setActiveId] = useState(multi ? "all" : galleryEvents[0]?.id);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState(null);

  const activeEvent = galleryEvents.find((e) => e.id === activeId);
  const photos = useMemo(
    () => (activeId === "all" ? galleryEvents.flatMap((e) => e.photos) : activeEvent?.photos ?? []),
    [activeId, activeEvent]
  );

  const selectTab = (id) => {
    setActiveId(id);
    setVisible(PAGE_SIZE);
    setLightbox(null);
  };
  const closeBox = useCallback(() => setLightbox(null), []);

  // No photos in src/gallery yet: hide on the live site, but show a hint
  // while developing so the section (and the #gallery link) isn't a mystery.
  if (totalPhotos === 0) {
    if (!import.meta.env.DEV) return null;
    return (
      <section id="gallery" className="py-20 md:py-28 border-t border-edge/20">
        <div className="container">
          <p className="eyebrow">Gallery</p>
          <div className="mt-6 rounded-xl2 border border-dashed border-copper/50 p-10 text-center">
            <Camera className="mx-auto h-6 w-6 text-copper" />
            <p className="mt-3 font-display text-lg text-ink">No photos found yet</p>
            <p className="mt-2 text-sm text-ink-muted">
              Add images inside <code className="data-label text-copper">src/gallery/&lt;event-folder&gt;/</code>,
              e.g. <code className="data-label text-copper">src/gallery/2025-10-imc-india-mobile-congress/01-booth.jpg</code>.
              This box is only visible in development.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const shown = photos.slice(0, visible);
  const remaining = photos.length - shown.length;
  const count = photos.length;
  const colClass = UNIFORM
    ? count === 1
      ? "grid grid-cols-1 max-w-3xl mx-auto gap-5"
      : count === 2
      ? "grid grid-cols-1 sm:grid-cols-2 gap-5"
      : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
    : count === 1
    ? "columns-1 max-w-2xl mx-auto"
    : count === 2
    ? "columns-1 sm:columns-2 gap-5"
    : "columns-1 sm:columns-2 lg:columns-3 gap-5";

  const tabs = [
    { id: "all", label: "All events", n: totalPhotos },
    ...galleryEvents.map((e) => ({ id: e.id, label: e.title, n: e.photos.length })),
  ];

  return (
    <section id="gallery" className="py-20 md:py-28 border-t border-edge/20">
      <div className="container">
        {/* heading */}
        <div className="max-w-2xl">
          <p className="eyebrow">Gallery</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight text-balance">
            From the show floor, the field and the factory.
          </h2>
          <p className="mt-4 text-sm md:text-base text-ink-muted leading-relaxed">
            A running record of the events we take part in and the work we ship — updated as it happens.
          </p>
        </div>

        {/* event tabs */}
        {multi && (
          <div
            role="tablist"
            aria-label="Gallery events"
            className="mt-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((t) => {
              const active = t.id === activeId;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  data-cursor-hover
                  onClick={() => selectTab(t.id)}
                  className={`relative shrink-0 rounded-full border px-4 py-2 data-label text-xs transition-colors ${
                    active
                      ? "border-transparent text-brand-ink"
                      : "border-edge/35 text-ink-muted hover:border-brand/50 hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-tab"
                      className="absolute inset-0 rounded-full bg-brand"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative whitespace-nowrap">
                    {t.label}
                    <span className={`ml-2 ${active ? "opacity-70" : "text-copper"}`}>{pad(t.n)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* active event info */}
        <div className={`${multi ? "mt-8" : "mt-10"} flex flex-wrap items-end justify-between gap-6`}>
          <div className="max-w-2xl">
            {activeEvent ? (
              <>
                <h3 className="font-display text-xl md:text-2xl text-ink text-balance">
                  {activeEvent.title}
                </h3>
                {activeEvent.description && (
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">{activeEvent.description}</p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-faint data-label">
                  {activeEvent.dateLabel && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" /> {activeEvent.dateLabel}
                    </span>
                  )}
                  {activeEvent.location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" /> {activeEvent.location}
                    </span>
                  )}
                </div>
              </>
            ) : (
              <h3 className="font-display text-xl md:text-2xl text-ink">Every event, newest first</h3>
            )}
          </div>
          <Badge variant="copper">
            <Camera className="h-3.5 w-3.5 mr-1.5" />
            {count} {count === 1 ? "photo" : "photos"}
          </Badge>
        </div>

        {/* measuring-scale divider */}
        <div className="mt-8 mb-8" aria-hidden="true">
          <div
            className="h-2 w-full opacity-60"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, hsl(var(--edge) / 0.8) 0 1px, transparent 1px 12px)",
            }}
          />
          <div className="h-px w-full bg-edge/40" />
        </div>

        {/* photo grid — re-keyed on tab change so it re-animates */}
        <div key={activeId} className={colClass}>
          {shown.map((p, i) => (
            <Tile
              key={p.src}
              photo={p}
              frame={i + 1}
              delay={(i % 3) * 0.08}
              onOpen={() => setLightbox(i)}
            />
          ))}
        </div>

        {remaining > 0 && (
          <div className="mt-6 flex justify-center">
            <Button variant="outline" onClick={() => setVisible((v) => v + PAGE_SIZE)} data-cursor-hover>
              Show more photos
              <span className="data-label text-copper">+{remaining}</span>
            </Button>
          </div>
        )}
      </div>

      <Lightbox photos={photos} index={lightbox} onClose={closeBox} onChange={setLightbox} />
    </section>
  );
}