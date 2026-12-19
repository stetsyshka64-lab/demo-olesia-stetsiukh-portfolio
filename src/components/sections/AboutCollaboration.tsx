import Image from "next/image";
import step1 from "@/assets/contacts-step-01-3d.png";
import step2 from "@/assets/contacts-step-02-3d.png";
import step3 from "@/assets/contacts-step-03-3d.png";
import { AboutNote } from "./AboutNote";
import { SectionShell } from "./SectionShell";

const steps = [
  {
    number: step1,
    title: "Аналіз",
    text: "Розбираємося, що вам потрібно, а я досліджую конкурентів і шукаю вдалі рішення.",
  },
  {
    number: step2,
    title: "Логіка",
    text: "Продумую структуру, шлях користувача й wireframes, а ви обираєте варіант, який найкраще підходить вашому бізнесу.",
  },
  {
    number: step3,
    title: "Готові екрани",
    text: "Розробляю всі екрани, і ви отримуєте готовий макет у Figma.",
  },
];

/**
 * Секція «Як відбувається співпраця» сторінки «Про мене»: три кроки списком,
 * у кожного 3D-номер в одному ряду з назвою; під кроками рожева плашка.
 * До 767 px одна колонка по центру, від md три колонки ліворуч.
 */
export function AboutCollaboration() {
  return (
    <SectionShell
      id="collaboration"
      title="Як відбувається співпраця"
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
    >
      <div className="flex flex-col gap-8 pt-8 text-center md:text-left">
        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {steps.map(({ number, title, text }) => (
            <li key={title} data-reveal="rise" className="flex flex-col gap-3">
              {/* До 767 px рядки однакової ширини по центру, тому номери стоять один під одним */}
              <div className="mx-auto flex w-64 items-center gap-3 md:mx-0 md:w-auto">
                {/* Номер на картинці для очей; читач екрана бере його зі списку ol. */}
                <Image
                  src={number}
                  alt=""
                  sizes="64px"
                  className="h-auto w-16 shrink-0 drop-shadow-lg drop-shadow-ink/20"
                />
                <h3 className="text-heading">{title}</h3>
              </div>
              <p className="text-body">{text}</p>
            </li>
          ))}
        </ol>
        <AboutNote>Займаюся тільки дизайном, без верстки й запуску. Шукаю проєктну роботу на фрілансі.</AboutNote>
      </div>
    </SectionShell>
  );
}
