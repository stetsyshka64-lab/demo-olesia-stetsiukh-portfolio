import { PageTransition } from "@/src/animations/PageTransition";
import { ContactsFaq } from "@/src/components/sections/ContactsFaq";
import { ContactsNextSteps } from "@/src/components/sections/ContactsNextSteps";
import { ContactsPageSection } from "@/src/components/sections/ContactsPageSection";
import { PageIntro } from "@/src/animations/PageIntro";
import { pageMetadata } from "@/src/content/seo";

export const metadata = pageMetadata({
  title: "Контакти — Олеся Стецюх",
  description: "Напишіть UI/UX-дизайнерці Олесі Стецюх, щоб обговорити свій проєкт.",
});

export default function ContactsPage() {
  return (
    <PageTransition>
      <main>
        {/* Заголовок і два ряди карток по черзі з тим самим темпом, що тексти на головній. */}
        <PageIntro step={0.2}>
          <ContactsPageSection />
        </PageIntro>
        <ContactsNextSteps />
        <ContactsFaq />
      </main>
    </PageTransition>
  );
}
