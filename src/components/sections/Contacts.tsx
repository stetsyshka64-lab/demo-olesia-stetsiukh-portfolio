import { ContactForm } from "./ContactForm";
import { SectionShell } from "./SectionShell";

/** Секція 6 «Контакти»: форма заявки. Запрошення й канали зв'язку ще не зверстані. */
export function Contacts() {
  return (
    <SectionShell id="contacts" title="Контакти">
      <div className="pt-8">
        <ContactForm />
      </div>
    </SectionShell>
  );
}
