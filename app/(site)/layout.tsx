import type { Metadata } from "next";
import { Suspense } from "react";
import { ScrollReveals } from "@/src/animations/ScrollReveals";
import { Footer } from "@/src/components/sections/Footer";
import { Header } from "@/src/components/sections/Header";
import { PreviewBanner } from "@/src/components/sections/PreviewBanner";
import { pageMetadata, SITE_TITLE, SITE_URL } from "@/src/content/seo";
import { unbounded } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Значення за замовчуванням для всього сайту, зокрема спільна картинка для шерингу.
  ...pageMetadata({
    title: SITE_TITLE,
    description: "Портфоліо UI/UX-дизайнерки: від ідеї до готових екранів у Figma.",
  }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={unbounded.variable}>
      <body>
        {/* Спільна обгортка сторінок тримає декор, закріплену шапку й футер поза <main>.
            isolate: кола секцій із -z-10 лишаються над фоном сторінки, але під вмістом.
            Колонка flex: на коротких сторінках футер стоїть унизу екрана. */}
        <div className="relative isolate flex min-h-screen flex-col overflow-clip bg-canvas">
          <Header />
          {children}
          <Footer />
          <PreviewBanner />
          {/* usePathname на динамічних адресах потребує Suspense */}
          <Suspense>
            <ScrollReveals />
          </Suspense>
        </div>
      </body>
    </html>
  );
}
