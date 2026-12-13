import type { ReactNode } from "react";

// Окремий кореневий layout адмінки Keystatic: без шапки, футера, шрифтів і фону сайту.
export const metadata = {
  title: "Keystatic",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
