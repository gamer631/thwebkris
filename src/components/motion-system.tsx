"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function MotionSystem() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        ".hero-kicker, .hero-role, .hero-statement",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.18,
        },
      );

      gsap.fromTo(
        ".hero-name-line",
        { yPercent: 115, rotateX: -18 },
        {
          yPercent: 0,
          rotateX: 0,
          duration: 1.15,
          stagger: 0.13,
          ease: "power4.out",
          delay: 0.12,
        },
      );

      gsap.utils.toArray<HTMLElement>(".content-section, .contact-section").forEach((section) => {
        gsap.fromTo(
          section,
          { y: 38, opacity: 0.72 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".project-card, .skill-group, .placeholder-panel").forEach((item) => {
        gsap.fromTo(
          item,
          { y: 24, rotateX: -3 },
          {
            y: 0,
            rotateX: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 94%", once: true },
          },
        );
      });
    });

    const magneticCleanups = gsap.utils.toArray<HTMLElement>(".contact-cta, .round-link, .circle-arrow").map((element) => {
      const move = (event: PointerEvent) => {
        const bounds = element.getBoundingClientRect();
        const dx = event.clientX - (bounds.left + bounds.width / 2);
        const dy = event.clientY - (bounds.top + bounds.height / 2);
        gsap.to(element, { x: dx * 0.16, y: dy * 0.16, duration: 0.28, ease: "power3.out", overwrite: true });
      };
      const reset = () => gsap.to(element, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
      element.addEventListener("pointermove", move);
      element.addEventListener("pointerleave", reset);
      return () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerleave", reset);
      };
    });

    return () => {
      magneticCleanups.forEach((cleanup) => cleanup());
      context.revert();
    };
  }, []);

  return null;
}
