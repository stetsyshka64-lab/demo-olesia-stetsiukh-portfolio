import path from "node:path";
import { cache } from "react";
import Markdoc, { Tag, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import sharp from "sharp";
import config from "@/keystatic.config";
import { getGitHubToken, githubFile, githubReader, isGitHubStorage } from "./preview";

/*
  Кейси з Keystatic (content/work/). Це єдине місце, де сайт читає їх із диска,
  тому відсіювання чернеток тут діє для всіх сторінок: чернетка не потрапляє
  ні в список, ні в generateStaticParams, ні на власну адресу.
  Виняток — режим превʼю (Draft Mode): там кейси разом із чернетками читаються без кешу,
  на живому сайті прямо з GitHub.
*/

/** Картинка з `public/` зі справжніми розмірами з файлу. */
export type WorkImage = { src: string; width: number; height: number; unoptimized?: boolean };

export type Work = {
  slug: string;
  title: string;
  role: string;
  year: number | null;
  tags: string[];
  description: string;
  cover: WorkImage | null;
  coverAlt: string;
  ogImage: WorkImage | null;
};

/** Вузол тексту кейсу як звичайний об'єкт: лише такі можна зберегти в кеші. */
export type ContentNode =
  | string
  | {
      name: string;
      attributes: Record<string, unknown>;
      children: ContentNode[];
      /** Лише для `img`: розміри з файлу. */
      image?: WorkImage;
    };

const reader = createReader(process.cwd(), config);

/** Звідки читати кейси та їхні картинки. */
type Source = {
  reader: Pick<typeof reader, "collections">;
  readImage: (src: string | null) => Promise<WorkImage | null>;
};

/*
  На сайті дані змінюються лише з новою збіркою (сайт публікується з git), тому кеш «max».
  У режимі розробки кейс редагують в адмінці на ходу: кеш оновлюється вже за секунду.
  stale й expire від 5 хв: з меншими Next.js показує Insight про дані поза Suspense.
*/
function cacheWorkData() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 1, expire: 300 });
  else cacheLife("max");
}

/** Розміри з файлу на диску чи з його вмісту. */
async function measure(input: string | Buffer): Promise<{ width: number; height: number } | null> {
  const metadata = await sharp(input).metadata();
  // autoOrient враховує поворот фото з телефона (EXIF).
  const { width, height } = metadata.autoOrient ?? metadata;
  return width && height ? { width, height } : null;
}

/** Справжні розміри картинки з диска. Без файлу (чи для зовнішньої адреси) — `null`. */
async function readImage(src: string | null): Promise<WorkImage | null> {
  if (!src?.startsWith("/")) return null;
  // Markdoc кодує пробіли й кирилицю в адресі, а на диску імена звичайні.
  const decoded = decodeURI(src);
  try {
    const size = await measure(path.join(process.cwd(), "public", decoded));
    return size && { src: decoded, ...size };
  } catch (error) {
    console.error(`Не вдалося прочитати картинку ${decoded}:`, error);
    return null;
  }
}

const localSource: Source = { reader, readImage };

/** Картинка з GitHub: віддається через /api/preview/image, оптимізатор Next.js її не бачить. */
function githubImages(token: string): Source["readImage"] {
  return async (src) => {
    if (!src?.startsWith("/")) return null;
    const decoded = decodeURI(src);
    try {
      const response = await githubFile(`public${decoded}`, token);
      if (!response.ok) throw new Error(`GitHub: ${response.status}`);
      const size = await measure(Buffer.from(await response.arrayBuffer()));
      return size && { src: `/api/preview/image?path=${encodeURIComponent(decoded)}`, unoptimized: true, ...size };
    } catch (error) {
      console.error(`Не вдалося прочитати картинку ${decoded}:`, error);
      return null;
    }
  };
}

/** Кейси з джерела за полем «Order» (за однакових номерів — за назвою). */
async function listWorks(source: Source, withDrafts: boolean): Promise<Work[]> {
  const entries = await source.reader.collections.work.all();
  const visible = entries
    .filter(({ entry }) => withDrafts || !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0) || a.entry.title.localeCompare(b.entry.title, "uk"));

  return Promise.all(
    visible.map(async ({ slug, entry }) => ({
      slug,
      title: entry.title,
      role: entry.role.trim(),
      year: entry.year,
      tags: entry.tags.map((tag) => tag.trim()).filter(Boolean),
      description: entry.description,
      cover: await source.readImage(entry.cover),
      coverAlt: entry.coverAlt,
      ogImage: await source.readImage(entry.ogImage),
    })),
  );
}

/** Опубліковані кейси з файлів збірки, з кешем. */
export async function getPublishedWorks(): Promise<Work[]> {
  "use cache";
  cacheWorkData();

  return listWorks(localSource, false);
}

async function toContentNode(node: RenderableTreeNode, source: Source): Promise<ContentNode | null> {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (!Tag.isTag(node)) return null;

  const children = await Promise.all(node.children.map((child) => toContentNode(child, source)));
  const plain = {
    name: node.name,
    attributes: { ...node.attributes },
    children: children.filter((child) => child !== null),
  };
  if (node.name !== "img") return plain;

  const image = await source.readImage(String(node.attributes.src ?? ""));
  return image ? { ...plain, image } : null;
}

/** Текст кейсу з джерела в порядку з адмінки. */
async function readContent(source: Source, slug: string): Promise<ContentNode | null> {
  const entry = await source.reader.collections.work.readOrThrow(slug);
  const { node } = await entry.content();
  return toContentNode(Markdoc.transform(node) as RenderableTreeNode, source);
}

async function getPublishedContent(slug: string): Promise<ContentNode | null> {
  "use cache";
  cacheWorkData();

  const works = await getPublishedWorks();
  if (!works.some((work) => work.slug === slug)) return null;

  return readContent(localSource, slug);
}

/*
  Дані превʼю, один раз на запит. Якщо GitHub прочитати не вдалося (немає чи закінчився
  токен), `failed` і лишаються тільки опубліковані кейси з файлів збірки.
  Функції з "use cache" у превʼю не викликаємо: Next.js повторює їх щоразу
  і пише в лог «Unexpected cache miss».
*/
const getPreview = cache(async (): Promise<{ failed: boolean; source: Source; works: Work[] }> => {
  // Локально чернетки беруться з файлів проєкту.
  const token = isGitHubStorage ? await getGitHubToken() : undefined;
  if (!isGitHubStorage || token) {
    const source = token ? { reader: githubReader(token), readImage: githubImages(token) } : localSource;
    try {
      return { failed: false, source, works: await listWorks(source, true) };
    } catch (error) {
      console.error("Превʼю: не вдалося прочитати кейси:", error);
    }
  }
  return { failed: true, source: localSource, works: await listWorks(localSource, false) };
});

/** Стан превʼю для плашки: `unavailable` — режим увімкнено, але GitHub не читається. */
export async function getPreviewStatus(): Promise<"off" | "on" | "unavailable"> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return "off";
  return (await getPreview()).failed ? "unavailable" : "on";
}

/** Кейси для сторінок: опубліковані, а в режимі превʼю — разом із чернетками. */
export async function getWorks(): Promise<Work[]> {
  const { isEnabled } = await draftMode();
  return isEnabled ? (await getPreview()).works : getPublishedWorks();
}

/** Текст кейсу. Для невідомої адреси, а поза превʼю і для чернетки, — `null`. */
export async function getWorkContent(slug: string): Promise<ContentNode | null> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return getPublishedContent(slug);

  const { source, works } = await getPreview();
  if (!works.some((work) => work.slug === slug)) return null;
  return readContent(source, slug);
}
