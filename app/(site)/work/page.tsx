import { PageTransition } from "@/src/animations/PageTransition";
import { PageIntro } from "@/src/animations/PageIntro";
import { SectionShell } from "@/src/components/sections/SectionShell";
import { WorkGrid } from "@/src/components/sections/WorkGrid";
import { pageMetadata } from "@/src/content/seo";
import { getWorks } from "@/src/content/work";

export const metadata = pageMetadata({
  title: "Роботи — Олеся Стецюх",
  description: "Кейси UI/UX-дизайнерки Олесі Стецюх.",
});

export default async function WorkPage() {
  const works = await getWorks();

  return (
    <PageTransition>
      <main>
        {/* Зверху не pt-section, а як на «Контактах»: разом із нижнім полем шапки 24 px, від md 32 px. */}
        <PageIntro>
          <SectionShell
            id="work"
            title="Роботи"
            titleAs="h1"
            titleIntro="rise"
            titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
            spacingClassName="pt-2 md:pt-4"
          >
            <div className="pt-8">
              {works.length > 0 ? (
                <WorkGrid works={works} titleAs="h2" eagerFirst intro />
              ) : (
                <p data-intro="rise" className="text-center text-body md:text-left">
                  Кейси з’являться пізніше.
                </p>
              )}
            </div>
          </SectionShell>
        </PageIntro>
      </main>
    </PageTransition>
  );
}
