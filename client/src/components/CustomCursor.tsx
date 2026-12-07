import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Gold ring that trails the pointer. Off on touch devices, with reduced motion,
// and inside the workspace so the editor keeps the normal caret and cursor.
export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const disabled = pathname.startsWith("/workspace");

  useEffect(() => {
    const ok = window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok || disabled) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, hot = false;
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as Element | null;
      hot = !!t?.closest("a,button,[role=button],select,summary");
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    };
    const tick = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${hot ? 1.9 : 1})`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [disabled]);

  if (disabled) return null;
  return (
    <>
      <div ref={ring} aria-hidden className="cp-cursor-ring" />
      <div ref={dot} aria-hidden className="cp-cursor-dot" />
    </>
  );
}
