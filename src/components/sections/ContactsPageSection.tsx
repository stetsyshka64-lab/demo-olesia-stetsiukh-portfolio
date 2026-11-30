import { ContactForm } from "./ContactForm";
import { SectionShell } from "./SectionShell";
import { behance, linkedin, SocialLinks, telegram } from "./SocialLinks";

/**
 * Секція сторінки «Контакти» (docs/contacts.md): заголовок, форма заявки й канали зв'язку.
 * Запрошення між заголовком і формою ще немає: його текст не визначено.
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
      <div className="flex flex-col gap-8 pt-8">
        <ContactForm focusOnSuccess />
        <SocialLinks
          items={[telegram, behance, linkedin]}
          className="flex items-center justify-center gap-6 md:justify-start"
        />
      </div>
    </SectionShell>
  );
}
