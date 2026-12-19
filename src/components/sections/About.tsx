import Image from "next/image";
import softCircle from "@/assets/hero-circle-soft.svg";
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
        <p data-reveal="rise" className="text-body">
          Я Олеся, UI/UX-дизайнерка-початківець: створюю в Figma дизайн лендингів, вебсайтів і мобільних застосунків.
          Мій принцип у роботі: не ускладнювати, а робити просто й зрозуміло.
        </p>
        {/* Коло прив'язане до кнопки, тому на будь-якій ширині вона стоїть на рожевому (разовий декор) */}
        <div className="relative max-md:w-full">
          <Image
            src={softCircle}
            alt=""
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-4/3 max-w-none -translate-1/2 md:w-lg"
          />
          <div data-reveal="rise" className="flex flex-col">
            <Button href="/about" variant="secondary" icon="arrow" className="max-md:h-15 max-md:w-full">
              Більше про мене
            </Button>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
