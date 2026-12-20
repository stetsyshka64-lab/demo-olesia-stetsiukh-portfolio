import Image, { type StaticImageData } from "next/image";
import socialBehance from "@/assets/social-behance.svg";
import socialLinkedin from "@/assets/social-linkedin.svg";
import socialTelegram from "@/assets/social-telegram.svg";

type Social = { label: string; href: string; icon: StaticImageData };

export const telegram: Social = {
  label: "Telegram",
  href: "https://t.me/OlaStetsukh",
  icon: socialTelegram,
};

export const behance: Social = {
  label: "Behance",
  href: "https://www.behance.net/970dfa27",
  icon: socialBehance,
};

export const linkedin: Social = {
  label: "LinkedIn",
  href: "https://www.linkedin.com/in/olesia-stetsiukh-aa0279408/",
  icon: socialLinkedin,
};

type SocialLinksProps = {
  /** Канали в тому порядку, в якому їх показати. За замовчуванням порядок героя. */
  items?: Social[];
  /** Класи списку: розкладка й позиція. */
  className: string;
  /** Класи пункту списку. */
  itemClassName?: string;
};

/** Іконки-посилання на канали зв'язку. Спільні для героя й сторінки «Контакти». */
export function SocialLinks({
  items = [telegram, linkedin, behance],
  className,
  itemClassName,
}: SocialLinksProps) {
  return (
    <ul className={className}>
      {items.map((social) => (
        <li key={social.label} className={itemClassName}>
          <a
            href={social.href}
            aria-label={social.label}
            target="_blank"
            rel="noopener noreferrer"
            className="block outline-offset-2 transition motion-safe:hover:scale-110 motion-safe:focus-visible:scale-110 motion-reduce:hover:opacity-80 focus-visible:outline-2 focus-visible:outline-ink"
          >
            <Image src={social.icon} alt="" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
