import {pageMetadata} from "../../seo";
export const metadata=pageMetadata("/work/colorist","Colorist for iOS — from a color in a photo to a working palette. Research, prototype, and redesign.");
import {CasePage} from "../case-page";
export const dynamic="force-static";
export default function Page(){return <CasePage slug="colorist"/>}
