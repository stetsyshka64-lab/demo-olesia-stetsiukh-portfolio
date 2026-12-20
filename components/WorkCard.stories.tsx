import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.svg";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Картка роботи в розділі «Роботи»: обкладинка, назва, роль і рік, теги й короткий опис. Уся картка клікабельна й веде на сторінку роботи.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва роботи | немає |
| \`description\` | короткий опис, одне-два речення | немає |
| \`cover\` | обкладинка: імпорт з \`assets\` або \`{ src, width, height }\` | порожнє поле \`surface\` |
| \`coverAlt\` | опис обкладинки для скрінрідера | порожній (декоративна) |
| \`href\` | адреса сторінки роботи | немає |
| \`role\` | роль у проєкті | не показується |
| \`year\` | рік | не показується |
| \`tags\` | масив тегів | порожній |
| \`titleAs\` | \`h2\`, \`h3\` | \`h3\` |
| \`coverLoading\` | \`eager\` для першого екрана, \`lazy\` | \`lazy\` |
| \`coverUnoptimized\` | обкладинка без оптимізації (превʼю чернеток) | \`false\` |

### Варіанти і стани

Варіантів і розмірів немає: картка тягнеться на ширину контейнера.

- **default** — межа \`line-subtle\`, фон \`canvas\`, назва \`ink\`, опис \`ink-muted\` (7,81:1).
- **hover** — фон \`surface\`, межа \`ink-muted\`, картка збільшується на 16 px по ширині (по 8 px з кожного боку) і виходить над сусідніми елементами. Опис на \`surface\` має контраст 6,71:1.
- **focus** — ті самі фон, межа й збільшення, плюс контур 2 px кольору \`ink\` з відступом, видно з клавіатури (Tab). Контраст до фону \`canvas\` 19,85:1.
- **натискання** (\`active\`) — межа \`ink\`, картка стискається до 98%.
- **перехід** — 200 мс (\`ease-out\`), засобами Tailwind.
- Текст при цьому не переноситься і не зсувається: поля тексту ростуть на стільки ж, на скільки ширшає картка. Обкладинка стає вищою на 12 px, і на стільки ж картка піднімається вгору, тому вміст під нею теж стоїть на місці.
- Збільшення робиться від'ємними відступами (\`-mx-2 -mt-3 -mb-2\`), тож залиш навколо картки вільне місце: по 8 px з боків і знизу, 12 px зверху, інакше збільшена картка зайде на сусідів або за край контейнера. Для користувачів із вимкненою анімацією (\`prefers-reduced-motion\`) картка не росте й не стискається, а фон і межа так само змінюються плавно.

### Токени

\`canvas\`, \`surface\`, \`line-subtle\`, \`ink\`, \`ink-muted\`, \`rounded-control\` (кути), \`aspect-cover\` (обкладинка), \`text-heading\` (назва), \`text-body\` (опис).

### Коли використовувати

- Для списку робіт на головній і сторінці «Роботи».
- Назва коротка, опис не довший за два речення.
- Обкладинку клади в \`assets\` і імпортуй у код. Виняток — обкладинки кейсів з адмінки: вони лежать у \`public/images/work/\`, а \`width\` і \`height\` читаються з файлу.
- Картинка будь-яких пропорцій заповнює поле 4:3 і обрізається по центру.
- Для кнопки-дії на сторінці картка не підходить, там потрібна кнопка.

### Як брати в код

\`\`\`tsx
import cover from "@/assets/work-cover-example.svg";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  title="Мобільний застосунок для кав'ярні"
  description="Редизайн замовлення: від меню до оплати."
  cover={cover}
  coverAlt="Екрани застосунку"
  href="/work/coffee-app"
  role="UI/UX-дизайнерка"
  year={2026}
  tags={["Mobile", "E-commerce"]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    coverAlt: { control: "text" },
    href: { control: "text" },
    role: { control: "text" },
    year: { control: "number" },
    tags: { control: "object" },
    titleAs: { control: "inline-radio", options: ["h2", "h3"] },
    coverLoading: { control: false },
    coverUnoptimized: { control: false },
    cover: { control: false },
  },
  args: {
    title: "Мобільний застосунок для кав'ярні",
    description: "Редизайн замовлення: від меню до оплати.",
    cover,
    coverAlt: "Екрани застосунку",
    href: "#",
    role: "UI/UX-дизайнерка",
    year: 2026,
    tags: ["Mobile", "E-commerce"],
    titleAs: "h3",
  },
  decorators: [
    (Story) => (
      <div className="w-1/2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
