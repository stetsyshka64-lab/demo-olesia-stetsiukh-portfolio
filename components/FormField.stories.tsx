import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Поле з підписом над ним: ім'я, пошта, повідомлення у формі заявки. Однорядкове (\`input\`) або багаторядкове (\`textarea\`).

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис над полем (обов'язковий) | немає |
| \`multiline\` | \`true\` — багаторядкове поле, \`false\` — однорядкове | \`false\` |
| \`rows\` | висота багаторядкового поля в рядках | \`5\` |
| \`id\` | власний id поля, для посилань на нього | створюється сам |
| \`autoComplete\` | підказка браузеру, чим заповнити поле: \`name\`, \`email\`, \`off\` тощо | немає |
| \`defaultValue\` | початкове значення поля (стан «заповнене») | порожньо |
| \`placeholder\` | підказка в порожньому полі | немає |
| \`error\` | \`true\`, \`false\` | \`false\` |
| \`errorMessage\` | текст помилки під полем, показується лише при \`error\` | немає |
| \`disabled\` | \`true\`, \`false\` | \`false\` |

Решта атрибутів поля (\`name\`, \`type\`, \`required\`, \`maxLength\`, \`onChange\`) передаються далі. З \`multiline\` це атрибути \`textarea\`, тому \`type\` там немає.

### Варіанти і стани

- **однорядкове** — коротка відповідь: ім'я, пошта.
- **багаторядкове** (\`multiline\`) — повідомлення. Той самий вигляд і ті самі стани, висота 5 рядків (\`rows\`), розтягується мишею лише по висоті. На сенсорному екрані (\`pointer: coarse\`) не розтягується, щоб розмір не змінювався випадково під час прокрутки; довгий текст прокручується всередині поля.
- **default** — межа \`ink-muted\` (7,81:1 на \`canvas\`), текст \`ink\`, підказка \`ink-muted\`.
- **hover** — межа стає \`ink\`.
- **focus** — межа \`ink\` (крім помилки) і контур 2 px кольору \`ink\` з відступом, видно з клавіатури й миші (19,85:1 до фону \`canvas\`).
- **натискання** (\`active\`) — фон \`surface\`, поки кнопка миші чи палець притиснуті.
- **перехід** — кольори змінюються за 200 мс (\`ease-out\`), засобами Tailwind (і з \`prefers-reduced-motion\` теж: це не рух).
- **заповнене** — те саме, що default, але з текстом у полі (\`defaultValue\`).
- **помилка** — межа \`danger\`, під полем іконка й текст помилки кольору \`danger\` (6,91:1 на \`canvas\`). Поле має \`aria-invalid\`, текст помилки зв'язаний з ним через \`aria-describedby\`. Перед текстом є прихований на вигляд префікс «Помилка:», його читає лише скрінрідер.
- **disabled** — атрибут \`disabled\`, заливка \`surface\`, межа \`line-subtle\`, текст \`ink-muted\`. Помилка у вимкненому полі не показується.

Підпис завжди над полем і зв'язаний з ним (\`label\` + \`htmlFor\`).

### Токени

\`ink\`, \`ink-muted\`, \`danger\`, \`canvas\`, \`surface\`, \`line-subtle\`, \`rounded-control\`, \`text-body\` (поле), \`text-caption\` (підпис і помилка). Межа поля — \`ink-muted\`, не \`line\`.

### Коли використовувати

- Для тексту у формі: короткого — без \`multiline\`, довгого — з \`multiline\`. Підпис пиши завжди, підказкою його не замінюй.
- Для даних про людину задавай \`autoComplete\` (\`name\`, \`email\`): браузер зможе заповнити поле сам.
- \`id\` задавай, коли на поле треба послатися, наприклад зі зведення помилок над формою. Кожен id на сторінці має бути один.
- Текст помилки пиши конкретно: що не так і як виправити («Введіть пошту у форматі name@example.com»). Слово «Помилка» в нього не додавай.
- Не підходить для вибору зі списку, прапорців і завантаження файлів.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Пошта" name="email" type="email" autoComplete="email" placeholder="name@example.com" />

<FormField label="Повідомлення" name="message" multiline />

<FormField
  id="contact-email"
  label="Пошта"
  defaultValue="olesia"
  error
  errorMessage="Введіть пошту у форматі name@example.com"
/>

{/* Посилання зі зведення помилок веде на поле з таким id */}
<a href="#contact-email">Введіть пошту у форматі name@example.com</a>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    multiline: { control: "boolean" },
    rows: {
      control: "number",
      if: { arg: "multiline" },
      description: "Висота багаторядкового поля в рядках.",
    },
    id: { control: "text" },
    autoComplete: {
      control: "text",
      description: "Підказка браузеру, чим заповнити поле: `name`, `email`, `off`.",
    },
    defaultValue: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "boolean" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Пошта",
    multiline: false,
    id: "",
    autoComplete: "email",
    defaultValue: "",
    placeholder: "name@example.com",
    error: false,
    errorMessage: "Введіть пошту у форматі name@example.com",
    disabled: false,
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  // key змушує поле перемалюватись, коли defaultValue змінюється в Controls.
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
};
