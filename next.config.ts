import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keystatic під час входу через GitHub переходить з localhost на 127.0.0.1:
  // без цього dev-сервер блокує запити з такої адреси.
  allowedDevOrigins: ["127.0.0.1"],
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
