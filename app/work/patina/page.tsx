import {pageMetadata} from "../../seo";
import {CasePage} from "../case-page";

export const metadata = pageMetadata(
  "/work/patina",
  "Patina — концепция маркетплейса винтажной одежды. Анализ аналогов, путь покупателя и прототип.",
  "/work/patina/cover.jpg",
);
export const dynamic = "force-static";

export default function Page() {
  return <CasePage slug="patina"/>;
}
