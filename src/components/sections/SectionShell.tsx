import type { ReactNode } from "react";

type SectionShellProps = {
  /** Якір секції з docs/homepage.md. */
  id: string;
  /** Заголовок секції. */
  title: string;
  /** HTML-елемент обгортки. */
  as?: "section" | "footer";
  /** Додаткові класи зовнішнього елемента. */
  className?: string;
  /** Класи розміру заголовка. */
  titleClassName?: string;
  /** Класи відстані зверху. */
  spacingClassName?: string;
  /** Декор позаду вмісту: позиціонується від самої секції. */
  decor?: ReactNode;
  /** Вміст під заголовком. */
  children?: ReactNode;
};

/**
 * Спільна обгортка секцій головної: бокові поля 16 px, від md 32 px, від lg 64 px (два по 32),
 * ширина контенту max-w-page, відстань від попередньої секції pt-section.
 * Відстань задана внутрішнім відступом, тому після переходу на якір заголовок стоїть нижче шапки.
 */
export function SectionShell({
  id,
  title,
  as: Element = "section",
  className = "",
  titleClassName = "text-heading",
  spacingClassName = "pt-section",
  decor,
  children,
}: SectionShellProps) {
  const titleId = `${id}-title`;

  return (
    <Element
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
          <h2 id={titleId} className={`text-center md:text-left ${titleClassName}`}>
            {title}
          </h2>
          {children}
        </div>
      </div>
    </Element>
  );
}
