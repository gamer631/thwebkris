"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import autoAnimate from "@formkit/auto-animate";
import { motion, useMotionValue, useSpring } from "motion/react";

export function MotionEnhancements() {
  const pointerX = useMotionValue(-400);
  const pointerY = useMotionValue(-400);
  const x = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const y = useSpring(pointerY, { stiffness: 90, damping: 24 });

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    if (!reduceMotion) {
      const lenis = new Lenis({ smoothWheel: true, syncTouch: false, lerp: 0.085 });
      let frame = 0;
      const tick = (time: number) => {
        lenis.raf(time);
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
      cleanups.push(() => {
        window.cancelAnimationFrame(frame);
        lenis.destroy();
      });

      document.querySelectorAll<HTMLElement>(".pr-nav").forEach((element) => {
        const controller = autoAnimate(element, { duration: 260, easing: "ease-out" });
        cleanups.push(() => controller.disable());
      });

      const cards = document.querySelectorAll<HTMLElement>(".pr-contact-card,.pr-principles article,.pr-process-grid article");
      const move = (event: PointerEvent) => {
        pointerX.set(event.clientX - 180);
        pointerY.set(event.clientY - 180);
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
          card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
        });
      };
      window.addEventListener("pointermove", move, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", move));
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pointerX, pointerY]);

  return (
    <div className="pr-motion-layer" aria-hidden="true">
      <motion.div
        className="pr-motion-halo"
        animate={{ opacity: [0.24, 0.48, 0.24], scale: [0.94, 1.06, 0.94] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div className="pr-pointer-glow" style={{ x, y }} />
    </div>
  );
}
