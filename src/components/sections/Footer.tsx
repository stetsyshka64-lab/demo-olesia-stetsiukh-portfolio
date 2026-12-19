import Link from "next/link";
import { behance, linkedin, SocialLinks, telegram } from "./SocialLinks";

const pages = [
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contacts" },
];

const pageLink =
  "block text-caption uppercase underline-offset-4 decoration-2 hover:text-accent hover:underline " +
  "outline-offset-2 focus-visible:text-accent focus-visible:underline focus-visible:outline-2 focus-visible:outline-ink";

/**
 * Секція 7, футер (docs/layout.md): посилання на сторінки, канали зв'язку й підпис під розділювачем.
 * На всіх ширинах колонка по центру: посилання, іконки, підпис.
 */
export function Footer() {
  return (
    // pt-section відділяє футер від останньої секції; mt-auto тримає його внизу на коротких сторінках.
    <footer id="footer" className="mt-auto pt-section">
      {/* Фон surface і розділювач на всю ширину сторінки */}
      <div data-reveal="fade" className="flex flex-col items-center gap-4 border-t border-line-subtle bg-surface px-4 py-8 text-center">
        <nav aria-label="Меню у футері">
          <ul className="flex flex-wrap items-center justify-center gap-8">
            {pages.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={pageLink}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* Між іконками 48 px: gap 24 + по 12 px з боків */}
        <SocialLinks
          items={[telegram, behance, linkedin]}
          className="flex items-center gap-6"
          itemClassName="px-3"
        />
        <p className="text-caption">© 2026 Олеся Стецюх</p>
      </div>
    </footer>
  );
}
