import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Storybook лежить у public/storybook і підключає файли відносними шляхами,
  // тому адреса /storybook/ має лишатися зі слешем (без цього стилі й скрипти не знаходяться).
  skipTrailingSlashRedirect: true,
  // Кейси читаються з диска, а не імпортуються: без цього їхні файли не потраплять
  // у серверну функцію на Vercel.
  outputFileTracingIncludes: {
    "/*": ["./content/work/**/*", "./public/images/work/**/*"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
