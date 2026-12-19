import { Button } from "@/components/Button";
import { ContactForm } from "./ContactForm";
import { SectionShell } from "./SectionShell";

/** Секція 6 «Контакти»: форма заявки й під нею блок із кнопкою на /contacts. */
export function Contacts() {
  return (
    <SectionShell id="contacts" title="Залиште заявку, і я зв'яжуся з вами" titleClassName="text-title-mobile md:text-title-tablet lg:text-title">
      <div className="flex flex-col gap-8 pt-8">
        <div data-reveal="rise">
          <ContactForm />
        </div>
        {/* Окремий блок на surface, щоб шлях на /contacts не губився під формою */}
        <div data-reveal="rise" className="flex flex-col items-center gap-6 rounded-control border border-line bg-surface p-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col gap-2">
            <p className="text-lead">Зручніше написати напряму?</p>
            <p className="text-body">Пошта, Telegram та інші способи зв’язку.</p>
          </div>
          <Button href="/contacts" variant="secondary" icon="arrow" className="shrink-0 max-md:h-15 max-md:w-full">
            Усі мої контакти
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}
