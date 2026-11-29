import { About } from "@/src/components/sections/About";
import { Audience } from "@/src/components/sections/Audience";
import { Cases } from "@/src/components/sections/Cases";
import { Contacts } from "@/src/components/sections/Contacts";
import { Hero } from "@/src/components/sections/Hero";
import { Process } from "@/src/components/sections/Process";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Audience />
      <Process />
      <Cases />
      <About />
      <Contacts />
    </main>
  );
}
