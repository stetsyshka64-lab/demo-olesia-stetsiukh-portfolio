import { Button } from "@/components/Button";
import { getPreviewStatus } from "@/src/content/work";

/** Плашка внизу екрана в режимі превʼю. Відвідувачі її не бачать. */
export async function PreviewBanner() {
  const status = await getPreviewStatus();
  if (status === "off") return null;

  return (
    <aside
      aria-label="Режим превʼю"
      className="sticky bottom-0 z-30 flex flex-wrap items-center justify-center gap-4 border-t border-line bg-surface p-4 text-center"
    >
      <p className="text-caption">
        {status === "on"
          ? "Режим превʼю: чернетки видно лише вам."
          : "Режим превʼю: не вдалося прочитати GitHub, показано опубліковане. Увійдіть в адмінку й відкрийте превʼю ще раз."}
      </p>
      <form action="/api/preview/exit" method="post">
        <Button type="submit" variant="secondary" className="max-md:h-15">
          Вийти з превʼю
        </Button>
      </form>
    </aside>
  );
}
