import { Fragment } from "react";
import { ContactsCircle } from "./ContactsCircle";
import { ContactForm } from "./ContactForm";
import { texts } from "./contactShared";
import { CopyEmailButton } from "./CopyEmailButton";
import { NotebookSheet } from "./NotebookSheet";
import { SectionShell } from "./SectionShell";
import { behance, linkedin, telegram } from "./SocialLinks";

const invitation = "Залиште заявку, і я зв'яжуся з вами протягом одного робочого дня.";

// Адреси каналів ті самі, що в іконок героя й футера; тут вони показані текстом.
// short — короткий підпис-дія на картці; повна адреса видна від md, а пошта — на всіх ширинах.
const channels = [
  { label: "Пошта", href: `mailto:${texts.failureEmail}`, text: texts.failureEmail, short: "Написати" },
  { label: telegram.label, href: telegram.href, text: "@OlaStetsukh", short: "Написати" },
  { label: behance.label, href: behance.href, text: "behance.net/970dfa27", short: "Відкрити профіль" },
  { label: linkedin.label, href: linkedin.href, text: "linkedin.com/in/olesia-stetsiukh-aa0279408", short: "Відкрити профіль" },
];

/**
 * Секція сторінки «Контакти» (docs/contact.md): заголовок, канали зв'язку, запрошення й форма.
 * Від lg дві колонки: ліворуч чотири картки-листки на всю висоту форми, праворуч запрошення над формою.
 * До lg усе одним стовпчиком; картки на всіх ширинах по дві в ряд.
 */
export function ContactsPageSection() {
  return (
    // Зверху не pt-section, а як у героя: разом із нижнім полем шапки 24 px, від md 32 px.
    <SectionShell
      id="contacts"
      title="Контакти"
      titleAs="h1"
      titleIntro="rise"
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
      spacingClassName="pt-2 md:pt-4"
      decor={<ContactsCircle className="left-1/2 -translate-y-1/4" />}
    >
      <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-2">
        <div className="min-w-0">
          {/* h-full і auto-rows-fr: листки ділять між собою всю висоту колонки з формою. */}
          <ul className="group/cards grid grid-cols-2 gap-4 lg:h-full lg:auto-rows-fr">
            {channels.map(({ label, href, text, short }, index) => {
              // Пошта відкриває поштову програму, решта — нову вкладку.
              const external = !href.startsWith("mailto:");

              return (
                <li
                  key={label}
                  className="relative min-w-0 motion-safe:transition motion-safe:group-has-hover/cards:scale-85 motion-safe:group-has-focus-visible/cards:scale-85 motion-safe:hover:z-10 motion-safe:hover:scale-108! motion-safe:hover:-rotate-2 motion-safe:has-focus-visible:z-10 motion-safe:has-focus-visible:scale-108!"
                >
                  {/* Поява по рядах (по дві картки). На обгортці, бо в li власні переходи hover. */}
                  <div data-intro="rise" data-intro-step={`row-${Math.floor(index / 2)}`} className="h-full">
                    {/* Уся картка — посилання. */}
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group relative flex h-full min-h-44 flex-col md:min-h-36 items-center justify-center gap-3 py-8 pr-2 pl-6 text-center md:pr-4 md:pl-8 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      <NotebookSheet />
                      {/* На телефоні назву пошти опущено, щоб її не накривала кнопка копіювання. */}
                      <span
                        className={`relative text-lead-mobile group-hover:text-accent md:text-heading ${external ? "" : "max-md:mt-6"}`}
                      >
                        {label}
                      </span>
                      <span
                        className={`relative max-w-full text-caption text-ink-muted wrap-anywhere ${external ? "hidden md:block" : ""}`}
                      >
                        {/* Переносимо адресу після @, / і дефіса, а не посеред слова. */}
                        {text.split(/(?<=[@/-])/).map((part) => (
                          <Fragment key={part}>
                            {part}
                            <wbr />
                          </Fragment>
                        ))}
                      </span>
                      <span className="relative text-caption underline group-hover:text-accent">{short}</span>
                    </a>
                    {!external && <CopyEmailButton email={text} />}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div data-intro="fade" className="flex min-w-0 flex-col gap-8">
          <p className="text-center text-body md:text-left">{invitation}</p>
          {/* Строк відповіді вже названо в запрошенні, тому під кнопкою його не повторюємо. */}
          <ContactForm focusOnSuccess showNote={false} />
        </div>
      </div>
    </SectionShell>
  );
}
