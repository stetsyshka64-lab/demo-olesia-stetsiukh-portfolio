import path from "node:path";
import { draftMode } from "next/headers";
import { getGitHubToken, githubFile } from "@/src/content/preview";

/*
  Картинки кейсів у превʼю: читаються з GitHub, бо додані після деплою файли
  ще не лежать на сайті. Поза режимом превʼю адреса віддає 404.
*/
const types: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

const notFound = () => new Response("Не знайдено", { status: 404 });

export async function GET(request: Request) {
  const { isEnabled } = await draftMode();
  const file = new URL(request.url).searchParams.get("path") ?? "";
  const type = types[path.posix.extname(file).toLowerCase()];
  // Тільки картинки кейсів: інші файли репозиторію ця адреса не віддає.
  const allowed = file.startsWith("/images/work/") && path.posix.normalize(file) === file && !file.includes("\\");
  if (!isEnabled || !allowed || !type) return notFound();

  const token = await getGitHubToken();
  if (!token) return notFound();
  const response = await githubFile(`public${file}`, token);
  if (!response.ok) return notFound();

  return new Response(response.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      // SVG, відкритий напряму, не зможе виконати скрипти.
      "Content-Security-Policy": "sandbox",
    },
  });
}
