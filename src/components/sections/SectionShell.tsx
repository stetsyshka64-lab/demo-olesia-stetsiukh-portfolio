import type { ReactNode } from "react";

type SectionShellProps = {
  /** Якір секції з docs/homepage.md. */
  id: string;
  /** Заголовок секції. */
  title: string;
  /** Рівень заголовка: `h1`, якщо це головний заголовок окремої сторінки. */
  titleAs?: "h1" | "h2";
  /** Елемент праворуч від заголовка в одному ряду з ним (ряд від md). */
  titleAside?: ReactNode;
  /** Додаткові класи зовнішнього елемента. */
  className?: string;
  /** Класи розміру заголовка. */
  titleClassName?: string;
  /** Заголовок бере участь у появі сторінки (PageIntro). */
  titleIntro?: "rise";
  /** Класи відстані зверху. */
  spacingClassName?: string;
  /** Декор позаду вмісту: позиціонується від самої секції. */
  decor?: ReactNode;
  /** Вміст під заголовком. */
  children?: ReactNode;
};

/**
 * Спільна обгортка секцій сторінок: бокові поля 16 px, від md 32 px, від lg 64 px (два по 32),
 * ширина контенту max-w-page, відстань від попередньої секції pt-section.
 * Відстань задана внутрішнім відступом, тому після переходу на якір заголовок стоїть нижче шапки.
 */
export function SectionShell({
  id,
  title,
  titleAs: Title = "h2",
  titleAside,
  className = "",
  titleClassName = "text-heading",
  spacingClassName = "pt-section",
  titleIntro,
  decor,
  children,
}: SectionShellProps) {
  const titleId = `${id}-title`;
  const heading = (
    <Title id={titleId} data-intro={titleIntro} data-reveal={titleIntro ? undefined : "rise"} className={`text-center md:text-left ${titleClassName}`}>
      {title}
    </Title>
  );

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`relative px-4 md:px-8 ${spacingClassName} ${className}`}
    >
      {/* Декор лежить під вмістом сусідніх секцій: -z-10 в межах isolate на обгортці сторінки */}
      {decor && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10">
          {decor}
        </div>
      )}
      <div className="lg:px-8">
        <div className="mx-auto w-full max-w-page">
          {titleAside ? (
            <div className="md:flex md:items-center md:justify-between md:gap-8">
              {heading}
              {titleAside}
            </div>
          ) : (
            heading
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
