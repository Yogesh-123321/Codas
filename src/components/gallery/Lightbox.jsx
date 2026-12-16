import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const pad = (n) => String(n).padStart(2, "0");

const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 70, scale: 0.98 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir) => ({ opacity: 0, x: dir * -70, scale: 0.98 }),
};

export default function Lightbox({ photos, index, onClose, onChange }) {
  const open = index !== null && photos[index];
  const total = photos.length;
  const [dir, setDir] = useState(1);
  const closeRef = useRef(null);
  const stripRef = useRef(null);

  const go = useCallback(
    (d) => {
      if (total < 2) return;
      setDir(d);
      onChange((index + d + total) % total);
    },
    [index, total, onChange]
  );

  // keyboard + scroll lock
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, onClose]);

  // preload neighbours so next/prev feels instant
  useEffect(() => {
    if (!open || total < 2) return;
    [1, -1].forEach((d) => {
      const img = new Image();
      img.src = photos[(index + d + total) % total].src;
    });
  }, [open, index, photos, total]);

  // keep the active thumbnail in view
  useEffect(() => {
    if (!open) return;
    const el = stripRef.current?.querySelector('[data-active="true"]');
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [open, index]);

  if (typeof document === "undefined") return null;

  const photo = open ? photos[index] : null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${photo.eventTitle} photo viewer`}
          className="fixed inset-0 z-[100] flex flex-col bg-[hsl(210_44%_5%/0.95)] text-[hsl(210_32%_93%)] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* top bar */}
          <div className="flex items-center justify-between gap-4 px-4 sm:px-8 h-16 shrink-0 border-b border-white/10">
            <div className="min-w-0 flex items-center gap-3 data-label text-[11px] tracking-[0.08em] uppercase">
              <span className="text-copper-soft shrink-0">
                FRM {pad(index + 1)} / {pad(total)}
              </span>
              <span className="h-3 w-px bg-white/20 shrink-0" />
              <span className="truncate text-white/60">{photo.eventTitle}</span>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              data-cursor-hover
              aria-label="Close viewer"
              className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-white/15 hover:border-copper-soft hover:text-copper-soft transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* stage */}
          <div
            className="relative flex-1 min-h-0 px-3 sm:px-20 py-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={index}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                drag={total > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
                className="absolute inset-0 flex items-center justify-center px-3 sm:px-20 py-4"
                onClick={(e) => e.target === e.currentTarget && onClose()}
              >
                <img
                  src={photo.src}
                  alt={photo.caption || photo.eventTitle}
                  draggable={false}
                  className="max-h-full max-w-full object-contain select-none rounded-[3px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
                />
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  data-cursor-hover
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-10 h-11 w-11 inline-flex items-center justify-center rounded-full bg-black/40 border border-white/15 hover:border-copper-soft hover:text-copper-soft transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  data-cursor-hover
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-10 h-11 w-11 inline-flex items-center justify-center rounded-full bg-black/40 border border-white/15 hover:border-copper-soft hover:text-copper-soft transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* caption + thumbnail strip */}
          <div className="shrink-0 border-t border-white/10 px-4 sm:px-8 py-3">
            <p className="text-center text-sm text-white/75 min-h-[1.25rem]">
              {photo.caption}
            </p>
            {total > 1 && total <= 60 && (
              <div
                ref={stripRef}
                className="mt-3 flex gap-2 overflow-x-auto justify-start sm:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {photos.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    data-active={i === index}
                    data-cursor-hover
                    aria-label={`Go to photo ${i + 1}`}
                    onClick={() => {
                      setDir(i > index ? 1 : -1);
                      onChange(i);
                    }}
                    className={`relative h-11 w-16 shrink-0 overflow-hidden rounded-[3px] border transition-all ${
                      i === index
                        ? "border-copper-soft opacity-100"
                        : "border-white/10 opacity-45 hover:opacity-90"
                    }`}
                  >
                    <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}