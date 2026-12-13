import { collection, config, fields } from "@keystatic/core";

// Картинки кейсів лежать у public/images/work/. Keystatic сам додає теку з адресою кейсу,
// тому {slug} у шляху не пишемо.
const imageDirectory = "public/images/work";
const imagePublicPath = "/images/work/";

// На живому сайті (production-збірка) адмінка пише прямо в репозиторій на GitHub,
// локально за замовчуванням — у файли проєкту. NEXT_PUBLIC_KEYSTATIC_GITHUB=1 вмикає
// GitHub-режим і локально: це потрібно, щоб створити GitHub App з локальної адмінки.
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export const GITHUB_REPO = "stetsyshka64-lab/demo-olesia-stetsiukh-portfolio";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: GITHUB_REPO }
    : { kind: "local" },
  locale: "en-US",
  ui: {
    brand: { name: "Portfolio" },
  },
  collections: {
    work: collection({
      label: "Work",
      slugField: "title",
      path: "content/work/*/",
      format: { contentField: "content" },
      // Документ по центру, решта полів збоку.
      entryLayout: "content",
      // Посилання «Preview» в адмінці: відкриває кейс на сайті в режимі превʼю, чернетку теж.
      previewUrl: "/api/preview?slug={slug}",
      columns: ["title", "order", "draft"],
      // Порядок полів: те, що заповнюється для кожного кейсу, потім картинки, порядок і чернетка.
      schema: {
        title: fields.slug({
          name: {
            label: "Project title",
            description:
              "The name of the project, shown on the card and at the top of the case page. Plain text, e.g. Food delivery app redesign.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Page address",
            description:
              "The end of the page link. Lowercase Latin letters, numbers and hyphens only, e.g. food-delivery-redesign. Type it yourself. Changing it later breaks old links.",
            // Не підставляємо адресу з назви: її вписують вручну.
            generate: () => "",
            validation: {
              length: { min: 1 },
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message:
                  "Use only lowercase Latin letters, numbers and hyphens (no spaces, no hyphen at the start or end), e.g. food-delivery-redesign.",
              },
            },
          },
        }),
        year: fields.integer({
          label: "Year",
          description: "The year you did the project. Four digits, e.g. 2026.",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        role: fields.text({
          label: "Your role",
          description: "Optional. What you did in the project, e.g. UI/UX designer.",
        }),
        tags: fields.array(fields.text({ label: "Tag", description: "One or two words, e.g. Landing." }), {
          label: "Tags",
          description: "Platform, industry or type of work. One tag per item, e.g. Mobile, E-commerce, Redesign.",
          itemLabel: (props) => props.value || "New tag",
        }),
        description: fields.text({
          label: "Short summary",
          description:
            "One or two full sentences about the task and the result, shown on the card, the case page and in search. E.g. Redesigned the checkout so ordering takes three steps instead of six.",
          multiline: true,
          validation: { isRequired: true },
        }),
        content: fields.markdoc({
          label: "Case text",
          description:
            "The story of the project: task, process, solution, result. Use headings and pictures. Pictures: WebP, e.g. checkout-screens.webp.",
          options: {
            image: {
              directory: imageDirectory,
              publicPath: imagePublicPath,
            },
          },
        }),
        cover: fields.image({
          label: "Cover image",
          description:
            "The picture on the case card. WebP, 4:3, e.g. 1600 × 1200 px. The edges are cropped if the shape differs.",
          directory: imageDirectory,
          publicPath: imagePublicPath,
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover description",
          description:
            "What the cover shows, in a few words, for people who cannot see it. E.g. Three phone screens of a food delivery app.",
          validation: { isRequired: true },
        }),
        ogImage: fields.image({
          label: "Sharing image",
          description:
            "The preview shown when you send the case link in a messenger. JPG or PNG, 1200 × 630 px. If empty, the general site picture is used.",
          directory: imageDirectory,
          publicPath: imagePublicPath,
        }),
        order: fields.integer({
          label: "Order in the list",
          description: "A whole number, 1 goes first. Give each case its own number, e.g. 3.",
          validation: { isRequired: true, min: 1 },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description:
            "Tick to hide the case from the site. Untick to publish it, e.g. when the text and cover are ready.",
          defaultValue: false,
        }),
      },
    }),
  },
});
