"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Photo } from "@/lib/photos";
import { lock } from "@/lib/scroll";
import { ease, Pic } from "./Motion";
import Overlay from "./Overlay";

interface LightboxProps {
  photos: Photo[];
  index: number | null;
  onChange: (index: number | null) => void;
}

const round =
  "min-h-11 min-w-11 flex items-center justify-center text-white/80 hover:text-white transition-colors duration-300";

export default function Lightbox({ photos, index, onChange }: LightboxProps) {
  const [dir, setDir] = useState(1);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const photo = open ? photos[index] : undefined;

  const step = (d: number) => {
    if (index === null) return;
    setDir(d);
    onChange((index + d + photos.length) % photos.length);
  };
  const latest = useRef(step);
  latest.current = step;

  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    lock(true);
    closeBtn.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowLeft") latest.current(-1);
      if (e.key === "ArrowRight") latest.current(1);
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      lock(false);
      back?.focus({ preventScroll: true });
    };
    // onChange is a state setter wrapper, so only opening and closing matter here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <Overlay>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[9999] flex flex-col bg-[#150307] text-white"
          onClick={() => onChange(null)}
        >
          <div className="flex items-center justify-between p-4 sm:p-5">
            <span className="text-sm text-white/70">
              {index! + 1} / {photos.length}
            </span>
            <button ref={closeBtn} onClick={() => onChange(null)} aria-label="Close" className={round}>
              <X size={20} />
            </button>
          </div>

          <div className="relative mx-4 min-h-0 flex-1 sm:mx-20">
            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={photo.src}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: 60 * d }),
                  rest: { opacity: 1, x: 0 },
                  leave: (d: number) => ({ opacity: 0, x: -60 * d }),
                }}
                initial="enter"
                animate="rest"
                exit="leave"
                transition={{ duration: 0.6, ease }}
                className="absolute inset-0"
              >
                <Pic src={photo.src} alt={photo.alt} sizes="(min-width: 640px) 85vw, 95vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="flex min-h-[5.5rem] items-center justify-between gap-4 p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => step(-1)} aria-label="Previous photo" className={round}>
              <ChevronLeft size={22} />
            </button>
            <p className="max-w-xl text-center text-sm text-white/80" aria-live="polite">
              {photo.caption}
            </p>
            <button onClick={() => step(1)} aria-label="Next photo" className={round}>
              <ChevronRight size={22} />
            </button>
          </div>
        </motion.div>
      )}
    </Overlay>
  );
}
