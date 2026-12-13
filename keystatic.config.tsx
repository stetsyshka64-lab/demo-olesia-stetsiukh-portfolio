import { collection, config, fields } from "@keystatic/core";

// Картинки кейсів лежать у public/images/work/. Keystatic сам додає теку з адресою кейсу,
// тому {slug} у шляху не пишемо.
const imageDirectory = "public/images/work";
const imagePublicPath = "/images/work/";

export default config({
  // Поки що локально: зміни пишуться у файли проєкту. До GitHub підключимо пізніше.
  storage: { kind: "local" },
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
      columns: ["title", "order", "draft"],
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description:
              "The heading of the case card and of the case page. For example: Food delivery app: order redesign.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Page address (slug)",
            description:
              "The end of the page link: /work/your-address. Type it yourself, using only lowercase Latin letters, numbers and hyphens, e.g. food-delivery-redesign. Changing it later changes the link.",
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
          description: "The year the project was done, e.g. 2026.",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        role: fields.text({
          label: "Role",
          description: "Your role in the project, e.g. UI/UX designer. Shown on the card and the case page.",
        }),
        order: fields.integer({
          label: "Order",
          description:
            "The place of the case in the list of works: 1 goes first. Every case needs its own number, do not repeat numbers.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description:
            "Platform and industry, shown as labels on the card, e.g. Mobile, E-commerce. Add each tag as a separate item.",
          itemLabel: (props) => props.value || "New tag",
        }),
        description: fields.text({
          label: "Short description",
          description:
            "One or two sentences about the result. Shown on the card and used by search engines.",
          multiline: true,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The picture on the case card.",
          directory: imageDirectory,
          publicPath: imagePublicPath,
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover image description (alt)",
          description:
            "Say in a few words what is in the picture. Read aloud by screen readers and shown if the picture does not load.",
          validation: { isRequired: true },
        }),
        ogImage: fields.image({
          label: "Sharing image (OG)",
          description:
            "The picture people see in a messenger when you share the link to this case.",
          directory: imageDirectory,
          publicPath: imagePublicPath,
        }),
        draft: fields.checkbox({
          label: "Draft",
          description:
            "Turn on to hide the case from the site. Turn off when it is ready to be shown.",
          defaultValue: false,
        }),
        content: fields.markdoc({
          label: "Case text",
          description:
            "The main content of the case page: the task, process, solution, result. You can mix text and pictures.",
          options: {
            image: {
              directory: imageDirectory,
              publicPath: imagePublicPath,
            },
          },
        }),
      },
    }),
  },
});
