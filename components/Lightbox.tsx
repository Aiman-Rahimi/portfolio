"use client";
import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxPhoto {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  photos: LightboxPhoto[];
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({ photos, index, onClose, onPrev, onNext }: LightboxProps) {
  const isOpen = index !== null && index >= 0;

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [isOpen, onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const photo = isOpen ? photos[index!] : null;

  return (
    <AnimatePresence>
      {isOpen && photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
          style={{ background: "rgba(10,10,10,0.92)", backdropFilter: "blur(8px)" }}
          onClick={onClose}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 sm:top-5 right-4 sm:right-5 text-white/60 hover:text-white transition-colors z-10 min-h-11 min-w-11 flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.1)", borderRadius: "50%", padding: "8px" }}
          >
            <X size={20} />
          </button>

          {/* Counter */}
          <div
            className="absolute top-5 left-4 sm:left-5 text-white/50 text-xs tracking-widest uppercase"
            style={{ fontFamily: "Epilogue, sans-serif" }}
          >
            {(index! + 1)} / {photos.length}
          </div>

          {/* Prev */}
          {photos.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); onPrev(); }}
              className="absolute left-3 sm:left-4 md:left-8 bottom-6 sm:bottom-auto text-white/60 hover:text-white transition-colors z-10 min-h-11 min-w-11 flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.08)", borderRadius: "50%", padding: "10px" }}
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Image */}
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.22 }}
            className="relative flex flex-col items-center w-full max-w-5xl max-h-[85vh] px-0 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.alt}
              className="max-w-full max-h-[70vh] sm:max-h-[75vh] object-contain"
              style={{
                boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            />
            {photo.caption && (
              <p
                className="mt-4 text-white/50 text-xs tracking-wide text-center"
                style={{ fontFamily: "Epilogue, sans-serif" }}
              >
                {photo.caption}
              </p>
            )}
          </motion.div>

          {/* Next */}
          {photos.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); onNext(); }}
              className="absolute right-3 sm:right-4 md:right-8 bottom-6 sm:bottom-auto text-white/60 hover:text-white transition-colors z-10 min-h-11 min-w-11 flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.08)", borderRadius: "50%", padding: "10px" }}
            >
              <ChevronRight size={24} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
