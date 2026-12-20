import { createElement, type ReactNode } from "react";
import Image from "next/image";
import type { ContentNode } from "@/src/content/work";

/*
  Вигляд тексту кейсу з редактора Keystatic. Заголовок першого рівня стає h2:
  h1 на сторінці один, це назва кейсу.
*/
const tags: Record<string, { as?: string; className?: string; reveal?: "rise" | "line" }> = {
  article: { as: "div", className: "flex flex-col gap-6 break-words" },
  h1: { reveal: "rise", as: "h2", className: "pt-6 text-title-mobile md:text-title-tablet" },
  h2: { reveal: "rise", className: "pt-6 text-title-mobile md:text-title-tablet" },
  h3: { reveal: "rise", className: "pt-4 text-heading" },
  h4: { reveal: "rise", className: "text-lead" },
  h5: { reveal: "rise", className: "text-lead" },
  h6: { reveal: "rise", className: "text-lead" },
  p: { reveal: "rise", className: "text-body" },
  ul: { className: "flex list-disc flex-col gap-2 pl-6 text-body" },
  ol: { className: "flex list-decimal flex-col gap-2 pl-6 text-body" },
  li: { reveal: "rise", },
  blockquote: { reveal: "rise", className: "flex flex-col gap-4 border-l-2 border-line pl-4 text-ink-muted" },
  hr: { reveal: "line", className: "border-line-subtle" },
  a: {
    className:
      "underline underline-offset-4 decoration-2 hover:text-accent " +
      "outline-offset-2 focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-ink",
  },
  strong: {},
  em: {},
  s: {},
  br: {},
  code: { className: "bg-surface px-2" },
  pre: { reveal: "rise", className: "overflow-x-auto border border-line-subtle p-4 text-body rounded-control" },
  table: { reveal: "rise", className: "w-full border-collapse text-left text-body" },
  thead: {},
  tbody: {},
  tr: {},
  th: { className: "border border-line-subtle bg-surface p-3" },
  td: { className: "border border-line-subtle p-3 align-top" },
};

function render(node: ContentNode, key: number, state: { eagerImage: boolean }): ReactNode {
  if (typeof node === "string") return node;

  if (node.image) {
    // Перша картинка тексту зазвичай видна одразу, решта вантажаться під час прокрутки.
    const loading = state.eagerImage ? "eager" : "lazy";
    state.eagerImage = false;
    // span, а не div: картинка з редактора стоїть усередині <p>.
    return (
      <span key={key} className="block" data-reveal="photo" data-parallax>
        <Image
          {...node.image}
          loading={loading}
          alt={String(node.attributes.alt ?? "")}
          sizes="(min-width: 1024px) 66vw, 100vw"
          // Справжні width і height з файлу: пропорції зберігаються, вузька картинка не розтягується.
          className="mx-auto h-auto max-w-full rounded-control md:mx-0"
        />
      </span>
    );
  }

  const tag = tags[node.name];
  const children = node.children.map((child, index) => render(child, index, state));
  // Невідомий тег: лишаємо тільки його вміст.
  if (!tag) return children;

  // Абзац із картинкою сам не рухається, щоб картинка могла розкритися.
  const hasImage = node.children.some((child) => typeof child !== "string" && child.image);
  const { href, title, start, colspan, rowspan } = node.attributes;
  const element = createElement(
    tag.as ?? node.name,
    {
      key,
      className: tag.className,
      "data-reveal": hasImage ? undefined : tag.reveal,
      href,
      title,
      start,
      colSpan: colspan,
      rowSpan: rowspan,
    },
    ...(children.length ? [children] : []),
  );

  // Широка таблиця прокручується сама, а не вся сторінка.
  return node.name === "table" ? (
    <div key={key} className="overflow-x-auto">
      {element}
    </div>
  ) : (
    element
  );
}

/** Текст і картинки кейсу в тому порядку, що в адмінці. */
export function CaseContent({ content }: { content: ContentNode }) {
  return render(content, 0, { eagerImage: true });
}
