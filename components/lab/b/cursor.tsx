"use client";

import { useEffect, useRef } from "react";

export function CursorMark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let x = -40;
    let y = -40;
    let cx = x;
    let cy = y;
    let frame = 0;
    let visible = false;

    const paint = (px: number, py: number) => {
      el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        el.dataset.on = "true";
        cx = x;
        cy = y;
      }
      if (reduce.matches) paint(x, y);
    };

    const tick = () => {
      cx += (x - cx) * 0.28;
      cy += (y - cy) * 0.28;
      paint(cx, cy);
      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    if (!reduce.matches) frame = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="b-cursor" aria-hidden="true" />;
}
