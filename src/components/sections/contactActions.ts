"use server";

import { readValues, TRAP_NAME, validate, type ContactState } from "./contactShared";

/** Серверна функція форми заявки. Поки лише перевіряє поля: листа не надсилає. */
export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Пастку заповнюють тільки боти: відповідаємо як на успіх і нічого не робимо.
  if (formData.get(TRAP_NAME)) return { status: "success" };

  const values = readValues(formData);
  const errors = validate(values);

  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  // Надсилання листа додамо тут наступним кроком (зі значеннями без пробілів по краях).
  return { status: "success" };
}
