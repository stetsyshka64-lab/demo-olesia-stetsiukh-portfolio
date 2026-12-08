import Image from "next/image";
import softCircle from "@/assets/hero-circle-soft.svg";

/**
 * Велике рожеве коло-декор сторінок «Контакти» і «Про мене», те саме, що на головній.
 * Передається в проп decor у SectionShell (у AboutIntro — у такий самий шар); className задає бік і зсув (частки сторінки й кола).
 */
export function ContactsCircle({ className }: { className: string }) {
  return (
    <Image
      src={softCircle}
      alt=""
      className={`absolute top-0 w-full max-w-lg md:w-3/4 md:max-w-3xl ${className}`}
    />
  );
}
