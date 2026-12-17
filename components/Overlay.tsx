"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";

/** Puts popups above everything else on the page, the menu included. */
export default function Overlay({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? createPortal(<AnimatePresence>{children}</AnimatePresence>, document.body) : null;
}
