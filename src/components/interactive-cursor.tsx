"use client";

import { useEffect } from "react";
import gsap from "gsap";

export function InteractiveCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const cursor = document.querySelector<HTMLElement>(".fluid-cursor");
    if (!cursor) return;

    const move = (event: PointerEvent) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        xPercent: -50,
        yPercent: -50,
        duration: 0.32,
        ease: "power3.out",
        overwrite: true,
      });
    };
    const down = () => cursor.classList.add("is-pressed");
    const up = () => cursor.classList.remove("is-pressed");
    const show = () => cursor.classList.add("is-visible");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointermove", show, { once: true, passive: true });

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return <div className="fluid-cursor" aria-hidden="true" />;
}
