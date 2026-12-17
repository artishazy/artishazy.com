"use client";

import {LocalizedShell, PortfolioLink} from "./components";

export default function NotFound() {
  return <LocalizedShell>{ru => <section className="not-found">
    <span>{ru ? "404 / СТРАНИЦА НЕ НАЙДЕНА" : "404 / NOT FOUND"}</span>
    <h1>{ru ? <>СТРАНИЦА<br/>РАСТВОРИЛАСЬ<br/>В ТУМАНЕ</> : <>THIS PAGE<br/>VANISHED<br/>IN THE FOG</>}</h1>
    <PortfolioLink href="/" label={ru ? "ВЕРНУТЬСЯ НА ГЛАВНУЮ" : "BACK TO HOME"}/>
  </section>}</LocalizedShell>;
}
