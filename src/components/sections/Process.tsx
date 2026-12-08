import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import softCircle from "@/assets/hero-circle-soft.svg";
import softCircleMobile from "@/assets/hero-circle-soft-mobile.svg";
import softCircleTablet from "@/assets/hero-circle-soft-tablet.svg";
import arrow1 from "@/assets/process-arrow-1.svg";
import arrow1Mobile from "@/assets/process-arrow-1-mobile.svg";
import arrow1Tablet from "@/assets/process-arrow-1-tablet.svg";
import arrow2 from "@/assets/process-arrow-2.svg";
import arrow2Mobile from "@/assets/process-arrow-2-mobile.svg";
import arrow2Tablet from "@/assets/process-arrow-2-tablet.svg";
import badge from "@/assets/process-badge.svg";
import flow from "@/assets/process-flow-3d.png";
import monitor from "@/assets/process-monitor-3d.png";
import phone from "@/assets/process-phone-3d.png";
import { SectionShell } from "./SectionShell";

type Arrow = {
  tablet: StaticImageData;
  desktop: StaticImageData;
  mobile: StaticImageData;
  /** Місце пунктирної лінії на телефоні, відносно кроку, до якого вона веде. */
  mobileClassName: string;
  mobileOffsets: string[];
  /** Місце лінії від md: колонка між кроками й відступи зверху. */
  column: string;
  offsets: string[];
};

type Step = {
  text: string;
  icon: StaticImageData;
  tilt: string;
  /** Місце кроку в сітці: на телефоні зигзаг у дві колонки, від md три кроки в ряд. */
  place: string;
  /** Відступи зверху, які опускають крок. Кожен рядок — одна вкладена обгортка. */
  offsets: string[];
  /** Лінія від попереднього кроку. */
  arrow?: Arrow;
};

const steps: Step[] = [
  {
    text: "Детальний аналіз конкурентів і пошук вдалих рішень",
    icon: monitor,
    tilt: "-rotate-6",
    place: "col-start-1 row-start-1 md:col-span-2",
    offsets: ["md:pt-6 xl:pt-8"],
  },
  {
    text: "Вибір найкращого варіанту для вашого бізнесу",
    icon: flow,
    tilt: "rotate-6",
    place: "col-start-2 row-span-2 row-start-1 md:col-span-2 md:col-start-4 md:row-span-1",
    offsets: ["pt-8 md:pt-6 xl:pt-8", "pt-8 md:pt-6 xl:pt-8", "pt-8 md:pt-6 xl:pt-8"],
    arrow: {
      mobile: arrow1Mobile,
      tablet: arrow1Tablet,
      desktop: arrow1,
      mobileClassName: "left-0 -ml-6",
      mobileOffsets: ["pt-6", "pt-6"],
      column: "col-start-3",
      offsets: ["pt-8", "pt-8", "pt-4 xl:pt-8", "xl:pt-4"],
    },
  },
  {
    text: "Розробка усіх екранів та готовий макет",
    icon: phone,
    tilt: "-rotate-3",
    place: "col-start-1 row-start-2 md:col-span-2 md:col-start-7 md:row-start-1",
    offsets: ["pt-8 md:pt-0", "pt-8 md:pt-0"],
    arrow: {
      mobile: arrow2Mobile,
      tablet: arrow2Tablet,
      desktop: arrow2,
      mobileClassName: "left-full -ml-6",
      mobileOffsets: ["pt-8", "pt-8", "pt-8"],
      column: "col-start-6",
      offsets: ["pt-8", "pt-6 xl:pt-8"],
    },
  },
];

/** Обгортає вміст у вкладені відступи: так складаємо великі значення з дозволених кроків. */
function Offset({ pads, children }: { pads: string[]; children: ReactNode }) {
  return pads.reduceRight((content, className) => <div className={className}>{content}</div>, children);
}

