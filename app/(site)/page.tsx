import { PageTransition } from "@/src/animations/PageTransition";
import { About } from "@/src/components/sections/About";
import { Audience } from "@/src/components/sections/Audience";
import { Cases } from "@/src/components/sections/Cases";
import { Contacts } from "@/src/components/sections/Contacts";
import { Hero } from "@/src/components/sections/Hero";
import { Process } from "@/src/components/sections/Process";
import { pageMetadata, SITE_TITLE } from "@/src/content/seo";

export const metadata = pageMetadata({
  title: SITE_TITLE,
  description: "Портфоліо UI/UX-дизайнерки: від ідеї до готових екранів у Figma.",
});

export default function Home() {
  return (
    <PageTransition>
      <main id="top">
        <Hero />
        <Audience />
        <Process />
        <Cases />
        <About />
        <Contacts />
      </main>
    </PageTransition>
  );
}
