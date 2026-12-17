import type Lenis from "lenis";

/** The page's smooth scroller, when there is one. */
export const scroller: { lenis: Lenis | null } = { lenis: null };

/** Hold the page still while a popup or menu is open. */
export function lock(on: boolean) {
  document.body.style.overflow = on ? "hidden" : "";
  if (on) scroller.lenis?.stop();
  else scroller.lenis?.start();
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** 0 before a, 1 after b, eased in between. */
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
