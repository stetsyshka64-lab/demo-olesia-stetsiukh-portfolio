import { ContactsFaq } from "@/src/components/sections/ContactsFaq";
import { ContactsNextSteps } from "@/src/components/sections/ContactsNextSteps";
import { ContactsPageSection } from "@/src/components/sections/ContactsPageSection";

export default function ContactsPage() {
  return (
    <main>
      <ContactsPageSection />
      <ContactsNextSteps />
      <ContactsFaq />
    </main>
  );
}
