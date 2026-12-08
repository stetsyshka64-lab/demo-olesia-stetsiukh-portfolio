import { ContactForm } from "./ContactForm";
import { texts } from "./contactShared";
import { SectionShell } from "./SectionShell";
import { behance, linkedin, telegram } from "./SocialLinks";

const invitation = "Залиште заявку, і я зв'яжуся з вами протягом одного робочого дня.";

// Адреси каналів ті самі, що в іконок героя й футера; тут вони показані текстом.
const channels = [
  { label: "Пошта", href: `mailto:${texts.failureEmail}`, text: texts.failureEmail },
  { label: telegram.label, href: telegram.href, text: "@OlaStetsukh" },
  { label: behance.label, href: behance.href, text: "behance.net/970dfa27" },
  { label: linkedin.label, href: linkedin.href, text: "linkedin.com/in/olesia-stetsiukh-aa0279408" },
];

/**
 * Секція сторінки «Контакти» (docs/contacts.md): заголовок, канали зв'язку, запрошення й форма.
 * Від lg дві колонки: ліворуч канали, праворуч запрошення над формою. До lg усе одним стовпчиком.
 */
export function ContactsPageSection() {
  return (
    // Зверху не pt-section, а як у героя: разом із нижнім полем шапки 24 px, від md 32 px.
    <SectionShell
      id="contacts"
      title="Контакти"
      titleAs="h1"
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
      spacingClassName="pt-2 md:pt-4"
    >
      <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-2">
        <div className="min-w-0">
          <ul className="border-t border-line-subtle">
            {channels.map(({ label, href, text }) => {
              // Пошта відкриває поштову програму, решта — нову вкладку.
              const external = !href.startsWith("mailto:");

              return (
                <li
                  key={label}
                  className="flex flex-col items-center gap-2 border-b border-line-subtle py-3 md:flex-row md:justify-between md:gap-4"
                >
                  <span className="text-caption text-ink-muted">{label}</span>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="min-w-0 text-center text-caption underline outline-offset-2 wrap-anywhere hover:text-accent focus-visible:outline-2 focus-visible:outline-ink md:text-right"
                  >
                    {text}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col gap-8">
          <p className="text-center text-body md:text-left">{invitation}</p>
          {/* Строк відповіді вже названо в запрошенні, тому під кнопкою його не повторюємо. */}
          <ContactForm focusOnSuccess showNote={false} />
        </div>
      </div>
    </SectionShell>
  );
}
