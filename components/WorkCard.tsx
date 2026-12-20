import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export type WorkCardProps = {
  /** Назва роботи. */
  title: string;
  /** Короткий опис: одне-два речення. */
  description: string;
  /**
   * Обкладинка: імпорт із теки `assets` або `{ src, width, height }` картинки з `public`
   * (обкладинки кейсів з адмінки). Без неї на місці картинки порожнє поле `surface`.
   */
  cover?: StaticImageData;
  /** Опис обкладинки для скрінрідера. Порожній рядок, якщо картинка суто декоративна. */
  coverAlt?: string;
  /** Адреса сторінки роботи. */
  href: string;
  /** Роль у проєкті. */
  role?: string;
  /** Рік проєкту. */
  year?: number;
  /** Теги: платформа, галузь. */
  tags?: string[];
  /** Рівень заголовка: `h2`, якщо над карткою лише `h1` сторінки. */
  titleAs?: "h2" | "h3";
  /** `eager` для обкладинки на першому екрані. */
  coverLoading?: "eager" | "lazy";
  /** Обкладинка без оптимізації `next/image`: для превʼю чернеток, де картинка доступна лише з cookie. */
  coverUnoptimized?: boolean;
};

/**
 * Картка роботи: обкладинка, назва, роль і рік, теги, короткий опис. Уся картка — одне посилання.
 */
export function WorkCard({
  title,
  description,
  cover,
  coverAlt = "",
  href,
  role,
  year,
  tags = [],
  titleAs: Title = "h3",
  coverLoading = "lazy",
  coverUnoptimized = false,
}: WorkCardProps) {
  const meta = [role, year].filter(Boolean).join(" · ");

  return (
    <Link
      href={href}
      className={
        "group flex flex-col overflow-hidden border border-line-subtle bg-canvas text-ink rounded-control " +
        "relative outline-offset-2 hover:border-ink-muted hover:bg-surface " +
        "hover:z-10 motion-safe:hover:-mx-2 motion-safe:hover:-mt-3 motion-safe:hover:-mb-2 " +
        "focus-visible:border-ink-muted focus-visible:bg-surface " +
        "active:border-ink motion-safe:active:scale-98 " +
        "focus-visible:z-10 motion-safe:focus-visible:-mx-2 motion-safe:focus-visible:-mt-3 motion-safe:focus-visible:-mb-2 " +
        "transition-colors motion-safe:transition-all duration-200 ease-out " +
        "focus-visible:outline-2 focus-visible:outline-ink"
      }
    >
      {/* Поле 4:3 тримає картки рівними, картинка будь-яких пропорцій обрізається по центру */}
      <div className="relative aspect-cover w-full overflow-hidden bg-surface">
        {cover && (
          <Image
            src={cover}
            alt={coverAlt}
            loading={coverLoading}
            unoptimized={coverUnoptimized}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="absolute inset-0 size-full object-cover"
          />
        )}
      </div>
      {/* При hover і focus картка ширшає, а поля тексту ростуть на стільки ж: ширина рядків
          не змінюється і текст не переноситься. 12 px зверху компенсують ріст обкладинки 4:3. */}
      <div
        className={
          "flex flex-col gap-3 p-6 md:p-4 lg:p-6 motion-safe:transition-all duration-200 ease-out " +
          "motion-safe:group-hover:px-8 motion-safe:group-hover:pb-8 md:motion-safe:group-hover:px-6 md:motion-safe:group-hover:pb-6 " +
          "lg:motion-safe:group-hover:px-8 lg:motion-safe:group-hover:pb-8 " +
          "motion-safe:group-focus-visible:px-8 motion-safe:group-focus-visible:pb-8 " +
          "md:motion-safe:group-focus-visible:px-6 md:motion-safe:group-focus-visible:pb-6 " +
          "lg:motion-safe:group-focus-visible:px-8 lg:motion-safe:group-focus-visible:pb-8"
        }
      >
        <Title className="text-heading break-words hyphens-auto">{title}</Title>
        {meta && <p className="text-caption text-ink-muted">{meta}</p>}
        {tags.length > 0 && (
          <ul aria-label="Теги" className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <li key={index} className="border border-line-subtle px-2 text-caption rounded-control">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <p className="text-body break-words text-ink-muted">{description}</p>
      </div>
    </Link>
  );
}
