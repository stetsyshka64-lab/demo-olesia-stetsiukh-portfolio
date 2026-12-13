import { AboutCollaboration } from "@/src/components/sections/AboutCollaboration";
import { AboutCta } from "@/src/components/sections/AboutCta";
import { AboutExperience } from "@/src/components/sections/AboutExperience";
import { AboutIntro } from "@/src/components/sections/AboutIntro";

export default function AboutPage() {
  return (
    <main>
      <AboutIntro />
      <AboutExperience />
      <AboutCollaboration />
      <AboutCta />
    </main>
  );
}
