"use client";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { scroller } from "@/lib/scroll";

/** Smooth scrolling, and the visitor's own reduced-motion setting. */
export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });
    scroller.lenis = lenis;
    return () => {
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
