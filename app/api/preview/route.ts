import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { canPreview, getGitHubToken, isGitHubStorage } from "@/src/content/preview";

/*
  Вхід у превʼю: кнопка «Preview» в адмінці відкриває /api/preview?slug=…
  Вмикає Draft Mode і переходить на сторінку кейсу.
*/
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  // Лише адреса кейсу в тому ж форматі, що в адмінці: інакше це міг би бути перехід куди завгодно.
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return new Response("Неправильна адреса кейсу.", { status: 400 });

  // Локально кейси читаються з файлів проєкту, вхід через GitHub не потрібен.
  if (isGitHubStorage) {
    const token = await getGitHubToken();
    if (!token || !(await canPreview(token))) {
      return new Response("Немає доступу. Увійдіть в адмінку (/keystatic) і відкрийте превʼю ще раз.", {
        status: 401,
      });
    }
  }

  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
