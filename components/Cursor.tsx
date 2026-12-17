"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** A small word beside the pointer, only over things that can be opened or dragged. */
export default function Cursor() {
  const [word, setWord] = useState("");
  const [last, setLast] = useState("");
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 420, damping: 36 });
  const sy = useSpring(y, { stiffness: 420, damping: 36 });

  useEffect(() => {
    let seen = false;
    const read = (el: Element | null) => {
      const w = el?.closest?.<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      setWord(w);
      if (w) setLast(w);
    };
    // Scrolling or opening something changes what is under a still pointer
    const again = () => seen && read(document.elementFromPoint(x.get(), y.get()));
    const later = () => setTimeout(again, 80);
    const find = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      seen = true;
      read(e.target as Element | null);
    };
    window.addEventListener("pointermove", find, { passive: true });
    window.addEventListener("scroll", again, { passive: true });
    window.addEventListener("click", later);
    return () => {
      window.removeEventListener("pointermove", find);
      window.removeEventListener("scroll", again);
      window.removeEventListener("click", later);
    };
  }, [x, y]);

  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[70]">
      <motion.div
        initial={false}
        animate={{ scale: word ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="-ml-10 -mt-10 flex h-20 w-20 items-center justify-center rounded-full bg-wine text-[15px] text-silk"
      >
        {last}
      </motion.div>
    </motion.div>
  );
}
