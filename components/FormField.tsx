import { useId, type ComponentProps } from "react";

type OwnProps = {
  /** Підпис над полем. Обов'язковий: без нього поле не має назви для скрінрідера. */
  label: string;
  /** Власний id поля, щоб на нього можна було послатися (`href="#id"` зі зведення помилок). Без нього id створюється сам. */
  id?: string;
  /** Стан помилки: межа стає `danger`, під полем з'являється текст помилки з іконкою. */
  error?: boolean;
  /** Текст помилки під полем. Показується, лише коли `error`. Префікс «Помилка:» для скрінрідера додається сам. */
  errorMessage?: string;
  /** Багаторядкове поле (`textarea`) для довгого тексту, наприклад повідомлення. */
  multiline?: boolean;
  /** Вимкнене поле (нативний атрибут). */
  disabled?: boolean;
};

// Атрибути залежать від `multiline`: або `input`, або `textarea`.
type ControlProps =
  | ({ multiline?: false; rows?: never } & Omit<ComponentProps<"input">, "id" | "aria-invalid">)
  | ({ multiline: true } & Omit<ComponentProps<"textarea">, "id" | "aria-invalid">);

export type FormFieldProps = OwnProps & ControlProps;

const base =
  "w-full border bg-canvas px-4 py-3 text-body text-ink rounded-control " +
  "placeholder:text-ink-muted outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink " +
  "motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-out";

// На сенсорному екрані ручку розтягування легко зачепити під час прокрутки: вимикаємо її.
const touchFixed = "pointer-coarse:resize-none";

const normal = "border-ink-muted hover:border-ink focus-visible:border-ink active:bg-surface";
const invalid = "border-danger hover:border-danger active:bg-surface";
const inactive = "border-line-subtle bg-surface text-ink-muted cursor-not-allowed";

/**
 * Поле з підписом дизайн-системи: однорядкове або багаторядкове.
 */
export function FormField({
  label,
  id,
  error = false,
  errorMessage,
  disabled = false,
  className,
  multiline,
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const fieldId = id || autoId;
  const errorId = `${fieldId}-error`;
  const showError = error && !disabled;

  const shared = {
    id: fieldId,
    disabled,
    "aria-invalid": showError || undefined,
    "aria-describedby": showError && errorMessage ? errorId : rest["aria-describedby"],
    className: [
      base,
      multiline && touchFixed,
      disabled ? inactive : showError ? invalid : normal,
      className,
    ]
      .filter(Boolean)
      .join(" "),
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={fieldId} className="text-caption text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea rows={5} {...(rest as ComponentProps<"textarea">)} {...shared} />
      ) : (
        <input {...(rest as ComponentProps<"input">)} {...shared} />
      )}
      {showError && errorMessage ? (
        <p id={errorId} className="flex items-start gap-2 text-caption text-danger">
          <span aria-hidden="true" className="flex h-6 shrink-0 items-center">
            <svg
              viewBox="0 0 16 16"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <circle cx="8" cy="8" r="6.5" />
              <path d="M8 4.5v4" />
              <path d="M8 11.25v.01" />
            </svg>
          </span>
          <span>
            <span className="sr-only">Помилка: </span>
            {errorMessage}
          </span>
        </p>
      ) : null}
    </div>
  );
}
