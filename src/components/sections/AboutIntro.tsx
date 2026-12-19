import Image from "next/image";
import { caveat } from "@/app/fonts";
import portrait from "@/assets/about-portrait.jpg";
import { ContactsCircle } from "./ContactsCircle";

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
              {/* Полароїдна рамка з широким нижнім полем; трохи нахилена (разовий декор) */}
              {/* Від 496 (narrow) до 767 px рамка на 15% вужча і стоїть по центру */}
              <div className="rotate-2 rounded-control border border-line-subtle bg-canvas px-4 pt-4 pb-2 drop-shadow-lg drop-shadow-ink/20 narrow:max-md:mx-auto narrow:max-md:w-17/20">
                <Image
                  src={portrait}
                  alt="Олеся Стецюх усміхається в сонцезахисних окулярах на літньому лузі"
                  preload
                  sizes="(min-width: 1280px) 460px, (min-width: 768px) 45vw, 75vw"
                  className="aspect-portrait h-auto w-full rounded-control object-cover"
                />
                {/* Напис від руки й намальоване сердечко на нижньому полі */}
                <p lang="en" className="flex items-center justify-center gap-3 pt-2 text-ink">
                  <span className={`${caveat.className} text-title md:text-display-tablet`}>Hello</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8 -rotate-6 text-accent"
                  >
                    <path d="M16 27C9 22 3 17 4 11C5 5 13 4 16 11C18 4 27 4 28 10C29 17 22 23 14 29" />
                  </svg>
                </p>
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
