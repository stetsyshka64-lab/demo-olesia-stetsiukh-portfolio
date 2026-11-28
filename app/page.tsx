import { About } from "@/src/components/sections/About";
import { Audience } from "@/src/components/sections/Audience";
import { Cases } from "@/src/components/sections/Cases";
import { Contacts } from "@/src/components/sections/Contacts";
import { Footer } from "@/src/components/sections/Footer";
import { Header } from "@/src/components/sections/Header";
import { Hero } from "@/src/components/sections/Hero";
import { Process } from "@/src/components/sections/Process";

export default function Home() {
  return (
    // Обгортка тримає декор героя, закріплену шапку й футер поза <main>
    <div className="relative min-h-screen overflow-clip bg-canvas">
      <Header />
      <main id="top">
        <Hero />
        <Audience />
        <Process />
        <Cases />
        <About />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
