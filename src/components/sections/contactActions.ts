"use server";

import { Resend } from "resend";
import { cleanValues, readValues, TRAP_NAME, validate, type ContactState } from "./contactShared";

const SENDER = "Портфоліо <onboarding@resend.dev>";
const RECIPIENT = "stetsyshka64@gmail.com";

/** Серверна функція форми заявки: перевіряє поля й надсилає лист через Resend. */
export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Пастку заповнюють тільки боти: відповідаємо як на успіх і нічого не робимо.
  if (formData.get(TRAP_NAME)) return { status: "success" };

  const values = readValues(formData);
  const errors = validate(values);

  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  const { name, email, message } = cleanValues(values);
  const apiKey = process.env.RESEND_API_KEY;

  // Немає ключа, виняток чи error у відповіді Resend обробляються однаково, в catch.
  try {
    if (!apiKey) throw new Error("Не задано змінну середовища RESEND_API_KEY.");

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: SENDER,
      to: RECIPIENT,
      replyTo: email,
      subject: `Заявка з сайту від ${name.replace(/\s+/g, " ")}`,
      text: `Ім'я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
    });

    if (error) {
      throw new Error(`Resend: ${error.name} (${error.statusCode}): ${error.message}`);
    }

    return { status: "success" };
  } catch (error) {
    const details = error instanceof Error ? (error.stack ?? error.message) : String(error);

    // Текст помилки може містити ключ (наприклад, якщо він з недопустимим символом): прибираємо.
    console.error(
      "Заявку не надіслано.",
      apiKey ? details.replaceAll(apiKey, "[ключ приховано]") : details,
    );

    return { status: "failed", values };
  }
}
