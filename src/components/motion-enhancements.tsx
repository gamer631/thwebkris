"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { autoAnimate } from "@formkit/auto-animate";
import { animated, to, useSpring } from "@react-spring/web";
import { motion } from "motion/react";

export function MotionEnhancements() {
  const [spring, api] = useSpring(() => ({
    x: -400,
    y: -400,
    config: { mass: 1, tension: 90, friction: 24 },
  }));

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
        const enable = autoAnimate(element, { duration: 260, easing: "ease-out" });
        cleanups.push(() => enable(false));
      });

      const move = (event: PointerEvent) => {
        api.start({ x: event.clientX, y: event.clientY });
        document.querySelectorAll<HTMLElement>(".pr-contact-card,.pr-principles article,.pr-process-grid article").forEach((card) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
          card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
        });
      };
      window.addEventListener("pointermove", move, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", move));
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [api]);

  return (
    <div className="pr-motion-layer" aria-hidden="true">
      <motion.div
        className="pr-motion-halo"
        animate={{ opacity: [0.24, 0.48, 0.24], scale: [0.94, 1.06, 0.94] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <animated.div
        className="pr-pointer-glow"
        style={{ transform: to([spring.x, spring.y], (x, y) => `translate3d(${x - 180}px, ${y - 180}px, 0)`) }}
      />
    </div>
  );
}
