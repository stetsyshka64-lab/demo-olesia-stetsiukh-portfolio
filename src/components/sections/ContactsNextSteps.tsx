import Image from "next/image";
import step1 from "@/assets/contacts-step-01-3d.png";
import step2 from "@/assets/contacts-step-02-3d.png";
import step3 from "@/assets/contacts-step-03-3d.png";
import { ContactsCircle } from "./ContactsCircle";
import { SectionShell } from "./SectionShell";

const steps = [
  { number: step1, text: "Я зв'яжуся з вами у зручний вам спосіб (лист, месенджер чи дзвінок)." },
  { number: step2, text: "Розмова ні до чого не зобов'язує, тому не варто хвилюватись." },
  { number: step3, text: "Якщо вас усе влаштовує, то домовимось про подальшу комунікацію." },
];

/**
 * Блок сторінки «Контакти» під формою: три кроки після листа з 3D-номерами.
 * До 767 px номер над текстом по центру, від md поруч із ним, від lg три кроки в ряд.
 */
export function ContactsNextSteps() {
  return (
    <SectionShell
      id="next-steps"
      title="Після того, як прийде ваш лист"
      decor={<ContactsCircle className="-left-1/3 md:left-0 md:-translate-x-1/3" />}
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
    >
      <div className="pt-8">
        <ol className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {steps.map(({ number, text }) => (
            <li
              key={text}
              data-reveal="rise"
              className="relative flex flex-col items-center gap-4 pt-6 text-center md:flex-row md:gap-8 md:text-left lg:flex-col lg:items-start lg:gap-6"
            >
              <span data-reveal="line" aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line-subtle" />
              {/* Номер на картинці для очей; читач екрана бере його зі списку ol. */}
              <Image
                src={number}
                alt=""
                sizes="128px"
                className="h-auto w-32 shrink-0 drop-shadow-lg drop-shadow-ink/20"
              />
              <p className="text-lead-mobile xl:text-lead">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}
