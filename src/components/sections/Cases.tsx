import { Button } from "@/components/Button";
import { getPublishedWorks } from "@/src/content/work";
import { SectionShell } from "./SectionShell";
import { WorkGrid } from "./WorkGrid";

/** Секція 4 «Роботи»: перші три опубліковані кейси за полем порядку й кнопка на /work. */
export async function Cases() {
  const works = (await getPublishedWorks()).slice(0, 3);

  return (
    <SectionShell id="cases" title="Роботи" titleClassName="text-title-mobile md:text-title-tablet lg:text-title">
      <div className="flex flex-col gap-8 pt-8">
        {works.length > 0 ? (
          <WorkGrid works={works} />
        ) : (
          <p className="text-center text-body md:text-left">Кейси з’являться пізніше.</p>
        )}
        <div className="flex justify-center md:justify-start">
          <Button href="/work" variant="secondary" icon="arrow" className="max-md:h-15 max-md:w-full">
            Усі роботи
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}
