import Image, { type StaticImageData } from "next/image";
import softCircle from "@/assets/hero-circle-soft.svg";
import softCircleMobile from "@/assets/hero-circle-soft-mobile.svg";
import softCircleTablet from "@/assets/hero-circle-soft-tablet.svg";
import analysis from "@/assets/process-analysis-3d.png";
import concept from "@/assets/process-concept-3d.png";
import mockup from "@/assets/process-mockup-3d.png";
import { SectionShell } from "./SectionShell";

type Step = {
  title: string;
  text: string;
  icon: StaticImageData;
};

const steps: Step[] = [
  { title: "Аналіз", text: "Детально вивчаю конкурентів і шукаю вдалі рішення", icon: analysis },
  { title: "Концепція", text: "Обираємо найкращий варіант для вашого бізнесу", icon: concept },
  { title: "Макет", text: "Проєктую всі екрани та передаю готовий макет", icon: mockup },
];

/** Секція 3 «Процес роботи»: три картки кроків із номером, 3D-іконкою, назвою й поясненням. */
export function Process() {
  return (
    <SectionShell
      id="process"
      title="Процес роботи"
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
      decor={
        <>
          {/*
            Велике рожеве коло праворуч угорі. Ширина й лівий край — частки ширини сторінки,
            зсув по вертикалі — частка самого кола, тому від верху секції все росте разом із шириною.
            Від lg коло лишається 760 px, а видима його частина така сама, як на 768.
            Від md воно трохи нижче, ніж у кадрах, а від xl ще й не ширше за 1152 px:
            інакше торкається правого кола героя або перетинається з ним.
          */}
          <Image
            src={softCircleMobile}
            alt=""
            className="absolute top-0 left-11/20 w-98/75 max-w-lg -translate-y-1/10 narrow:hidden"
          />
          <Image
            src={softCircleTablet}
            alt=""
            className="absolute top-0 left-577/768 hidden w-95/96 max-w-none -translate-y-3/8 md:block lg:left-833/1024 lg:w-95/128 xl:hidden"
          />
          <Image
            src={softCircle}
            alt=""
            className="absolute top-0 left-19/30 hidden w-803/1440 max-w-6xl -translate-y-1/4 xl:block"
          />
        </>
      }
    >
      <div className="pt-6">
        <div className="pt-6">
          <ol className="mx-auto grid w-full max-w-sm gap-4 md:max-w-none md:grid-cols-3 lg:gap-6 xl:gap-8">
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-reveal="rise"
                className="flex flex-col rounded-card border border-line-subtle bg-canvas p-6 md:p-4 lg:p-6 xl:p-8"
              >
                {/* Номер кроку для очей; читач екрана бере його зі списку ol. */}
                <span aria-hidden className="text-lead-mobile text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Image
                  src={step.icon}
                  alt=""
                  sizes="(min-width: 1280px) 224px, (min-width: 1024px) 192px, (min-width: 768px) 160px, 192px"
                  className="size-48 self-center drop-shadow-lg drop-shadow-ink/20 md:size-40 lg:size-48 xl:size-56"
                />
                <div className="flex flex-col gap-2 pt-6">
                  <h3 className="text-title-mobile">{step.title}</h3>
                  <p className="text-caption text-ink-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionShell>
  );
}
