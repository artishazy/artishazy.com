"use client";
import {FilteredProjectGrid,LocalizedShell,PortfolioLink} from "../components";
import GraphicGallery from "../graphic/GraphicGallery";
import "./product-portfolio.css";

export default function ProductPortfolio({graphic=false}:{graphic?:boolean}){return <LocalizedShell>{ru=><div className={graphic ? "ux-profile graphic-profile" : "ux-profile"}>
 <header className="about-intro">
  <div className="kicker">{graphic ? (ru?"ГРАФДИЗАЙН / ПОРТФОЛИО":"GRAPHIC DESIGN / PORTFOLIO") : (ru?"UX/UI / ПОРТФОЛИО":"UX/UI / PORTFOLIO")}</div>
  <div className="about-intro-grid">
   <h1>{graphic ? (ru?"ГРАФИЧЕСКИЙ":"GRAPHIC") : "UX/UI"}<br/>{ru?"ДИЗАЙНЕР":"DESIGNER"}</h1>
   <div className="about-intro-copy">
    <strong>{ru?"ДАНИИЛ ЧЕРКАШИН":"DANIIL CHERKASHIN"}</strong>
    <p>{graphic ? (ru?"Разрабатываю айдентику, плакаты и графику для печатных и цифровых носителей.":"I design visual identities, posters and graphics for print and digital.") : (ru?"Проектирую сайты, веб-сервисы и мобильные приложения — от сценариев и прототипов до адаптивного UI.":"I design websites, web products and mobile apps, from user flows and prototypes to responsive UI.")}</p>
   </div>
  </div>
 </header>
 <section className="about-grid" aria-label={ru?"Навыки и инструменты":"Skills and tools"}>
  <div><span>{ru?"НАВЫКИ":"SKILLS"}</span><ul><li>{graphic ? (ru?"Айдентика и логотипы":"Visual identity and logos") : (ru?"User Flows, прототипы, адаптивный UI":"User flows, prototypes, responsive UI")}</li><li>{graphic ? (ru?"Типографика и плакаты":"Typography and posters") : (ru?"Компоненты и дизайн-системы":"Components and design systems")}</li></ul></div>
  <div><span>{ru?"ИНСТРУМЕНТЫ":"TOOLS"}</span><ul><li>{graphic ? "Illustrator / Photoshop" : "Figma / FigJam / Tilda"}</li><li>{graphic ? "Figma / Blender" : "Illustrator / Photoshop"}</li></ul></div>
  <div><span>{ru?"В КОМАНДЕ":"COLLABORATION"}</span><ul><li>{ru?"Обсуждение решений и обратной связи":"Design reviews and feedback"}</li><li>{graphic ? (ru?"Подготовка файлов для печати и digital":"Preparing artwork for print and digital") : (ru?"Передача макетов в разработку":"Design handoff to developers")}</li></ul></div>
 </section>
 <section className="ux-profile-cases" id={graphic ? "selected" : "cases"}>
  <header className="ux-profile-cases-heading"><h2>{graphic ? (ru?"ПРОЕКТЫ / ГРАФДИЗАЙН":"WORK / GRAPHIC DESIGN") : (ru?"ПРОЕКТЫ / UX·UI":"WORK / UX·UI")}</h2></header>
  {graphic ? <GraphicGallery ru={ru} standalone/> : <>
  <FilteredProjectGrid ru={ru}/>
  <PortfolioLink className="catalog-figma-floating" href="https://www.figma.com/design/TeiQJqa4EVQF5sKnjIWP1h/Portfolio-Ux-Ui" label="FIGMA" newTab/>
  </>}
 </section>

 </div>}</LocalizedShell>}
