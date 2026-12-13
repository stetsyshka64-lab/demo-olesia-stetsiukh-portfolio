import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies } from "next/headers";
import config, { GITHUB_REPO } from "@/keystatic.config";

/*
  Доступ до GitHub для превʼю чернеток. Окремого токена немає: беремо той, що Keystatic
  кладе в cookie після входу в адмінку. Лише для серверного коду.
*/

export const isGitHubStorage = config.storage.kind === "github";

const BRANCH = "main";
const api = `https://api.github.com/repos/${GITHUB_REPO}`;

export async function getGitHubToken(): Promise<string | undefined> {
  return (await cookies()).get("keystatic-gh-access-token")?.value;
}

/**
 * Превʼю лише для тих, хто може змінювати репозиторій. Самої наявності cookie мало:
 * її легко підробити, а репозиторій може прочитати будь-хто з акаунтом GitHub.
 */
export async function canPreview(token: string): Promise<boolean> {
  const response = await fetch(api, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!response.ok) return false;
  const repo: { permissions?: { push?: boolean } } = await response.json();
  return repo.permissions?.push === true;
}

/** Кейси прямо з гілки `main`: свіжі, ще до нового деплою. */
export function githubReader(token: string) {
  return createGitHubReader(config, { repo: GITHUB_REPO, ref: BRANCH, token });
}

/** Файл репозиторію з `main`, зокрема картинка, якої ще немає в задеплоєній збірці. */
export function githubFile(filePath: string, token: string) {
  const encoded = filePath.split("/").map(encodeURIComponent).join("/");
  return fetch(`${api}/contents/${encoded}?ref=${BRANCH}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.raw+json" },
    cache: "no-store",
  });
}
