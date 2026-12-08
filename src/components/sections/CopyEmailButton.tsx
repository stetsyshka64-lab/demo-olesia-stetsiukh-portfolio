"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";

/** Два аркуші — «скопіювати»; галочка — «скопійовано». */
function Icon({ done }: { done: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d={done ? "M5 12l5 5L19 7" : "M9 9h11v11H9zM5 15H4V4h11v1"} />
    </svg>
  );
}

/**
 * Кнопка копіювання пошти в куті картки. Стоїть поруч із посиланням-карткою, а не всередині нього.
 * Результат показується внизу картки й озвучується скрінрідером.
 */
export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  // Повідомлення зникає саме.
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      <div className="absolute top-2 right-2">
        <Button variant="secondary" iconOnly aria-label="Скопіювати пошту" title="Скопіювати пошту" onClick={copy}>
          <Icon done={status === "copied"} />
        </Button>
      </div>
      {/* Контейнер є завжди, щоб скрінрідер прочитав текст, який з'явиться. */}
      <p role="status" className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-caption">
        {status === "copied" && "Скопійовано"}
        {status === "failed" && <span className="text-danger">Не вдалося</span>}
      </p>
    </>
  );
}
