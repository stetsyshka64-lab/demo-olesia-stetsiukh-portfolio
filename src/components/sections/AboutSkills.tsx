import Image from "next/image";
import figma from "@/assets/icon-figma.svg";
import palette from "@/assets/icon-palette.svg";
import research from "@/assets/icon-research.svg";
import structure from "@/assets/icon-structure.svg";
import { SectionShell } from "./SectionShell";

const groups = [
  {
    icon: research,
    title: "Дослідження",
    skills: [
      { name: "Аналіз конкурентів", benefit: "видно, які рішення вже працюють і що зробити краще" },
      { name: "User flow і CJM", benefit: "ясно, яким шляхом іде користувач" },
    ],
  },
  {
    icon: structure,
    title: "Логіка та структура",
    skills: [
      { name: "Wireframes у FigJam", benefit: "ви обираєте варіант ще до того, як почнеться візуал" },
      {
        name: "Онбординг, реєстрація, відновлення пароля, обробка помилок",
        benefit: "сценарії, де користувач не губиться",
      },
      { name: "UX-копірайтинг", benefit: "зрозумілі підписи й повідомлення" },
    ],
  },
  {
    icon: palette,
    title: "Візуальний дизайн",
    skills: [
      { name: "UI-екрани в мінімалістичному стилі", benefit: "чисто й без зайвого" },
      { name: "Адаптивний дизайн", benefit: "зручно на телефоні, планшеті й десктопі" },
      { name: "Прототип і готовий макет у Figma", benefit: "екрани можна пройти ще до розробки" },
      { name: "Design system", benefit: "єдині компоненти й стилі" },
    ],
  },
];

/**
 * Секція «Чим можу допомогти» (навички) сторінки «Про мене»: вступ і три групи навичок картками,
 * у кожної навички — користь для клієнта. На правому верхньому куті картки кругла іконка.
 * До 1023 px одна колонка, від lg три.
 */
export function AboutSkills() {
  return (
    <SectionShell id="skills" title="Чим можу допомогти" titleClassName="text-title-mobile md:text-title-tablet lg:text-title">
      <div className="flex flex-col gap-8 pt-4 text-center md:text-left">
        <p data-reveal="rise" className="text-body text-ink-muted">
          Те, що ви отримаєте від мене в роботі: від дослідження до готового макета й системи, яку легко розвивати далі.
        </p>
        <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {groups.map(({ icon, title, skills }) => (
            // Над карткою 32 px під іконку, яка виступає за її край.
            <li key={title} data-reveal="rise" className="flex flex-col pt-8">
              <div className="relative flex flex-1 flex-col gap-4 rounded-control border border-line-subtle bg-canvas px-6 pt-8 pb-6">
                {/* Коло 64 px: радіус card більший за половину сторони */}
                <div className="absolute top-0 right-4 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-card bg-surface">
                  <Image src={icon} alt="" />
                </div>
                <h3 className="pt-2 text-heading">{title}</h3>
                <ul className="flex flex-col gap-4 text-body">
                  {skills.map(({ name, benefit }) => (
                    <li key={name}>
                      <p>{name}</p>
                      <p className="text-ink-muted">{benefit}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <div data-reveal="rise" className="flex flex-col items-center gap-3 rounded-control bg-surface p-4 md:flex-row">
          <Image src={figma} alt="" className="shrink-0" />
          <p className="text-body">Працюю у Figma, wireframes і схеми роблю у FigJam, макет передаю готовим.</p>
        </div>
      </div>
    </SectionShell>
  );
}
