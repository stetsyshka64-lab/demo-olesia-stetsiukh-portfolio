import { Button } from "@/components/Button";
import { ContactsCircle } from "./ContactsCircle";
import { SectionShell } from "./SectionShell";

/**
 * Заклик наприкінці сторінки «Про мене» з кнопкою на /contacts.
 * До 767 px по центру з кнопкою на всю ширину, від md ліворуч, кнопка за вмістом.
 */
export function AboutCta() {
  return (
    <SectionShell
      id="cta"
      title="Маєте ідею сайту чи застосунку?"
      decor={<ContactsCircle className="left-1/2" />}
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
    >
      <div className="flex flex-col items-center gap-8 pt-8 text-center md:items-start md:text-left">
        <p data-reveal="rise" className="text-body">
          Розкажіть про неї, навіть якщо поки це лише кілька думок. Відповідаю протягом одного робочого дня.
        </p>
        <div data-reveal="rise" className="flex flex-col max-md:w-full">
          <Button href="/contacts" icon="arrow" className="max-md:h-15 max-md:w-full">
            Обговорити проєкт
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}
