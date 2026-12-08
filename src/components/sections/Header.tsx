import Link from "next/link";
import { StickyHeader } from "@/app/StickyHeader";
import { Button } from "@/components/Button";
import { Navigation } from "@/components/Navigation";

// «Про мене» й «Контакти» ведуть на окремі сторінки, «Роботи» — на якір секції головної.
// Адреси починаються з «/», щоб посилання працювали з будь-якої сторінки.
const navItems = [
  { label: "Роботи", href: "/#cases" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contacts" },
];

/** Секція 0, навігація: закріплена шапка з логотипом, меню й кнопкою. */
export function Header() {
  return (
    <StickyHeader id="header">
      {/* Бокові поля: 16 px на телефоні, 32 від md, 64 від lg (два по 32) */}
      <div className="px-4 md:px-8">
        <div className="flex items-center justify-between gap-4 pt-6 md:pt-8 lg:px-8">
          <Link
            href="/"
            className={
              "inline-flex min-h-6 items-center origin-left text-lead-mobile text-ink md:text-heading motion-safe:transition-transform " +
              "hover:scale-110 hover:text-accent focus-visible:scale-110 focus-visible:text-accent " +
              "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink"
            }
          >
            Олеся Стецюх
          </Link>
          {/* Між меню й кнопкою 24 px на 768 і 48 px далі (разом із полем пункту меню) */}
          <div className="flex items-center gap-4 lg:gap-8">
            <Navigation items={navItems} />
            {/* На телефоні кнопки в шапці немає */}
            <div className="hidden md:flex">
              <Button href="/#contacts" variant="tinted" className="md:px-4">
                Написати
              </Button>
            </div>
          </div>
        </div>
      </div>
    </StickyHeader>
  );
}
