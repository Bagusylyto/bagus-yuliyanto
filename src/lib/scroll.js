import Lenis from "lenis";

let lenis = null;
let rafId = 0;

/** Aktifkan smooth scroll (inertia) ala Lenis. Mengembalikan fungsi cleanup. */
export function initSmoothScroll() {
  if (lenis) return () => {};
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  const raf = (time) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);
  return () => {
    cancelAnimationFrame(rafId);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToId(id) {
  if (id === "home") return scrollToTop();
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -56, duration: 1.3 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.3 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export const lockScroll = () => {
  lenis?.stop();
  document.body.style.overflow = "hidden";
};
export const unlockScroll = () => {
  lenis?.start();
  document.body.style.overflow = "";
};
