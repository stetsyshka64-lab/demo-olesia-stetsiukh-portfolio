import Image from "next/image";
import armchair from "@/assets/about-armchair-3d.png";
import calendar from "@/assets/about-calendar-3d.png";
import exchange from "@/assets/about-exchange-3d.png";
import redesign from "@/assets/about-redesign-3d.png";
import { NotebookSheet } from "./NotebookSheet";
import { SectionShell } from "./SectionShell";

// Нахил іконки в кожного листка свій, як на картках «Для кого я працюю».
const projects = [
  {
    icon: exchange,
    iconTilt: "-rotate-6",
    title: "Застосунок для обміну речами між студентами",
    text: "Пройшла повний цикл: спроєктувала онбординг, реєстрацію, відновлення пароля й обробку помилок та намалювала UI-екрани.",
  },
  {
    icon: calendar,
    iconTilt: "rotate-8",
    title: "Сервіс пошуку та бронювання майстер-класів",
    text: "Продумала весь шлях користувача й у мінімалістичному стилі зробила wireframes та UI-екрани.",
  },
  {
    icon: redesign,
    iconTilt: "rotate-6",
    title: "Редизайн наявного інтерфейсу",
    text: "Проаналізувала поточний дизайн, виправила проблеми зручності, побудувала новий user flow і деталізовані UI-екрани.",
  },
  {
    icon: armchair,
    iconTilt: "-rotate-3",
    title: "Лендинг для приватного психолога",
    text: "Дослідила конкурентів, склала wireframes і розробила UI.",
  },
];

/**
 * Секція «Досвід» сторінки «Про мене»: вступ і чотири навчальні проєкти, не клікабельні.
 * Кожен проєкт — листок із блокнота з 3D-іконкою на правому верхньому куті.
 * До 767 px одна колонка по центру, від md дві колонки ліворуч.
 */
export function AboutExperience() {
  return (
    // Від md відстань до знайомства менша за pt-section, щоб перший екран був заповненішим.
    <SectionShell
      id="experience"
      title="Досвід"
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
      spacingClassName="pt-section md:mt-8 md:pt-8"
    >
      <div className="flex flex-col gap-8 pt-8 text-center md:text-left">
        <p data-reveal="rise" className="text-body">
          Я навчалася дизайну на курсі GoIT. Усі чотири проєкти нижче — навчальні, і в кожному я пройшла шлях від
          вивчення задачі до готових екранів.
        </p>
        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map(({ icon, iconTilt, title, text }) => (
            // Над листком 32 px під іконку, яка виступає за його край.
            <li key={title} data-reveal="rise" className="flex flex-col pt-8">
              <div className="relative flex-1 pt-8 pr-6 pb-8 pl-8">
                <NotebookSheet />
                <Image
                  src={icon}
                  alt=""
                  sizes="96px"
                  className={`absolute top-0 right-0 h-auto w-24 -translate-y-1/2 drop-shadow-lg drop-shadow-ink/20 ${iconTilt}`}
                />
                {/* Відступ під нижню половину іконки: разом із полем листка 56 px */}
                <div className="relative flex flex-col gap-3 pt-6">
                  <h3 className="text-heading break-words">{title}</h3>
                  <p className="text-body">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
