import Image from "next/image";
import basket from "@/assets/audience-basket-3d.png";
import bulb from "@/assets/audience-bulb-3d.png";
import paper from "@/assets/audience-paper.svg";
import paperMobile from "@/assets/audience-paper-mobile.svg";
import paperTablet from "@/assets/audience-paper-tablet.svg";
import shop from "@/assets/audience-shop-3d.png";
import softCircleMobile from "@/assets/hero-circle-soft-mobile.svg";
import { SectionShell } from "./SectionShell";

// Нахили листка й іконки в кожної картки свої, щоб ряд виглядав наклеєним від руки.
const audiences = [
  { title: ["Стартапи"], icon: bulb, tilt: "-rotate-3", iconTilt: "rotate-8" },
  { title: ["Магазини"], icon: basket, tilt: "rotate-2", iconTilt: "-rotate-6" },
  { title: ["Малий", "бізнес"], icon: shop, tilt: "-rotate-2", iconTilt: "rotate-6" },
];

/** Секція 2 «Для кого я працюю»: три листки з блокнота з назвою аудиторії та 3D-іконкою. */
export function Audience() {
  return (
    <SectionShell
      id="audience"
      title="Для кого я працюю"
      titleClassName="text-title-mobile md:text-title-tablet lg:text-title"
      // До 767 px під стікером героя вже є порожнє місце: разом із pt-4 виходить близько 64 px.
      // scroll-mt тримає заголовок нижче закріпленої шапки після переходу на якір.
      spacingClassName="scroll-mt-section pt-4 md:scroll-mt-0 md:pt-section"
      // Рожеве коло праворуч за картками є лише в кадрі 375. Від 496 px воно майже торкалося б кола героя.
      decor={
        <Image
          src={softCircleMobile}
          alt=""
          className="absolute top-0 left-142/375 w-98/75 max-w-lg translate-y-1/2 narrow:hidden"
        />
      }
    >
      {/* Над картками місце під іконки: 40 px на телефоні, 56 від sm, 64 від md, 80 від xl.
          Три картки в ряд уже від sm (640 px): рішення саме для цієї секції. */}
      <div className="pt-8">
        <div className="pt-2 sm:pt-6 md:pt-8">
          <div className="xl:pt-4">
            <ul className="flex flex-col gap-3 sm:grid sm:grid-cols-3 sm:gap-0 xl:gap-8">
              {audiences.map((audience) => (
                <li key={audience.title[0]} data-reveal="rise" className="mx-auto w-full max-w-2xs sm:max-w-sm xl:max-w-md xl:px-6">
                  <div className={`relative ${audience.tilt}`}>
                    {/* Листок: свій малюнок на телефоні, від sm і від xl */}
                    <Image src={paperMobile} alt="" className="h-auto w-full sm:hidden" />
                    <Image src={paperTablet} alt="" className="hidden h-auto w-full sm:block xl:hidden" />
                    <Image src={paper} alt="" className="hidden h-auto w-full xl:block" />
                    <h3 className="absolute inset-0 flex items-center justify-center text-center text-heading lg:text-title-mobile xl:text-title">
                      <span>
                        {audience.title.map((line, index) => (
                          <span key={line}>
                            {index > 0 && (
                              <>
                                {" "}
                                <br />
                              </>
                            )}
                            {line}
                          </span>
                        ))}
                      </span>
                    </h3>
                    {/* Іконка на верхньому правому куті листка */}
                    <Image
                      src={audience.icon}
                      alt=""
                      sizes="(min-width: 1280px) 220px, (min-width: 640px) 160px, 120px"
                      className={`absolute top-0 right-0 h-auto w-2/5 translate-x-1/12 -translate-y-1/3 drop-shadow-lg drop-shadow-ink/20 sm:w-1/2 sm:translate-x-0 xl:w-8/15 xl:translate-x-2/5 xl:-translate-y-2/5 ${audience.iconTilt}`}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
