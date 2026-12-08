import { Button } from "@/components/Button";
import { SectionShell } from "./SectionShell";

/**
 * Секція 5 «Про мене»: коротко про дизайнерку й кнопка на /about.
 * До 767 px по центру з кнопкою на всю ширину, від md ліворуч, кнопка за вмістом.
 */
export function About() {
  return (
    <SectionShell id="about" title="Про мене" titleClassName="text-title-mobile md:text-title-tablet lg:text-title">
      <div className="flex flex-col items-center gap-8 pt-8 text-center md:items-start md:text-left">
        <p className="text-body">
          Я Олеся, UI/UX-дизайнерка-початківець: створюю в Figma дизайн лендингів, вебсайтів і мобільних застосунків.
          Мій принцип у роботі: не ускладнювати, а робити просто й зрозуміло.
        </p>
        <Button href="/about" variant="secondary" icon="arrow" className="max-md:h-15 max-md:w-full">
          Більше про мене
        </Button>
      </div>
    </SectionShell>
  );
}
