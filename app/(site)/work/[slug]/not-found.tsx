import { PageTransition } from "@/src/animations/PageTransition";
import { Button } from "@/components/Button";
import { SectionShell } from "@/src/components/sections/SectionShell";

/** Невідома адреса кейсу або чернетка. */
export default function CaseNotFound() {
  return (
    <PageTransition>
      <main>
        <SectionShell
          id="not-found"
          title="Сторінку не знайдено"
          titleAs="h1"
          titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
          spacingClassName="pt-2 md:pt-4"
        >
          <div className="flex flex-col items-center gap-8 pt-8 text-center md:items-start md:text-left">
            <p className="text-body">Такого кейсу немає або він ще не опублікований.</p>
            <Button href="/work" variant="secondary" icon="arrow" className="max-md:h-15 max-md:w-full">
              Усі роботи
            </Button>
          </div>
        </SectionShell>
      </main>
    </PageTransition>
  );
}
