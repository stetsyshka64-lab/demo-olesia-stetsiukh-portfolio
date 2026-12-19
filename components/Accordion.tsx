"use client";

import { useId, useState } from "react";

export type AccordionItem = {
  /** Питання: текст кнопки, яка відкриває відповідь. */
  question: string;
  /** Відповідь під питанням. */
  answer: string;
};

export type AccordionProps = {
  /** Пункти в порядку показу. */
  items: AccordionItem[];
  /** Номер пункту, відкритого спочатку (з нуля). Без нього всі закриті. */
  defaultOpenIndex?: number;
  /**
   * Вимикає всі пункти. Кнопки лишаються у фокусі (через `aria-disabled`),
   * але нічого не відкривають.
   */
  disabled?: boolean;
  /** Пояснення під вимкненим акордеоном. Показується, лише коли `disabled`. */
  disabledReason?: string;
};

/** Плюс у закритому пункті, мінус у відкритому. */
function ToggleIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="size-6 shrink-0"
    >
      <path d={open ? "M5 12h14" : "M5 12h14M12 5v14"} />
    </svg>
  );
}

/**
 * Акордеон дизайн-системи: список питань, відповіді відкриваються натисканням.
 * Пункти відкриваються незалежно один від одного.
 */
export function Accordion({
  items,
  defaultOpenIndex,
  disabled = false,
  disabledReason,
}: AccordionProps) {
  const id = useId();
  const [open, setOpen] = useState<number[]>(
    defaultOpenIndex === undefined ? [] : [defaultOpenIndex],
  );
  const showReason = disabled && Boolean(disabledReason);
  const reasonId = `${id}-reason`;

  const toggle = (index: number) =>
    setOpen((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );

  return (
    <div className="flex flex-col gap-3">
      {/* Лінії — окремі елементи, щоб сайт міг малювати їх при скролі (data-reveal) */}
      <div>
        {items.map(({ question, answer }, index) => {
          const expanded = !disabled && open.includes(index);
          const buttonId = `${id}-button-${index}`;
          const panelId = `${id}-panel-${index}`;

          return (
            <div key={question} data-reveal="rise" className="relative">
              <span data-reveal="line" aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line-subtle" />
              <h3>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  aria-disabled={disabled || undefined}
                  aria-describedby={showReason ? reasonId : undefined}
                  onClick={disabled ? undefined : () => toggle(index)}
                  className={
                    "flex w-full items-center justify-between gap-4 py-6 text-left text-lead-mobile " +
                    "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink md:text-lead " +
                    (disabled ? "cursor-not-allowed text-ink-muted" : "cursor-pointer hover:text-accent")
                  }
                >
                  <span className="min-w-0">{question}</span>
                  <ToggleIcon open={expanded} />
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded}>
                <p className="pb-6 text-caption md:text-body">{answer}</p>
              </div>
            </div>
          );
        })}
        <span data-reveal="line" aria-hidden="true" className="block h-px bg-line-subtle" />
      </div>
      {showReason && (
        <p id={reasonId} className="text-caption text-ink-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
