import { useCallback, useState } from "react";

const get = () => document.documentElement.getAttribute("data-theme") || "light";

/** Toggle tema dengan transisi lingkaran (View Transitions API) bila didukung browser. */
export default function useTheme() {
  const [theme, setTheme] = useState(get);

  const toggle = useCallback((e) => {
    const next = get() === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch { /* storage diblokir */ }
      const m = document.querySelector('meta[name="theme-color"]');
      if (m) m.content = next === "dark" ? "#0a0f1c" : "#f4f6fb";
      setTheme(next);
    };

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return apply();

    const x = e?.clientX ?? innerWidth / 2;
    const y = e?.clientY ?? 0;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(apply);
    t.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(.22,.8,.3,1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {});
  }, []);

  return [theme, toggle];
}
