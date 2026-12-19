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
        <ContactsCircle className="-left-1/3 -translate-y-1/4 md:left-0 md:-translate-x-1/3" />
      </div>
      <div className="lg:px-8">
        <div className="mx-auto grid w-full max-w-page grid-cols-1 gap-6 text-center md:grid-cols-2 md:gap-x-8 md:text-left">
          <div className="flex flex-col gap-4 md:self-end">
            <p data-intro="lines" className="text-caption uppercase md:text-body">UI/UX-дизайнерка · Figma</p>
            <h1 id="intro-title" data-intro="lines" className="text-title-mobile md:text-title-tablet lg:text-title">
              Олеся Стецюх
            </h1>
          </div>
          {/* На телефоні поля навколо фото по 32 px; від 768 px ширину задає сама рамка */}
          <div data-intro="fade" className="px-8 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center md:px-0 md:pt-4">
            <div data-parallax>
              {/* Полароїдна рамка з широким нижнім полем; трохи нахилена (разовий декор) */}
              {/* Стоїть по центру: від 496 (narrow) до 767 px на 15% вужча, від 768 px 6/7 колонки, але не ширше за 57.8% висоти екрана */}
              <div className="rotate-2 rounded-control border border-line-subtle bg-canvas px-4 pt-4 pb-2 drop-shadow-lg drop-shadow-ink/20 narrow:max-md:mx-auto narrow:max-md:w-17/20 md:mx-auto md:w-6/7 md:max-w-portrait">
                <Image
                  src={portrait}
                  alt="Олеся Стецюх усміхається в сонцезахисних окулярах на літньому лузі"
                  preload
                  sizes="(min-width: 768px) min(39vw, 58vh), 75vw"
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
            <p data-intro="lines">
              Я допоможу стартапам і малому бізнесу без власного дизайнера пройти шлях від ідеї до готових екранів
              сайту чи застосунку у Figma — разом, крок за кроком.
            </p>
            <p data-intro="lines">
              Мій принцип у роботі: не ускладнювати, а робити просто й зрозуміло. Тому починаю з аналізу конкурентів і
              приділяю йому особливу увагу: так видно, які рішення вже працюють і що варто зробити краще саме для вас.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
