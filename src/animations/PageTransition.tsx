import { ViewTransition, type ReactNode } from "react";

/**
 * Плавне перетікання між сторінками (crossfade): стара зникає, нова проявляється.
 * Обгортає <main> кожної сторінки сайту. Це View Transitions браузера, не GSAP; стилі — в app/globals.css.
 * Там, де браузер їх не підтримує, сторінка змінюється одразу.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  // default="none": оновлення всередині сторінки (форма, акордеон) перехід не запускають.
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
