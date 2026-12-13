import type { Metadata } from "next";

/** Адреса живого сайту: з неї складаються повні адреси картинок для шерингу. */
export const SITE_URL = "https://demo-olesia-stetsiukh-portfolio-lph.vercel.app";

export const SITE_TITLE = "Олеся Стецюх — UI/UX-дизайнерка";

/** Спільна картинка для шерингу з `public/`. */
const DEFAULT_OG_IMAGE = { url: "/og-default.jpg", width: 1200, height: 630, alt: SITE_TITLE };

type PageSeo = {
  title: string;
  description: string;
  /** Власна картинка сторінки; без неї береться спільна. */
  image?: { url: string; width: number; height: number; alt: string };
};

/*
  `openGraph` сторінки повністю замінює `openGraph` із layout (Next.js не зливає вкладені поля),
  тому кожна сторінка отримує весь набір звідси.
*/
export function pageMetadata({ title, description, image }: PageSeo): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: SITE_TITLE,
      locale: "uk_UA",
      type: "website",
      images: [image ?? DEFAULT_OG_IMAGE],
    },
  };
}
