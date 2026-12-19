import { PageTransition } from "@/src/animations/PageTransition";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { PageIntro } from "@/src/animations/PageIntro";
import { CaseContent } from "@/src/components/sections/CaseContent";
import { SectionShell } from "@/src/components/sections/SectionShell";
import { WorkGrid } from "@/src/components/sections/WorkGrid";
import { pageMetadata } from "@/src/content/seo";
import { getPublishedWorks, getWorkContent, getWorks } from "@/src/content/work";

// Адреса кейсу відома лише з URL, тому сторінка не має оболонки для миттєвого переходу.
// Без Suspense невідома адреса й чернетка віддають справжній статус 404.
export const instant = false;

export async function generateStaticParams() {
  const works = await getPublishedWorks();
  // Cache Components не приймає порожній список. Адреса-заглушка не може бути адресою кейсу
  // (підкреслення заборонене в адмінці) і показує «не знайдено».
  return works.length > 0 ? works.map(({ slug }) => ({ slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = (await getWorks()).find((item) => item.slug === slug);
  if (!work) {
    return pageMetadata({ title: "Сторінку не знайдено — Олеся Стецюх", description: "Такої сторінки немає." });
  }

  const { ogImage } = work;
  return pageMetadata({
    title: `${work.title} — Олеся Стецюх`,
    description: work.description,
    image: ogImage ? { url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: work.title } : undefined,
  });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const works = await getWorks();
  const work = works.find((item) => item.slug === slug);
  const content = work ? await getWorkContent(slug) : null;
  // Поза превʼю чернетки в списку немає, тому й за прямою адресою вона не відкривається.
  if (!work) notFound();

  const meta = [work.role, work.year].filter(Boolean).join(" · ");
  const others = works.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <PageTransition>
      <main>
        <PageIntro key={slug}>
          <SectionShell
            id="case"
            title={work.title}
            titleAs="h1"
            titleIntro="rise"
            titleClassName="text-title-mobile md:text-title-tablet lg:text-title break-words hyphens-auto"
            spacingClassName="pt-2 md:pt-4"
          >
            <div data-intro="rise" className="flex flex-col items-center gap-4 pt-4 text-center md:items-start md:text-left">
              {meta && <p className="text-caption text-ink-muted">{meta}</p>}
              {work.tags.length > 0 && (
                <ul aria-label="Теги" className="flex flex-wrap justify-center gap-2 md:justify-start">
                  {work.tags.map((tag, index) => (
                    <li key={index} className="border border-line-subtle px-2 text-caption rounded-control">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {/* Від lg текст займає дві колонки з трьох, щоб рядки не були задовгими */}
            <div className="grid grid-cols-1 pt-8 lg:grid-cols-3">
              <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
                <p data-intro="rise" className="break-words text-lead-mobile md:text-lead">{work.description}</p>
                {content && <CaseContent content={content} />}
              </div>
            </div>
          </SectionShell>
        </PageIntro>

        <SectionShell
          id="other-works"
          title="Інші роботи"
          titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
        >
          <div className="flex flex-col gap-8 pt-8">
            {others.length > 0 ? (
              <WorkGrid works={others} />
            ) : (
              <p data-reveal="rise" className="text-center text-body md:text-left">Інші кейси з’являться пізніше.</p>
            )}
            <div data-reveal="rise" className="flex justify-center md:justify-start">
              <Button href="/work" variant="secondary" icon="arrow" className="max-md:h-15 max-md:w-full">
                Усі роботи
              </Button>
            </div>
          </div>
        </SectionShell>
      </main>
    </PageTransition>
  );
}
