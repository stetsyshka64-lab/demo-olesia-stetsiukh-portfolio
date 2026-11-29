/*
  Спільне для форми заявки: тексти, поля й перевірки. Тут немає ні React, ні серверного коду,
  тому файл беруть і форма (ContactForm.tsx), і серверна функція (contactActions.ts).
*/

export const MESSAGE_LIMIT = 1000;

/** Назва поля-пастки. Нейтральна, щоб автозаповнення браузера не вважало його полем контактів. */
export const TRAP_NAME = "extra_check";

export const fields = [
  { name: "name", id: "contact-name" },
  { name: "email", id: "contact-email" },
  { name: "message", id: "contact-message" },
] as const;

export type FieldName = (typeof fields)[number]["name"];
export type ContactValues = Record<FieldName, string>;
export type ContactErrors = Partial<Record<FieldName, string>>;

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; values: ContactValues; errors: ContactErrors }
  | { status: "failed"; values: ContactValues }
  | { status: "success" };

export const texts = {
  labels: { name: "Ім'я", email: "Пошта", message: "Повідомлення" },
  messageHint: "До 1000 символів.",
  submit: "Надіслати заявку",
  submitting: "Надсилаю заявку…",
  note: "Відповідаю протягом одного робочого дня.",
  summaryTitle: "Перевірте поля форми",
  errors: {
    nameEmpty: "Введіть ім'я.",
    emailEmpty: "Введіть пошту.",
    emailFormat: "Введіть пошту в форматі name@example.com.",
    messageEmpty: "Введіть повідомлення.",
    messageLong: "Повідомлення має містити не більше 1000 символів.",
  },
  success: "Заявку надіслано. Я відповім на вказану пошту протягом одного робочого дня.",
  // Адреса окремо, щоб у формі вона була посиланням.
  failure: "Заявка не надіслалась через збій на сайті. Натисніть кнопку ще раз або напишіть мені на",
  failureEmail: "stetsyshka64@gmail.com",
};

// Щось@домен.зона, без пробілів.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

/** Значення полів так, як їх ввела людина. */
export function readValues(formData: FormData): ContactValues {
  const read = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };

  return { name: read("name"), email: read("email"), message: read("message") };
}

/** Значення без пробілів по краях: такими їх перевіряємо й надсилаємо. */
export function cleanValues(values: ContactValues): ContactValues {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    // Форма надсилає перенесення рядка як \r\n: рахуємо його одним символом, як бачить людина.
    message: values.message.replace(/\r\n/g, "\n").trim(),
  };
}

/** Перевірки полів. Пробіли на початку й у кінці значень не враховуються. */
export function validate(values: ContactValues): ContactErrors {
  const { name, email, message } = cleanValues(values);
  const errors: ContactErrors = {};

  if (!name) errors.name = texts.errors.nameEmpty;

  if (!email) errors.email = texts.errors.emailEmpty;
  else if (!EMAIL_PATTERN.test(email)) errors.email = texts.errors.emailFormat;

  if (!message) errors.message = texts.errors.messageEmpty;
  // Рахуємо символи, а не одиниці UTF-16, щоб емодзі не йшло за два.
  else if ([...message].length > MESSAGE_LIMIT) errors.message = texts.errors.messageLong;

  return errors;
}
