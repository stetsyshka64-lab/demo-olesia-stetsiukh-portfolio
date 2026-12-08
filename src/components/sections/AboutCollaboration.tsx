import { SectionShell } from "./SectionShell";

const steps = [
  {
    title: "Аналіз",
    text: "Розбираємося, що вам потрібно, а я досліджую конкурентів і шукаю вдалі рішення.",
  },
  {
    title: "Логіка",
    text: "Продумую структуру, шлях користувача й wireframes, а ви обираєте варіант, який найкраще підходить вашому бізнесу.",
  },
  {
    title: "Готові екрани",
    text: "Розробляю всі екрани, і ви отримуєте готовий макет у Figma.",
  },
];

/**
 * Секція «Як відбувається співпраця» сторінки «Про мене»: три кроки списком.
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
          {steps.map(({ title, text }) => (
            <li key={title} className="flex flex-col gap-3 border-t border-line-subtle pt-6">
              <h3 className="text-heading break-words">{title}</h3>
              <p className="text-body">{text}</p>
            </li>
          ))}
        </ol>
        <p className="text-body">Займаюся тільки дизайном, без верстки й запуску. Шукаю проєктну роботу на фрілансі.</p>
      </div>
    </SectionShell>
  );
}
