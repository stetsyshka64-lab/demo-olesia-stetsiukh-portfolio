import { behance, linkedin, SocialLinks, telegram } from "./SocialLinks";

/**
 * Секція 7, футер (docs/layout.md): канали зв'язку й підпис під розділювачем.
 * На всіх ширинах колонка по центру: іконки над підписом.
 */
export function Footer() {
  return (
    // pt-section відділяє футер від останньої секції; mt-auto тримає його внизу на коротких сторінках.
    <footer id="footer" className="mt-auto pt-section">
      {/* Фон surface і розділювач на всю ширину сторінки */}
      <div className="flex flex-col items-center gap-4 border-t border-line-subtle bg-surface px-4 py-8 text-center">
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
