import path from "node:path";
import Markdoc, { Tag, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import config from "@/keystatic.config";

/*
  Кейси з Keystatic (content/work/). Це єдине місце, де сайт читає їх із диска,
  тому відсіювання чернеток тут діє для всіх сторінок: чернетка не потрапляє
  ні в список, ні в generateStaticParams, ні на власну адресу.
*/

/** Картинка з `public/` зі справжніми розмірами з файлу. */
export type WorkImage = { src: string; width: number; height: number };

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

/*
  На сайті дані змінюються лише з новою збіркою (сайт публікується з git), тому кеш «max».
  У режимі розробки кейс редагують в адмінці на ходу: кеш оновлюється вже за секунду.
  stale й expire від 5 хв: з меншими Next.js показує Insight про дані поза Suspense.
*/
function cacheWorkData() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 1, expire: 300 });
  else cacheLife("max");
}

/** Справжні розміри картинки. Без файлу (чи для зовнішньої адреси) — `null`. */
async function readImage(src: string | null): Promise<WorkImage | null> {
  if (!src?.startsWith("/")) return null;
  // Markdoc кодує пробіли й кирилицю в адресі, а на диску імена звичайні.
  const decoded = decodeURI(src);
  try {
    const metadata = await sharp(path.join(process.cwd(), "public", decoded)).metadata();
    // autoOrient враховує поворот фото з телефона (EXIF).
    const { width, height } = metadata.autoOrient ?? metadata;
    return width && height ? { src: decoded, width, height } : null;
  } catch (error) {
    console.error(`Не вдалося прочитати картинку ${decoded}:`, error);
    return null;
  }
}

/** Опубліковані кейси за полем «Order» (за однакових номерів — за назвою). */
export async function getPublishedWorks(): Promise<Work[]> {
  "use cache";
  cacheWorkData();

  const entries = await reader.collections.work.all();
  const published = entries
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0) || a.entry.title.localeCompare(b.entry.title, "uk"));

  return Promise.all(
    published.map(async ({ slug, entry }) => ({
      slug,
      title: entry.title,
      role: entry.role.trim(),
      year: entry.year,
      tags: entry.tags.map((tag) => tag.trim()).filter(Boolean),
      description: entry.description,
      cover: await readImage(entry.cover),
      coverAlt: entry.coverAlt,
      ogImage: await readImage(entry.ogImage),
    })),
  );
}

async function toContentNode(node: RenderableTreeNode): Promise<ContentNode | null> {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (!Tag.isTag(node)) return null;

  const children = await Promise.all(node.children.map(toContentNode));
  const plain = {
    name: node.name,
    attributes: { ...node.attributes },
    children: children.filter((child) => child !== null),
  };
  if (node.name !== "img") return plain;

  const image = await readImage(String(node.attributes.src ?? ""));
  return image ? { ...plain, image } : null;
}

/** Текст кейсу в порядку з адмінки. Для чернетки чи невідомої адреси — `null`. */
export async function getWorkContent(slug: string): Promise<ContentNode | null> {
  "use cache";
  cacheWorkData();

  const works = await getPublishedWorks();
  if (!works.some((work) => work.slug === slug)) return null;

  const entry = await reader.collections.work.readOrThrow(slug);
  const { node } = await entry.content();
  return toContentNode(Markdoc.transform(node) as RenderableTreeNode);
}
