import { SectionShell } from "./SectionShell";

const projects = [
  {
    title: "Застосунок для обміну речами між студентами",
    text: "Пройшла повний цикл: спроєктувала онбординг, реєстрацію, відновлення пароля й обробку помилок та намалювала UI-екрани.",
  },
  {
    title: "Сервіс пошуку та бронювання майстер-класів",
    text: "Продумала весь шлях користувача й у мінімалістичному стилі зробила wireframes та UI-екрани.",
  },
  {
    title: "Редизайн наявного інтерфейсу",
    text: "Проаналізувала поточний дизайн, виправила проблеми зручності, побудувала новий user flow і деталізовані UI-екрани.",
  },
  {
    title: "Лендинг для приватного психолога",
    text: "Дослідила конкурентів, склала wireframes і розробила UI.",
  },
];

/**
 * Секція «Досвід» сторінки «Про мене»: вступ і чотири навчальні проєкти, не клікабельні.
 * До 767 px одна колонка по центру, від md дві колонки ліворуч.
 */
export function AboutExperience() {
  return (
    <SectionShell id="experience" title="Досвід" titleClassName="text-title-mobile md:text-title-tablet lg:text-title">
      <div className="flex flex-col gap-8 pt-8 text-center md:text-left">
        <p className="text-body">
          Я навчалася дизайну на курсі GoIT. Усі чотири проєкти нижче — навчальні, і в кожному я пройшла шлях від
          вивчення задачі до готових екранів.
        </p>
        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map(({ title, text }) => (
            <li key={title} className="flex flex-col gap-3 border-t border-line-subtle pt-6">
              <h3 className="text-heading break-words">{title}</h3>
              <p className="text-body">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
