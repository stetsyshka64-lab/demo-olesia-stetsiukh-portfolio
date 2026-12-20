import { PageTransition } from "@/src/animations/PageTransition";
import { AboutCollaboration } from "@/src/components/sections/AboutCollaboration";
import { AboutCta } from "@/src/components/sections/AboutCta";
import { AboutExperience } from "@/src/components/sections/AboutExperience";
import { AboutIntro } from "@/src/components/sections/AboutIntro";
import { AboutSkills } from "@/src/components/sections/AboutSkills";
import { PageIntro } from "@/src/animations/PageIntro";
import { pageMetadata } from "@/src/content/seo";

export const metadata = pageMetadata({
  title: "Про мене — Олеся Стецюх",
  description: "Про UI/UX-дизайнерку Олесю Стецюх: досвід і як відбувається співпраця.",
});

export default function AboutPage() {
  return (
    <PageTransition>
      <main>
        <PageIntro>
          <AboutIntro />
        </PageIntro>
        <AboutExperience />
        <AboutSkills />
        <AboutCollaboration />
        <AboutCta />
      </main>
    </PageTransition>
  );
}
