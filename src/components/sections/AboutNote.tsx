import Image from "next/image";
import circle from "@/assets/hero-circle-soft.svg";
import circleCanvas from "@/assets/hero-circle-soft-canvas.svg";

// Обидві копії кола стоять однаково відносно рамки розміром зі стрічку, тому збігаються точно.
const position = "absolute top-0 -left-1/3 w-full max-w-lg -translate-y-3/4 md:left-0 md:-translate-x-1/3 md:w-3/4 md:max-w-5xl";

/**
 * Стрічка під кроками співпраці разом із рожевим колом за нею.
 * На фоні сторінки стрічка рожева, а там, де лежить на колі, — кольору фону:
 * усередині стрічки поверх заливки surface стоїть копія кола кольору canvas.
 */
export function AboutNote({ children }: { children: string }) {
  return (
    <div className="relative">
      <Image src={circle} alt="" className={`pointer-events-none -z-10 ${position}`} />
      <div className="relative overflow-hidden rounded-control bg-surface">
        <Image src={circleCanvas} alt="" className={`pointer-events-none ${position}`} />
        <p data-reveal="rise" className="relative p-6 text-body">{children}</p>
      </div>
    </div>
  );
}
