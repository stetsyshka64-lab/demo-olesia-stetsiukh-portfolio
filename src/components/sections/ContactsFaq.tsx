import Image from "next/image";
import exclamation from "@/assets/contacts-exclamation-3d.png";
import question from "@/assets/contacts-question-3d.png";
import { Accordion } from "@/components/Accordion";
import { ContactsCircle } from "./ContactsCircle";
import { SectionShell } from "./SectionShell";

const items = [
  {
    question: "Чи потрібне готове технічне завдання?",
    answer: "Ні. Усі деталі будемо обговорювати в процесі роботи.",
  },
  {
    question: "З чого починається робота?",
    answer:
      "Після отримання вашої заявки я зв'яжуся з вами, і ми обговоримо, що саме вам потрібно, які у вас є вподобання й побажання.",
  },
  {
    question: "Чи робите ви верстку та розробку?",
    answer: "Ні, я займаюся тільки дизайном.",
  },
  {
    question: "Що я отримаю в результаті?",
    answer: "Готові екрани сайту чи застосунку у Figma.",
  },
  {
    question: "Чи берете ви проєктну роботу, чи фултайм?",
    answer: "Я шукаю проєктну роботу на фрілансі, а не фултайм.",
  },
];

/** Декоративні 3D-знаки. Класи задають, на яких ширинах і де вони стоять. */
function Signs({ className }: { className: string }) {
  const image = "h-32 w-auto rotate-12 drop-shadow-lg drop-shadow-ink/20 lg:h-44";

  return (
    <div data-reveal="rise" aria-hidden="true" className={`items-start justify-center gap-6 ${className}`}>
      <Image src={question} alt="" sizes="128px" className={image} />
      <Image src={exclamation} alt="" sizes="96px" className={image} />
    </div>
  );
}

/**
 * Блок «Часті питання» сторінки «Контакти»: акордеон і 3D-знаки «?» та «!».
 * Знаки: на телефоні над акордеоном, від md в одному ряду із заголовком, від lg праворуч від акордеона.
 */
export function ContactsFaq() {
  return (
    <SectionShell
      id="faq"
      title="Часті питання"
      decor={<ContactsCircle className="left-1/2" />}
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
      titleAside={<Signs className="hidden md:flex lg:hidden" />}
    >
      <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-3">
        <Signs className="flex md:hidden lg:order-last lg:flex lg:pt-8" />
        <div className="min-w-0 lg:col-span-2">
          <Accordion items={items} />
        </div>
      </div>
    </SectionShell>
  );
}
