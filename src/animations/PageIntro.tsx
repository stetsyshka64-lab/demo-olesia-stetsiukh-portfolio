"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "./gsap";
import { MOTION } from "./motion";

// Чи вже вирішена доля шапки після завантаження документа.
let headerSettled = false;
// Початкова прозорість: на око нічого не видно, але Chrome враховує елемент для LCP.
// Те саме значення — у app/globals.css.
const HIDDEN = 0.01;
// Сторінки, де поява вже відбулася: після повернення все видно одразу.
const played = new Set<string>();

// Шапка з'являється лише тоді, коли сайт відкрили саме на цій сторінці:
// після переходу з іншої сторінки вона вже на екрані й не повинна блимати.
function openedHere() {
  const [entry] = performance.getEntriesByType("navigation");
  return !entry || new URL(entry.name).pathname === window.location.pathname;
}

/**
 * Поява першого екрана сторінки. data-intro="rise" — по черзі в порядку розмітки,
 * data-intro="lines" — так само, як "rise", але кожен рядок тексту окремо, data-intro="fade" і шапка — проявляються.
 * Сусідні "rise" з однаковим data-intro-step з'являються разом.
 * Із «зменшенням руху» ті самі кроки лише проявляються, без зсуву.
 * step — пауза між кроками в секундах; без неї старти рівномірно розкладені на 0,8 с. Разом до 1,5 с. Початковий прихований стан задає app/globals.css.
 */
export function PageIntro({ id, step, children }: { id?: string; step?: number; children: ReactNode }) {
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

      const media = gsap.matchMedia();
      media.add(MOTION, (context) => {
        const still = context.conditions?.reduce;
        const q = gsap.utils.selector(root);
        const path = window.location.pathname;
        if (played.has(path)) {
          gsap.set(q("[data-intro]"), { opacity: 1 });
          settleHeader();
          return;
        }
        // Що нижче першого екрана, з'явиться при скролі (ScrollReveals).
        for (const element of q("[data-intro]") as Element[]) {
          if (element.getBoundingClientRect().top < window.innerHeight) continue;
          const card = element.matches("li") && element.querySelector("img");
          element.setAttribute("data-reveal", element.getAttribute("data-intro") === "fade" ? "fade" : card ? "card" : "rise");
          element.removeAttribute("data-intro");
        }
        const blocks: Element[] = q('[data-intro="lines"]');
        const fade: Element[] = q('[data-intro="fade"]');
        if (animateHeader && header) fade.push(header);

        const play = () => {
          let split: SplitText | undefined;
          if (blocks.length) {
            // Самі блоки видимі, ховаються їхні рядки. До поділу, щоб revert() це зберіг.
            gsap.set(blocks, { opacity: 1 });
            split = new SplitText(blocks, { type: "lines" });
            // Ховаємо всі рядки одразу, не чекаючи першого кадру анімації.
            gsap.set(split.lines, { opacity: HIDDEN });
          }

          const rise: Element[] = split ? split.lines : q('[data-intro="rise"]');
          const timeline = gsap.timeline({
            onComplete: () => {
              // Повертаємо суцільний текст, щоб він переносився при зміні ширини.
              split?.revert();
              played.add(path);
              if (animateHeader) settleHeader();
            },
          });
          // Номер кроку кожного елемента: сусіди з тим самим data-intro-step ділять один крок.
          let last = 0;
          const steps = rise.map((element, index) => {
            const key = element.getAttribute("data-intro-step");
            const joined = index > 0 && key !== null && key === rise[index - 1].getAttribute("data-intro-step");
            return index === 0 || joined ? last : ++last;
          });
          // Без step останній крок стартує на 0,8 с і закінчує на 1,4 с.
          const pause = step ?? 0.8 / Math.max(1, last);
          if (rise.length) timeline.fromTo(
            rise,
            { opacity: HIDDEN, y: still ? 0 : -16 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: (index: number) => steps[index] * pause, clearProps: "transform" },
            0,
          );
          // Решта проявляється разом і теж закінчує на 1,4 с.
          if (fade.length) timeline.fromTo(fade, { opacity: HIDDEN }, { opacity: 1, duration: 1, ease: "power1.inOut" }, 0.4);
        };

        if (!blocks.length) {
          play();
          return;
        }
        // Рядки рахуємо лише з уже завантаженим шрифтом. Читання висоти запускає його завантаження.
        let active = true;
        void root.current?.offsetHeight;
        document.fonts.ready.then(() => {
          if (active) context.add(play);
        });
        return () => {
          active = false;
        };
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
