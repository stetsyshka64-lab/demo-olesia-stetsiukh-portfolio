"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { MOTION } from "./motion";

/*
  Поява при скролі для всіх сторінок. Секція лише позначає елементи:
  data-reveal="rise"  — піднімається й проявляється (заголовки, абзаци, рядки списків, картки);
  data-reveal="card"  — те саме, а обкладинка ще розкривається й трохи рухається за скролом;
  data-reveal="line"  — лінія малюється зліва направо;
  data-reveal="photo" — фото розкривається згори вниз;
  data-reveal="fade"  — лише проявляється (футер цілим);
  data-parallax       — трохи рухається за скролом.

  Із «зменшенням руху» (still) кожен вид лише проявляється, а паралакса немає.

  Ховає тільки JavaScript і тільки те, що нижче вікна. Тому без скрипта
  і вище поточної прокрутки все видно одразу.
*/

const DURATION = 0.7;
// Паузи між елементами, що ввійшли в екран разом. Картки кейсів — одна за одною з помітною паузою.
const STEP = 0.12;
const CARD_STEP = 0.25;

// Що вже з'явилося: повторно не анімуємо ні після скролу, ні після повернення на сторінку.
const shownElements = new WeakSet<Element>();
const shownKeys = new Set<string>();

type Kind = "rise" | "card" | "line" | "photo" | "fade";

const hidden: Record<Kind, gsap.TweenVars> = {
  rise: { opacity: 0, y: 40 },
  card: { opacity: 0, y: 40 },
  line: { scaleX: 0, transformOrigin: "left center" },
  photo: { clipPath: "inset(0% 0% 100% 0%)" },
  fade: { opacity: 0 },
};

const kindOf = (element: Element) => element.getAttribute("data-reveal") as Kind;

function play(element: HTMLElement, delay: number, still: boolean) {
  const kind = still ? "fade" : kindOf(element);
  const base = { duration: DURATION, delay, ease: "power2.out" };

  if (kind === "line") {
    gsap.to(element, { ...base, scaleX: 1, clearProps: "transform,transformOrigin" });
  } else if (kind === "photo") {
    gsap.to(element, { ...base, clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" });
  } else if (kind === "fade") {
    gsap.to(element, { ...base, opacity: 1, clearProps: "opacity" });
  } else {
    gsap.to(element, { ...base, opacity: 1, y: 0, clearProps: "opacity,transform" });
    const cover = kind === "card" && element.querySelector("img");
    if (cover) {
      gsap.fromTo(
        cover,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { ...base, clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" },
      );
    }
  }
}

function setup(pathname: string, still: boolean, animate: (element: HTMLElement, delay: number) => void) {
  // Сховані сторінки, які Next.js тримає в пам'яті, не мають розмірів: їх пропускаємо.
  const visible = <T extends Element>(selector: string) =>
    gsap.utils.toArray<T>(selector).filter((element) => element.getClientRects().length > 0);

  const pending: HTMLElement[] = [];
  visible<HTMLElement>("[data-reveal]").forEach((element, index) => {
    // Футер спільний для всіх сторінок, але проявляється на кожній: пам’ятаємо його за адресою, а не за елементом.
    const shared = element.closest("footer") !== null;
    const key = `${pathname}#${shared ? "footer" : index}`;
    // Вкладене в уже рухомий блок окремо не анімуємо (крім ліній).
    if (kindOf(element) !== "line" && element.parentElement?.closest('[data-reveal="rise"]')) return;
    // Видиме зараз або вже прокручене лишається як є.
    if ((!shared && shownElements.has(element)) || shownKeys.has(key) || element.getBoundingClientRect().top < window.innerHeight) {
      shownElements.add(element);
      shownKeys.add(key);
      return;
    }
    element.dataset.revealKey = key;
    gsap.set(element, hidden[still ? "fade" : kindOf(element)]);
    pending.push(element);

    // Обкладинка картки трохи рухається в межах свого поля.
    const cover = !still && kindOf(element) === "card" && element.querySelector("img");
    if (cover) {
      gsap.fromTo(
        cover,
        { yPercent: -4, scale: 1.1 },
        { yPercent: 4, scale: 1.1, ease: "none", scrollTrigger: { trigger: element, scrub: true } },
      );
    }
  });

  // Картки кейсів мають власну чергу, щоб елементи над ними не зсували й не зрівнювали їхні паузи.
  const cards = pending.filter((element) => kindOf(element) === "card");
  const rest = pending.filter((element) => kindOf(element) !== "card");
  for (const [group, step] of [[cards, CARD_STEP], [rest, STEP]] as const) {
    if (!group.length) continue;
    ScrollTrigger.batch(group, {
      // clamp: елементи в самому низу сторінки теж дочекаються своєї появи.
      start: "clamp(top 90%)",
      once: true,
      onEnter: (batch) => {
        // Ті, що ввійшли разом, виходять по черзі. Прокручені повз не займають місця в черзі.
        let queued = 0;
        (batch as HTMLElement[]).forEach((element) => {
          shownElements.add(element);
          shownKeys.add(element.dataset.revealKey!);
          const passed = element.getBoundingClientRect().bottom < 0;
          animate(element, passed ? 0 : Math.min(queued++ * step, 0.75));
        });
      },
    });
  }

  (still ? [] : visible<HTMLElement>("[data-parallax]")).forEach((element) => {
    gsap.fromTo(
      element,
      { y: 0 },
      {
        y: -24,
        ease: "none",
        scrollTrigger: { trigger: element, start: "clamp(top bottom)", end: "bottom top", scrub: true },
      },
    );
  });
}

export function ScrollReveals() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, (context) => {
        const still = Boolean(context.conditions?.reduce);
        // Саме context із matchMedia: contextSafe від useGSAP тут замикав би контексти один в один.
        const animate = (element: HTMLElement, delay: number) => context.add(() => play(element, delay, still));
        // Кадр пізніше: PageIntro вже віддав нам те, що нижче першого екрана.
        const frame = requestAnimationFrame(() => context.add(() => setup(pathname, still, animate)));

        // Висота сторінки міняється (відповідь в акордеоні, картинки): перераховуємо позиції.
        let timer = 0;
        const observer = new ResizeObserver(() => {
          clearTimeout(timer);
          timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
        });
        observer.observe(document.body);

        return () => {
          cancelAnimationFrame(frame);
          clearTimeout(timer);
          observer.disconnect();
        };
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
