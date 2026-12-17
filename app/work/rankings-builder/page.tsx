import {pageMetadata} from "../../seo";
import {CasePage} from "../case-page";

export const metadata = pageMetadata(
  "/work/rankings-builder",
  "Конструктор рейтингов Exnode. Как я спроектировал таблицы, текстовые блоки и баннеры и показал редактору, какие фильтры и ссылки затронет удаление столбца.",
  "/work/rankings-builder/composite-table.png",
);
export const dynamic = "force-static";

export default function Page() {
  return <CasePage slug="rankings-builder"/>;
}
