"use client";

import { useActionState, useEffect, useRef, type MouseEvent } from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { sendContact } from "./contactActions";
import { fields, readValues, texts, TRAP_NAME, type ContactState } from "./contactShared";

const link =
  "underline outline-offset-2 hover:text-accent " +
  "focus-visible:outline-2 focus-visible:outline-ink";

/** Викликає серверну функцію. Якщо виклик не вдався (мережа чи сервер), зберігає введене. */
async function submit(previous: ContactState, formData: FormData): Promise<ContactState> {
  try {
    return await sendContact(previous, formData);
  } catch {
    return { status: "failed", values: readValues(formData) };
  }
}

/** Перехід зі зведення на поле: фокус і поле посеред екрана, щоб його не закрила шапка. */
function goToField(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const field = document.getElementById(id);
  if (!field) return;

  event.preventDefault();
  field.focus({ preventScroll: true });
  field.scrollIntoView({ block: "center" });
}

type ContactFormProps = {
  /** Після успішного надсилання перевести фокус на повідомлення. */
  focusOnSuccess?: boolean;
  /** Рядок про строк відповіді під кнопкою. */
  showNote?: boolean;
};

/** Форма заявки: секція «Контакти» головної й сторінка `/contacts`. */
export function ContactForm({ focusOnSuccess = false, showNote = true }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submit, { status: "idle" });
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const successFocus = focusOnSuccess && state.status === "success";

  // Кожна відповідь — новий об'єкт state, тому фокус переходить і після повторних помилок.
  useEffect(() => {
    // Повідомлення про збій стоїть над формою, а натискають кнопку під нею: показуємо його.
    // Фокус лишається на кнопці, щоб натиснути ще раз.
    if (state.status === "failed") statusRef.current?.scrollIntoView({ block: "center" });

    // Після успіху форма з кнопкою зникає: фокус переходить на повідомлення, щоб не загубитися.
    const target = successFocus
      ? statusRef.current
      : state.status === "invalid"
        ? summaryRef.current
        : null;
    if (!target) return;

    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "center" });
  }, [state, successFocus]);

  const values = state.status === "invalid" || state.status === "failed" ? state.values : null;
  const errors = state.status === "invalid" ? state.errors : {};

  const fieldProps = (index: number) => {
    const { name, id } = fields[index];

    return {
      id,
      name,
      label: texts.labels[name],
      // React 19 скидає форму після action: повертаємо введене через defaultValue.
      defaultValue: values?.[name] ?? "",
      error: Boolean(errors[name]),
      errorMessage: errors[name],
      // Поки йде надсилання, текст не змінюємо: відповідь замінила б його надісланим.
      readOnly: pending,
    };
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Контейнер є на сторінці завжди, щоб скрінрідер прочитав текст, який з'явиться. */}
      <div
        ref={statusRef}
        role="status"
        tabIndex={successFocus ? -1 : undefined}
        className={
          "text-center text-body empty:sr-only md:text-left" +
          (successFocus ? " outline-offset-2 focus:outline-2 focus:outline-ink" : "")
        }
      >
        {state.status === "success" && <p>{texts.success}</p>}
        {state.status === "failed" && !pending && (
          <p className="text-danger">
            {texts.failure}{" "}
            <a href={`mailto:${texts.failureEmail}`} className={`break-words ${link}`}>
              {texts.failureEmail}
            </a>
          </p>
        )}
      </div>

      {state.status !== "success" && (
        <>
          {state.status === "invalid" && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="group"
              aria-labelledby="contact-summary-title"
              className="flex flex-col gap-3 rounded-control border border-danger p-4 text-danger outline-offset-2 focus:outline-2 focus:outline-ink"
            >
              <h3 id="contact-summary-title" className="text-lead">
                {texts.summaryTitle}
              </h3>
              <ul className="flex flex-col gap-2">
                {fields.map(({ name, id }) =>
                  errors[name] ? (
                    <li key={name} className="text-caption">
                      <a href={`#${id}`} onClick={(event) => goToField(event, id)} className={link}>
                        {errors[name]}
                      </a>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          )}

          <form
            noValidate
            action={formAction}
            onSubmit={(event) => {
              // Друге натискання під час надсилання форму не надсилає.
              if (pending) event.preventDefault();
            }}
            className="flex flex-col gap-6"
          >
            <FormField {...fieldProps(0)} autoComplete="name" />
            <FormField {...fieldProps(1)} type="email" autoComplete="email" />

            <div className="flex flex-col gap-2">
              <FormField
                {...fieldProps(2)}
                multiline
                // З помилкою поле саме посилається на її текст, а підказки немає.
                aria-describedby={errors.message ? undefined : "contact-message-hint"}
              />
              {!errors.message && (
                <p id="contact-message-hint" className="text-caption text-ink-muted">
                  {texts.messageHint}
                </p>
              )}
            </div>

            {/* Поле-пастка для ботів: людина його не бачить, не чує і не доходить до нього Tab. */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-extra-check">Не заповнюйте це поле</label>
              <input
                id="contact-extra-check"
                name={TRAP_NAME}
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="flex flex-col gap-3 text-center md:items-start md:text-left">
              <div className="flex flex-col md:flex-row">
                <Button type="submit" disabled={pending} className="w-full max-md:h-15">
                  {pending ? texts.submitting : texts.submit}
                </Button>
              </div>
              {showNote && <p className="text-caption text-ink-muted">{texts.note}</p>}
            </div>
          </form>
        </>
      )}
    </div>
  );
}
