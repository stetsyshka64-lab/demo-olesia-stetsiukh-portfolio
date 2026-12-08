import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Accordion } from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Список питань, у якому відповідь відкривається натисканням на питання. Стоїть у блоці «Часті питання» сторінки «Контакти».

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | пункти \`{ question, answer }\` (обов'язковий) | немає |
| \`defaultOpenIndex\` | номер пункту, відкритого спочатку (з нуля) | усі закриті |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | пояснення під вимкненим акордеоном | немає |

### Варіанти і стани

- **default** — пункт закритий, праворуч плюс; пункти розділені лініями.
- **відкритий** — відповідь під питанням, замість плюса мінус. Можна відкрити кілька пунктів.
- **hover** — питання й іконка кольору \`accent\`.
- **focus** — контур 2 px кольору \`ink\` навколо питання.
- **disabled** — кнопки з \`aria-disabled\` лишаються у фокусі, але не відкриваються; текст \`ink-muted\`, під списком пояснення.

Кожне питання — кнопка в заголовку \`h3\` з \`aria-expanded\` і \`aria-controls\`; відкривається клавішами Enter і пробіл.

### Токени

\`ink\`, \`ink-muted\`, \`accent\`, \`line-subtle\`, \`text-lead-mobile\` і \`text-lead\` (питання), \`text-caption\` і \`text-body\` (відповідь).

### Коли використовувати

- Для кількох коротких питань і відповідей, які людина читає вибірково.
- Став під заголовком \`h2\`, щоб рівні заголовків ішли по порядку.
- Не ховай в акордеон те, без чого не можна обійтися, наприклад поля форми.
- Тексти питань мають бути різними.

### Як брати в код

\`\`\`tsx
import { Accordion } from "@/components/Accordion";

<Accordion items={[{ question: "Чи потрібне готове технічне завдання?", answer: "Ні." }]} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    items: { control: "object" },
    defaultOpenIndex: { control: "number" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    items: [
      {
        question: "Чи потрібне готове технічне завдання?",
        answer: "Ні. Усі деталі будемо обговорювати в процесі роботи.",
      },
      { question: "Чи робите ви верстку та розробку?", answer: "Ні, я займаюся тільки дизайном." },
    ],
    disabled: false,
    disabledReason: "Відповіді тимчасово недоступні.",
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  // key перемальовує акордеон, коли defaultOpenIndex змінюється в Controls.
  render: (args) => <Accordion key={String(args.defaultOpenIndex)} {...args} />,
};