/** Секція 3 «Процес роботи»: три кроки з 3D-іконками зигзагом, з’єднані пунктирними лініями. */
export function Process() {
  return (
    <SectionShell
      id="process"
      title="Процес роботи"
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
      decor={
        <>
          {/*
            Великі рожеві кола з кадрів 375, 768 і 1440. Ширина й лівий край — частки ширини сторінки,
            зсув по вертикалі — частка самого кола, тому від верху секції все росте разом із шириною.
          */}
          <Image
            src={softCircleMobile}
            alt=""
            className="absolute top-0 -left-17/375 w-98/75 max-w-lg translate-y-7/24 narrow:hidden"
          />
          {/*
            Від lg коло лишається 760 px, а видима його частина така сама, як на 768.
            Праві кола від md трохи нижчі, ніж у кадрах, а від xl ще й не ширші за 1152 px:
            інакше вони торкаються правого кола героя або перетинаються з ним.
            Ліве коло від xl стоїть вище, ніж у кадрі, щоб не перетинатися з колом під кнопкою «Про мене».
          */}
          <Image
            src={softCircleTablet}
            alt=""
            className="absolute top-0 left-577/768 hidden w-95/96 max-w-none -translate-y-3/8 md:block lg:left-833/1024 lg:w-95/128 xl:hidden"
          />
          <Image
            src={softCircleTablet}
            alt=""
            className="absolute top-0 -left-77/192 hidden w-95/96 max-w-3xl -translate-y-3/20 md:block lg:-left-77/256 lg:w-95/128 xl:hidden"
          />
          <Image
            src={softCircle}
            alt=""
            className="absolute top-0 left-19/30 hidden w-803/1440 max-w-6xl -translate-y-1/4 xl:block"
          />
          <Image
            src={softCircle}
            alt=""
            className="absolute top-0 -left-35/144 hidden w-803/1440 max-w-3xl -translate-y-1/12 xl:block"
          />
        </>
      }
    >
      <div className="pt-8 md:pt-6">
        <div className="md:pt-6">
          {/* На телефоні ширина обмежена, щоб лінії не відходили від кроків. */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            {/* Лінії від md: окремий шар у тій самій сітці з восьми колонок. */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:grid md:grid-cols-8">
              {steps.map(
                ({ arrow }) =>
                  arrow && (
                    <div key={arrow.column} className={`row-start-1 ${arrow.column}`}>
                      <Offset pads={arrow.offsets}>
                        <Image src={arrow.tablet} alt="" className="mx-auto xl:hidden" />
                        <div className="hidden xl:-mx-8 xl:block">
                          <Image src={arrow.desktop} alt="" className="h-auto w-full" />
                        </div>
                      </Offset>
                    </div>
                  ),
              )}
            </div>

            <ol className="grid grid-cols-2 items-start md:grid-cols-8">
              {steps.map((step, index) => (
                <li key={step.text} className={`relative ${step.place}`}>
                  {step.arrow && (
                    <div aria-hidden className={`pointer-events-none absolute top-0 md:hidden ${step.arrow.mobileClassName}`}>
                      <Offset pads={step.arrow.mobileOffsets}>
                        <Image src={step.arrow.mobile} alt="" className="max-w-none" />
                      </Offset>
                    </div>
                  )}
                  <Offset pads={step.offsets}>
                    <div className="flex flex-col items-center gap-2 px-2 text-center xl:gap-4">
                      <div className="relative size-28 md:size-32 lg:size-36 xl:size-44">
                        <div className="absolute inset-0 p-2 xl:p-3">
                          <Image
                            src={step.icon}
                            alt=""
                            sizes="(min-width: 1280px) 160px, 128px"
                            className={`size-full drop-shadow-lg drop-shadow-ink/20 ${step.tilt}`}
                          />
                        </div>
                        {/* Номер кроку для очей; читач екрана бере його зі списку ol. */}
                        <span aria-hidden className="absolute top-0 left-0 size-8">
                          <Image src={badge} alt="" className="size-full" />
                          <span className="absolute inset-0 flex items-center justify-center text-lead-mobile text-on-accent">
                            {index + 1}
                          </span>
                        </span>
                      </div>
                      <p className="text-lead-mobile xl:text-lead">{step.text}</p>
                    </div>
                  </Offset>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
