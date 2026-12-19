"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "./gsap";

// Чи вже вирішена доля шапки після завантаження документа.
let headerSettled = false;

// Шапка з'являється лише тоді, коли сайт відкрили саме на цій сторінці:
// після переходу з іншої сторінки вона вже на екрані й не повинна блимати.
function openedHere() {
  const [entry] = performance.getEntriesByType("navigation");
  return !entry || new URL(entry.name).pathname === window.location.pathname;
}

/**
 * Поява першого екрана сторінки. data-intro="rise" — по черзі в порядку розмітки,
 * data-intro="fade" і шапка — проявляються. Разом до 1,5 с. Початковий прихований стан задає app/globals.css.
 */
export function PageIntro({ id, children }: { id?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      const header = document.getElementById("header");
      // Позначка в <html> вимикає CSS-приховування шапки.
      const settleHeader = () => {
        headerSettled = true;
        html.setAttribute("data-intro-header", "");
        if (header) gsap.set(header, { clearProps: "opacity" });
      };
      const animateHeader = !headerSettled && openedHere();
      if (!animateHeader) settleHeader();

      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const fade: Element[] = q('[data-intro="fade"]');
        if (animateHeader && header) fade.push(header);

        const timeline = gsap.timeline({ onComplete: animateHeader ? settleHeader : undefined });
        // Старти рівномірно за 0,8 с, скільки б не було елементів: останній закінчує на 0,8 + 0,6 = 1,4 с.
        timeline.fromTo(
          q('[data-intro="rise"]'),
          { opacity: 0, y: -16 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: { amount: 0.8 }, clearProps: "transform" },
          0,
        );
        // Решта проявляється разом і теж закінчує на 1,4 с.
        timeline.fromTo(fade, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.inOut" }, 0.4);
      });
    },
    { scope: root },
  );

  return (
    // Без position: декор і соцмережі героя рахують позиції від обгортки сторінки.
    <div ref={root} id={id} data-intro-page="">
      {children}
    </div>
  );
}
