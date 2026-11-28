import Image from "next/image";
import basket from "@/assets/audience-basket-3d.png";
import bulb from "@/assets/audience-bulb-3d.png";
import paper from "@/assets/audience-paper.svg";
import paperMobile from "@/assets/audience-paper-mobile.svg";
import paperTablet from "@/assets/audience-paper-tablet.svg";
import shop from "@/assets/audience-shop-3d.png";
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
    >
      {/* Над картками місце під іконки: 56 px на телефоні, 64 від md, 80 від xl */}
      <div className="pt-8">
        <div className="pt-6 md:pt-8">
          <div className="xl:pt-4">
            <ul className="flex flex-col gap-8 md:grid md:grid-cols-3 md:gap-0 xl:gap-8">
              {audiences.map((audience) => (
                <li key={audience.title[0]} className="mx-auto w-full max-w-sm xl:max-w-md xl:px-6">
                  <div className={`relative ${audience.tilt}`}>
                    {/* Листок: свій малюнок на телефоні, від md і від xl */}
                    <Image src={paperMobile} alt="" className="h-auto w-full md:hidden" />
                    <Image src={paperTablet} alt="" className="hidden h-auto w-full md:block xl:hidden" />
                    <Image src={paper} alt="" className="hidden h-auto w-full xl:block" />
                    <h3 className="absolute inset-0 flex items-center justify-center text-center text-title-mobile md:text-heading lg:text-title-mobile xl:text-title">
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
                      sizes="(min-width: 1280px) 220px, (min-width: 768px) 160px, 140px"
                      className={`absolute top-0 right-0 h-auto w-2/5 translate-x-1/12 -translate-y-1/3 drop-shadow-lg drop-shadow-ink/20 md:w-1/2 md:translate-x-0 xl:w-8/15 xl:translate-x-2/5 xl:-translate-y-2/5 ${audience.iconTilt}`}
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
