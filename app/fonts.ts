import { Caveat, Unbounded } from "next/font/google";

// Єдине місце, де підключаються шрифти.
// Основний шрифт: його імпортують і layout, і Storybook.
export const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
  display: "swap",
});

// Рукописний шрифт лише для напису на полароїдному фото (AboutIntro.tsx).
export const caveat = Caveat({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});
