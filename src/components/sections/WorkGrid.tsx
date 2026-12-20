import { WorkCard } from "@/components/WorkCard";
import type { Work } from "@/src/content/work";

type WorkGridProps = {
  works: Work[];
  /** Рівень заголовка картки: `h2` на сторінці «Роботи», `h3` під заголовком секції. */
  titleAs?: "h2" | "h3";
  /** Перший ряд карток на першому екрані: обкладинки завантажити одразу. */
  eagerFirst?: boolean;
  /** Картки по черзі з'являються разом зі сторінкою (PageIntro). */
  intro?: boolean;
};

/** Сітка карток кейсів: 1 колонка на телефоні, 2 від 768 px, 3 від 1024 px. */
export function WorkGrid({ works, titleAs = "h3", eagerFirst = false, intro = false }: WorkGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {works.map((work, index) => (
        // grid: картка тягнеться на висоту ряду й росте при hover в обидва боки.
        <li key={work.slug} data-intro={intro ? "rise" : undefined} data-reveal={intro ? undefined : "card"} className="grid min-w-0">
          <WorkCard
            href={`/work/${work.slug}`}
            title={work.title}
            titleAs={titleAs}
            role={work.role}
            year={work.year ?? undefined}
            tags={work.tags}
            description={work.description}
            cover={work.cover ?? undefined}
            coverAlt={work.coverAlt}
            coverUnoptimized={work.cover?.unoptimized}
            coverLoading={eagerFirst && index < 3 ? "eager" : "lazy"}
          />
        </li>
      ))}
    </ul>
  );
}
