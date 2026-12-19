// Єдине місце підключення GSAP. Усі анімації імпортують gsap, ScrollTrigger
// і useGSAP звідси, а не з пакетів напряму: плагіни реєструються один раз.
// Використовувати тільки в клієнтських компонентах ("use client").
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
