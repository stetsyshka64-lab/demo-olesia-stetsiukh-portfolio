import { ContactsFaq } from "@/src/components/sections/ContactsFaq";
import { ContactsNextSteps } from "@/src/components/sections/ContactsNextSteps";
import { ContactsPageSection } from "@/src/components/sections/ContactsPageSection";
import { pageMetadata } from "@/src/content/seo";

export const metadata = pageMetadata({
  title: "Контакти — Олеся Стецюх",
  description: "Напишіть UI/UX-дизайнерці Олесі Стецюх, щоб обговорити свій проєкт.",
});

export default function ContactsPage() {
  return (
    <main>
      <ContactsPageSection />
      <ContactsNextSteps />
      <ContactsFaq />
    </main>
  );
}
