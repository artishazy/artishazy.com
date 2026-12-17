import type {ReactNode} from "react";
import {ArrowIcon} from "../components";
import "./case-study.css";

export function CaseStudyHeader({ru, title, subtitle, description, facts, children}: {
  ru: boolean;
  title: ReactNode;
  subtitle: string;
  description: string;
  facts: ReadonlyArray<readonly [string, string]>;
  children: ReactNode;
}) {
  return <>
    <a className="case-back" href="/work"><ArrowIcon direction="left"/>{ru ? "ВСЕ КЕЙСЫ" : "ALL CASES"}</a>
    <header className="case-study-intro">
      <div className="case-study-title">
        <h1>{title}<span>.</span></h1>
        <div className="case-study-title-copy">
          <p>{subtitle}</p>
          <p>{description}</p>
        </div>
      </div>
      <dl className="case-study-meta">
        {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <figure className="case-study-hero">{children}</figure>
    </header>
  </>;
}

type StageItem = string | {label: string; href: string};

export function CaseStudyStages({id, ru, stages}: {
  id: string;
  ru: boolean;
  stages: readonly (readonly string[] | readonly [string, ...StageItem[]])[];
}) {
  return <section className="case-study-section case-study-stage-section" aria-labelledby={id}>
    <h2 id={id} className="case-study-heading">{ru ? "Этапы проекта" : "Project stages"}</h2>
    <ol className="case-study-stages">
      {stages.map(([title, ...details]) => <li key={title}>
        <h3>{title}</h3>
        <ul>{details.map(detail => typeof detail === "string"
          ? <li key={detail}>{detail}</li>
          : <li key={detail.href}><a href={detail.href}>{detail.label}<ArrowIcon direction="down-right"/></a></li>)}</ul>
      </li>)}
    </ol>
  </section>;
}
