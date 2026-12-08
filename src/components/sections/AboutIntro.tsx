import Image from "next/image";
import portrait from "@/assets/about-portrait.jpg";
import { ContactsCircle } from "./ContactsCircle";
import { NotebookSheet } from "./NotebookSheet";

/**
 * Секція «Знайомство» сторінки «Про мене»: надзаголовок, ім'я, фото й біо.
 * До 767 px одна колонка в такому порядку, від md текст ліворуч, фото праворуч.
 * Своя обгортка замість SectionShell: надзаголовок стоїть над h1. Поля й ширина ті самі.
 */
export function AboutIntro() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="relative px-4 pt-2 md:px-8 md:pt-4">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10">
        <ContactsCircle className="-left-1/3 -translate-y-1/4 md:-left-1/4" />
      </div>
      <div className="lg:px-8">
        <div className="mx-auto grid w-full max-w-page grid-cols-1 gap-6 text-center md:grid-cols-2 md:gap-x-8 md:text-left">
          <div className="flex flex-col gap-4 md:self-end">
            <p className="text-caption uppercase md:text-body">UI/UX-дизайнерка · Figma</p>
            <h1 id="intro-title" className="text-title-mobile md:text-title-tablet lg:text-title">
              Олеся Стецюх
            </h1>
          </div>
          {/* Поля навколо фото: на телефоні по 32 px, від 1280 px по 64 (два по 32) */}
          <div className="px-8 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center md:px-0 md:pt-4 xl:px-8">
            <div className="xl:px-8">
              {/* Фото на листку з блокнота; листок трохи нахилений (разовий декор) */}
              {/* Від 496 (narrow) до 767 px листок на 15% вужчий і стоїть по центру */}
              <div className="relative rotate-2 pt-8 pr-4 pb-6 pl-8 narrow:max-md:mx-auto narrow:max-md:w-17/20">
                <NotebookSheet />
                <Image
                  src={portrait}
                  alt="Олеся Стецюх усміхається в сонцезахисних окулярах на літньому лузі"
                  preload
                  sizes="(min-width: 1280px) 460px, (min-width: 768px) 45vw, 75vw"
                  className="relative aspect-portrait h-auto w-full rounded-control object-cover"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 text-body md:self-start">
            <p>
              Я допоможу стартапам і малому бізнесу без власного дизайнера пройти шлях від ідеї до готових екранів
              сайту чи застосунку у Figma — разом, крок за кроком.
            </p>
            <p>
              Мій принцип у роботі: не ускладнювати, а робити просто й зрозуміло. Тому починаю з аналізу конкурентів і
              приділяю йому особливу увагу: так видно, які рішення вже працюють і що варто зробити краще саме для вас.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
