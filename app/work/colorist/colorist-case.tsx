"use client";

import Image from "next/image";
import {Reorder, useReducedMotion} from "framer-motion";
import {useEffect, useRef, useState, type PointerEvent} from "react";
import {ArrowIcon, PortfolioLink} from "../../components";
import "./colorist.css";

const figma = "https://www.figma.com/design/TeiQJqa4EVQF5sKnjIWP1h/Portfolio-Ux-Ui";

function Screen({name, alt, className = "", priority = false}: {
  name: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const archived = name.startsWith("old");
  return <div className={`colorist-screen colorist-device ${className}`.trim()}><Image unoptimized src={`/work/colorist/${name}.png`}
    alt={alt} width={archived ? 393 : 390} height={archived ? 852 : 844}
    loading={priority ? "eager" : "lazy"} decoding="async"/></div>;
}

const screenGroups = [
  {
    id: "entry",
    title: ["Первый запуск", "Getting started"],
    screens: [
      ["intro", "Знакомство с\u00a0Colorist", "Introduction to Colorist"],
      ["intro-color", "Обучение: определение цвета", "Onboarding: identify a color"],
      ["intro-palettes", "Обучение: палитры", "Onboarding: palettes"],
      ["intro-mixing", "Обучение: смешивание", "Onboarding: paint mixing"],
      ["signin", "Выбор способа входа", "Sign-in options"],
      ["home", "Главная и\u00a0палитра дня", "Home and palette of the day"],
      ["library", "Библиотека и\u00a0история", "Library and history"],
    ],
  },
  {
    id: "capture",
    title: ["Определение цвета", "Color sampling"],
    screens: [
      ["camera", "Съёмка через\u00a0камеру", "Taking a photo"],
      ["gallery", "Выбор фото из\u00a0галереи", "Choosing a photo from the library"],
      ["pick-point", "Подсказка по\u00a0выбору точки", "Point selection guidance"],
      ["sample", "Выбор оттенка на\u00a0фото", "Sampling a shade in a photo"],
      ["color", "Карточка оттенка", "Shade details"],
      ["save", "Добавление к\u00a0существующей палитре", "Adding to an existing palette"],
      ["new-palette", "Сохранение в\u00a0новую палитру", "Saving to a new palette"],
      ["accuracy", "Пояснение о\u00a0точности цвета", "Explanation of color accuracy"],
    ],
  },
  {
    id: "palettes",
    title: ["Палитры", "Palettes"],
    screens: [
      ["palette-list", "Коллекция палитр", "Palette collection"],
      ["palette", "Состав палитры", "Palette details"],
      ["palette-color", "Выбор цвета палитры", "Choosing a palette color"],
      ["palette-add-color", "Добавление цвета", "Adding a color"],
      ["picker", "Системный выбор цвета: спектр", "System color picker: spectrum"],
      ["picker-grid", "Системный выбор цвета: сетка", "System color picker: grid"],
      ["palette-camera", "Камера для\u00a0создания палитры", "Camera for creating a palette"],
      ["palette-gallery", "Выбор фото для\u00a0палитры", "Choosing a photo for a palette"],
      ["extract", "Отбор цветов на\u00a0фото", "Sampling colors in a photo"],
      ["palette-actions", "Действия с\u00a0палитрой", "Palette actions"],
      ["palette-sort", "Сортировка палитр", "Sorting palettes"],
      ["palette-export", "Параметры экспорта", "Export options"],
      ["palette-delete", "Подтверждение удаления палитры", "Confirming palette deletion"],
      ["palette-discard", "Отмена изменений", "Discarding changes"],
      ["palette-empty", "Пустая коллекция", "Empty palette collection"],
      ["palette-no-results", "Поиск без\u00a0результатов", "No palette search results"],
    ],
  },
  {
    id: "pantone",
    title: ["Pantone", "Pantone"],
    screens: [
      ["catalog", "Каталог оттенков", "Color catalog"],
      ["catalog-collections", "Готовые подборки оттенков", "Curated color collections"],
      ["catalog-favorites", "Избранные оттенки Pantone", "Favorite Pantone colors"],
      ["catalog-search", "Поиск по\u00a0коду Pantone", "Search by Pantone code"],
      ["catalog-reset", "Состояние после сброса поиска", "Catalog after clearing the search"],
      ["catalog-filter", "Выбор групп оттенков", "Choosing color families"],
      ["catalog-two-groups", "Две выбранные группы цвета", "Two selected color families"],
      ["catalog-green", "Каталог зелёных оттенков", "Green colors in the catalog"],
      ["catalog-filter-reset", "Сброс фильтров перед\u00a0применением", "Resetting filters before applying"],
    ],
  },
  {
    id: "paint",
    title: ["Мои краски", "My Paints"],
    screens: [
      ["paint-sets", "Список наборов", "Paint set list"],
      ["paints", "Краски внутри набора", "Paints in a set"],
      ["paint-details", "Детали краски", "Paint details"],
      ["paint-new-set", "Создание набора", "Creating a paint set"],
      ["paint-camera", "Фото красок", "Taking a photo of paints"],
      ["paint-scan", "Выбор нескольких красок на\u00a0фото", "Choosing several paints from a photo"],
      ["paint-added", "Набор после добавления красок", "Paint set after adding swatches"],
      ["paint-set-actions", "Меню действий с\u00a0набором", "Paint set actions"],
      ["paint-set-edit", "Редактирование набора", "Editing a paint set"],
      ["paint-set-delete", "Подтверждение удаления набора", "Confirming paint set deletion"],
      ["paint-actions", "Меню действий с\u00a0краской", "Paint actions"],
      ["paint-edit", "Редактирование краски", "Editing a paint"],
      ["paint-delete", "Подтверждение удаления краски", "Confirming paint deletion"],
      ["paint-empty", "Нет сохранённых наборов", "No saved paint sets"],
      ["paint-accuracy", "Пояснение о\u00a0цвете краски", "Paint color accuracy notice"],
    ],
  },
];

const allScreens = screenGroups.flatMap(group => group.screens);
const screenCategories = [{id: "all", title: ["Все", "All"], screens: allScreens}, ...screenGroups];

function ProductScreens({ru}: {ru: boolean}) {
  const [active, setActive] = useState("all");
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{pointer: number; x: number; left: number} | null>(null);
  const group = screenCategories.find(item => item.id === active) ?? screenCategories[0];
  const locale = ru ? 0 : 1;
  const move = (direction: -1 | 1) => {
    const element = track.current;
    const card = element?.firstElementChild;
    if (!element || !card) return;

    const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    element.scrollBy({left: direction * step, behavior: "instant"});
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const element = event.currentTarget;
    drag.current = {pointer: event.pointerId, x: event.clientX, left: element.scrollLeft};
    element.setPointerCapture(event.pointerId);
  };

  const dragTrack = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = drag.current;
    if (gesture?.pointer !== event.pointerId) return;
    event.currentTarget.scrollLeft = gesture.left + gesture.x - event.clientX;
  };

  useEffect(() => {
    track.current?.scrollTo({left: 0, behavior: "instant"});
  }, [active]);

  return <section className="colorist-section colorist-gallery" aria-labelledby="colorist-product">
    <h2 id="colorist-product" className="colorist-heading">{ru ? "Экраны приложения" : "App screens"}</h2>
    <div className="graphic-gallery-head colorist-gallery-head">
      <div className="graphic-filters" role="group" aria-label={ru ? "Разделы Colorist" : "Colorist sections"}>
        {screenCategories.map(item => <button key={item.id} type="button" className={active === item.id ? "is-active" : ""}
          aria-pressed={active === item.id} onClick={() => setActive(item.id)}>
          {item.title[locale]}<span>{String(item.screens.length).padStart(2, "0")}</span>
        </button>)}
      </div>
      <div className="slider-controls without-count"><div>
        <button type="button" onClick={() => move(-1)} aria-label={ru ? "Предыдущие карточки" : "Previous cards"}><ArrowIcon direction="left"/></button>
        <button type="button" onClick={() => move(1)} aria-label={ru ? "Следующие карточки" : "Next cards"}><ArrowIcon direction="right"/></button>
      </div></div>
    </div>
    <div className="card-slider-track colorist-gallery-track" ref={track} role="region"
      aria-label={ru ? "Карточки экранов приложения" : "App screen cards"}
      onPointerDown={startDrag} onPointerMove={dragTrack}
      onLostPointerCapture={() => { drag.current = null; }}
      onDragStart={event => event.preventDefault()}>
      {group.screens.map(([name, titleRu, titleEn]) => <div className="colorist-gallery-card" key={name} data-slide>
        <Screen name={name} alt={ru ? titleRu : titleEn}/>
      </div>)}
    </div>
  </section>;
}

const surveyRatings = [
  ["Сохранение распознанных цветов", "Saving sampled colors", 10, 10],
  ["Создание своих палитр", "Creating custom palettes", 10, 10],
  ["Поиск похожих цветов", "Finding similar colors", 3, 10],
  ["Поддержка цветовых пространств", "Support for color spaces", 10, 5],
  ["Определение цветов на фото", "Identifying colors in photos", 9, 5],
  ["Названия цветов", "Color names", 8, 7],
  ["Анализ цветовой схемы", "Analyzing a color scheme", 9, 6],
  ["Генерация цветовых схем", "Generating color schemes", 8, 4],
  ["Экспорт цветов", "Exporting colors", 8, 8],
  ["Коррекция цвета", "Adjusting colors", 8, 7],
] as const;

const redesignChanges = [
  ["Дизайн-система iOS", "iOS design system", "SF Pro, системный выбор цвета, меню и листы действий.", "SF Pro, system color picker, menus, and action sheets."],
  ["Главная и навигация", "Home and navigation", "Палитра дня и подборки на главной, инструменты в нижней навигации.", "Daily palette and collections on Home, tools in the bottom navigation."],
  ["Первый запуск", "Getting started", "Отдельные экраны знакомства с цветом, палитрами и смешиванием.", "Separate onboarding screens for color sampling, palettes, and mixing."],
  ["От фото к палитре", "From photo to palette", "Сохранение оттенка в палитру прямо из карточки цвета.", "Save a shade to a palette directly from its color card."],
  ["Редактор палитр", "Palette editor", "Точки отбора на фото, ручной выбор цвета, поиск и экспорт.", "Photo sampling points, manual color selection, search, and export."],
  ["Каталог Pantone", "Pantone catalog", "Поиск по коду, фильтры по группам, подборки и избранное.", "Code search, color-family filters, collections, and favorites."],
  ["Мои краски", "My Paints", "Наборы физических красок и выбор нескольких образцов с фото.", "Physical paint sets and multiple samples from one photo."],
  ["Смешивание красок", "Mixing paints", "В карте сценариев смешивание связано с найденным оттенком и сохранёнными красками.", "The user flows link mixing to sampled shades and saved paints."],
] as const;

export function ColoristCase({ru}: {ru: boolean}) {

  return <article className="colorist-case">
    <a className="case-back" href="/work"><ArrowIcon direction="left"/>{ru ? "ВСЕ КЕЙСЫ" : "ALL CASES"}</a>
    <header className="colorist-intro">
      <div className="colorist-title">
        <h1>Colorist<span>.</span></h1>
        <div className="colorist-title-copy">
          <p>{ru ? "Приложение для\u00a0работы с\u00a0цветом" : "An app for working with color"}</p>
          <p>{ru ? "Для дизайнеров, художников и\u00a0людей с\u00a0нарушениями цветовосприятия." : "A tool for designers, artists, and people with color vision deficiencies."}</p>
        </div>
      </div>
      <dl className="colorist-meta">
        <div><dt>{ru ? "Роль" : "Role"}</dt><dd>{ru ? "Продуктовый дизайнер" : "Product designer"}</dd></div>
        <div><dt>{ru ? "Платформа" : "Platform"}</dt><dd>iOS</dd></div>
        <div><dt>{ru ? "Проект" : "Project"}</dt><dd>{ru ? "Личный проект · 2024–2026" : "Personal project · 2024–2026"}</dd></div>
      </dl>
      <figure className="colorist-hero">
        <Image unoptimized priority src="/work/colorist/cover-render.jpg" alt={ru ? "Стартовый экран Colorist на серебристом iPhone" : "Colorist onboarding on a silver iPhone"} width={1800} height={1350}/>
      </figure>
    </header>

    <ProjectStages ru={ru}/>
    <ColoristFeatures ru={ru}/>
    <ProductScreens ru={ru}/>
    <ColoristFlows ru={ru}/>
    <ColoristPalette ru={ru}/>

    <section className="colorist-section" aria-labelledby="colorist-research">
      <h2 id="colorist-research" className="colorist-heading">{ru ? "Исследование" : "Research"}</h2>
      <div className="colorist-research-grid">
        <section className="colorist-research-survey">
          <div className="colorist-research-intro">
            <h3>{ru ? "Что важно пользователям" : "What users valued"}</h3>
            <p>{ru ? "Фокус-группа из 34 человек оценила функции Colorist по десятибалльной шкале." : "A focus group of 34 rated Colorist features on a ten-point scale."}</p>
          </div>
          <table className="colorist-survey">
            <thead><tr><th scope="col">{ru ? "Функция" : "Feature"}</th><th scope="col">{ru ? "Нарушение цвето\u00adвосприятия" : "Color vision deficiency"}</th><th scope="col">{ru ? "Дизайнеры" : "Designers"}</th></tr></thead>
            <tbody>{surveyRatings.map(([russian, english, colorVision, designers]) => <tr key={english}>
              <th scope="row">{ru ? russian : english}</th>{[colorVision, designers].map((rating, group) => <td key={group}>
                <div className="colorist-survey-rating">
                  <span aria-hidden="true"><i style={{width: `${rating * 10}%`}}/></span>
                  <b>{rating}</b>
                </div>
              </td>)}
            </tr>)}</tbody>
          </table>
        </section>
        <section className="colorist-research-test">
          <div className="colorist-test-intro">
            <h3>{ru ? "Тест первого прототипа" : "First prototype test"}</h3>
          <p>{ru ? "31 участник, в том числе 20 студентов-дизайнеров и 4 человека с нарушением цветовосприятия." : "31 participants, including 20 design students and 4 people with color vision deficiency."}</p>
          </div>
          <dl className="colorist-stats">
            <div><dt>{ru ? "Назвали симуляцию зрения очень полезной" : "Found color vision simulation very useful"}</dt><dd>74%</dd></div>
            <div><dt>{ru ? "Столкнулись с трудностями в навигации" : "Had trouble navigating"}</dt><dd>42%</dd></div>
            <div><dt>{ru ? "Оценили дизайн на 9 или 10 из 10" : "Rated the design 9 or 10 out of 10"}</dt><dd>82%</dd></div>
          </dl>
          <div className="colorist-research-changes">
          <h4>{ru ? "Что изменилось в редизайне" : "What changed in the redesign"}</h4>
          <dl>{redesignChanges.map(([russian, english, detailRu, detailEn]) => <div key={english}>
            <dt>{ru ? russian : english}</dt><dd>{ru ? detailRu : detailEn}</dd>
          </div>)}</dl>
          </div>
        </section>
        <section className="colorist-research-visual" aria-labelledby="colorist-research-style">
          <div className="colorist-research-mark">
            <Image unoptimized src="/work/colorist/brand-mark.svg" width={80} height={80}
              alt={ru ? "Фирменный знак Colorist" : "Colorist brand mark"}/>
          </div>
          <div className="colorist-research-mark-copy">
            <h3 id="colorist-research-style">{ru ? "Фирменный знак" : "Brand mark"}</h3>
            <p>{ru ? "Опрос по семи вариантам, нарисованным вручную" : "Survey of seven hand-drawn options"}</p>
            <div className="colorist-research-mark-score">{ru ? "8,9" : "8.9"} <span>/ 10</span></div>
          </div>
        </section>
      </div>
    </section>

    <ColoristUIKits ru={ru}/>
  </article>;
}

function ProjectStages({ru}: {ru: boolean}) {
  const stages = ru ? [
    ["UX-исследования", "Анализ конкурентов", "Целевая аудитория", "Задачи продукта"],
    ["Проектирование", "Карта приложения", "Пользовательские сценарии", "Разработка UI-кита"],
    ["Прототипирование", "Интерактивный прототип", "Тестирование прототипа"],
  ] : [
    ["Research", "Competitors", "Audience", "Survey"],
    ["Design", "App structure", "User flows", "UI kit"],
    ["Prototyping", "Interactive prototype", "Testing", "Redesign"],
  ];
  return <section className="colorist-section" aria-labelledby="colorist-stages">
    <h2 id="colorist-stages" className="colorist-heading">{ru ? "Этапы проекта" : "Project stages"}</h2>
    <ol className="colorist-stages">
      {stages.map(([title, ...details]) => <li key={title}>
        <h3>{title}</h3>
        <ul>{details.map(detail => <li key={detail}>{detail}</li>)}</ul>
      </li>)}
    </ol>
  </section>;
}

function ColoristFeatures({ru}: {ru: boolean}) {
  return <section className="colorist-section" aria-labelledby="colorist-features">
    <h2 id="colorist-features" className="colorist-heading">{ru ? "Возможности приложения" : "What the app does"}</h2>
    <div className="colorist-feature-grid">
      <Image unoptimized className="colorist-today-render" src="/work/colorist/today-render.jpg" alt={ru ? "Экран «Сегодня» с\u00a0палитрой дня и\u00a0подборками на iPhone" : "The Today screen with the daily palette and collections on iPhone"} width={1440} height={1080}/>
      <div className="colorist-feature-list">
        <article><h3>{ru ? "Главный экран" : "Home screen"}</h3><p>{ru ? "На\u00a0главной можно посмотреть палитру дня, обновить её или сохранить в\u00a0избранное, открыть тематические подборки и\u00a0посмотреть готовые сочетания двух цветов." : "On the home screen, you can view, refresh, or favorite the daily palette, browse themed collections, and explore ready-made two-color combinations."}</p></article>
        <article><h3>{ru ? "Цвет из\u00a0фотографии" : "Color from a photo"}</h3><p>{ru ? "Выбери точку на\u00a0снимке, чтобы узнать название оттенка, его HEX, RGB и\u00a0HSL и\u00a0увидеть близкие цвета Pantone." : "Pick a point in a photo to see the color name, HEX, RGB, and HSL values, and nearby Pantone colors."}</p></article>
        <article><h3>{ru ? "Свои палитры" : "Custom palettes"}</h3><p>{ru ? "Собери оттенки вручную или из\u00a0фотографии. Палитру можно отредактировать и\u00a0экспортировать." : "Build a palette by hand or from a photo, then edit and export it."}</p></article>
        <article><h3>{ru ? "Каталог и\u00a0мои краски" : "Catalog and my paints"}</h3><p>{ru ? "Ищи Pantone по\u00a0коду или группе оттенков и\u00a0собирай наборы физических красок." : "Search Pantone by code or color family and organize your own sets of physical paints."}</p></article>
      </div>
    </div>
  </section>;
}

type FlowNode = [x: number, y: number, ru: string, en: string, kind?: "end" | "decision"];
type FlowEdge = [from: number, to: number, ru?: string, en?: string, bend?: number, exit?: "bottom"];

const coloristFlows: {title: [string, string]; nodes: FlowNode[]; edges: FlowEdge[]}[] = [
  {
    title: ["Первый запуск", "First launch"],
    nodes: [[80,100,"Запуск","Launch","end"],[248,100,"Знакомство","Onboarding"],[416,100,"Обязательный вход","Required sign-in"],[584,100,"Пройти тест?","Take the test?","decision"],[836,224,"Тест цветовосприятия","Color vision test"],[1004,224,"Результат теста","Test result"],[1172,100,"Главная","Home","end"]],
    edges: [[0,1],[1,2],[2,3],[3,6,"Нет","No"],[3,4,"Да","Yes"],[4,5],[5,6]],
  },
  {
    title: ["Определение цвета", "Color sampling"],
    nodes: [[72,142,"Определить цвет","Identify color","end"],[226,142,"Источник?","Source?","decision"],[474,66,"Выбрать фото","Select photo"],[628,66,"Просмотр фото","Preview photo"],[474,220,"Есть доступ?","Camera access?","decision"],[226,320,"Открыть настройки","Open settings"],[628,220,"Камера и снимок","Camera and capture"],[782,142,"Выбор точки","Pick a point"],[936,142,"Результат цвета","Color result"],[1090,142,"Что дальше?","Next action?","decision"],[1342,50,"Цвет сохранён","Color saved","end"],[1342,142,"В палитре","In palette","end"],[1342,234,"Смешивание","Mixing","end"]],
    edges: [[0,1],[1,2,"Галерея","Gallery"],[2,3],[1,4,"Камера","Camera",300],[4,5,"Нет","No",undefined,"bottom"],[4,6,"Да","Yes"],[3,7],[6,7],[7,8],[8,9],[9,10,"Сохранить","Save"],[9,11,"В палитру","Add"],[9,12,"Смешать","Mix"]],
  },
  {
    title: ["Создание палитры", "Palette creation"],
    nodes: [[70,225,"Палитры","Palettes","end"],[218,225,"Создать палитру","Create palette"],[366,225,"Источник цветов?","Color source?","decision"],[656,49,"Добавить цвета","Add colors"],[656,137,"Сделать снимок","Take a photo"],[656,225,"Выбрать фото","Select a photo"],[656,313,"Выбрать цвета","Choose colors"],[656,401,"Найти цвета","Find colors"],[816,225,"Количество цветов","Color count"],[964,225,"Готовая палитра","Generated palette"],[1112,225,"Редактор","Editor"],[1260,225,"Действие?","Action?","decision"],[1529,137,"Отправлена","Shared","end"],[1529,225,"Палитра сохранена","Palette saved","end"],[1529,313,"Экспортирована","Exported","end"]],
    edges: [[0,1],[1,2],[2,3,"Вручную","Manual"],[2,4,"Камера","Camera"],[2,5,"Галерея","Gallery"],[2,6,"Сохранённые","Saved"],[2,7,"Библиотека","Library"],[3,8],[4,8],[5,8],[6,8],[7,8],[8,9],[9,10],[10,11],[11,12,"Поделиться","Share"],[11,13,"Сохранить","Save"],[11,14,"Экспорт","Export"]],
  },
  {
    title: ["Управление красками", "Paint management"],
    nodes: [[70,145,"Сохранённое","Saved","end"],[213,145,"Вкладка «Краски»","Paints tab"],[356,145,"Добавить краску","Add paint"],[499,145,"Способ добавления?","How to add?","decision"],[913,66,"Название и цвет","Name and color"],[770,224,"Выбрать тип","Choose type"],[913,224,"Производитель","Manufacturer"],[1056,224,"Серия","Range"],[1199,224,"Цвет краски","Paint color"],[1342,145,"Карточка краски","Paint details"],[1485,145,"Сохранить","Save","end"],[1628,145,"Для смешивания","Ready to mix","end"]],
    edges: [[0,1],[1,2],[2,3],[3,4,"Вручную","Manual",576],[3,5,"Каталог","Catalog"],[5,6],[6,7],[7,8],[4,9,undefined,undefined,1266],[8,9],[9,10],[10,11]],
  },
];

const flowHalfWidth = 58;
const flowHalfHeight = 26;

function ColoristFlows({ru}: {ru: boolean}) {
  const [active, setActive] = useState(0);
  const locale = ru ? 0 : 1;
  const flow = coloristFlows[active];
  const width = Math.max(...flow.nodes.map(([x]) => x)) + 72;
  const height = Math.max(...flow.nodes.map(([, y]) => y)) + 46;
  return <section className="colorist-section" aria-labelledby="colorist-flows">
    <h2 id="colorist-flows" className="colorist-heading">{ru ? "Карта экранов" : "Screen flows"}</h2>
    <div className="colorist-switch graphic-filters" role="group" aria-label={ru ? "Сценарии приложения" : "App flows"}>
      {coloristFlows.map(({title}, index) => <button key={title[0]} type="button" className={index === active ? "is-active" : ""} aria-pressed={index === active} aria-controls="colorist-flow-current" onClick={() => setActive(index)}>{title[locale]}</button>)}
    </div>
    <div id="colorist-flow-current" className="colorist-flow-map" key={active}>
      <svg role="img" aria-label={flow.title[locale]} width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs><marker id="colorist-arrowhead" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M1 1 6 3.5 1 6" fill="none" stroke="currentColor"/></marker></defs>
        {flow.edges.map(([from,to,russian,english,bend,exit]) => {
          const [x1,y1] = flow.nodes[from];
          const [x2,y2] = flow.nodes[to];
          const direction = Math.sign(x2-x1);
          const start = x1 + direction * flowHalfWidth;
          const end = x2 - direction * (flowHalfWidth + 2);
          const label = ru ? russian : english;
          const mid = bend ?? start + (end - start) * (label ? .28 : .5);
          const turn = Math.sign(y2 - y1);
          const radius = Math.min(12, Math.abs(mid - start), Math.abs(end - mid), Math.abs(y2 - y1) / 2);
          const sharedFork = turn === 0 && label && flow.edges.some(([source,target,branch]) =>
            source === from && branch && flow.nodes[target][0] === x2 && flow.nodes[target][1] !== y1);
          const labelStart = exit === "bottom" ? x1 - 12 : turn === 0 && !sharedFork ? start : mid + direction * (sharedFork ? 12 : radius);
          const labelWidth = Math.abs(end - labelStart);
          const path = exit === "bottom" ? `M${x1},${y1 + 42} V${y2 - 12} Q${x1},${y2} ${x1 - 12},${y2} H${end}` : turn === 0 ? `M${start},${y1} H${end}` :
            `M${start},${y1} H${mid - direction * radius} Q${mid},${y1} ${mid},${y1 + turn * radius} V${y2 - turn * radius} Q${mid},${y2} ${mid + direction * radius},${y2} H${end}`;
          return <g key={`${from}-${to}`}>
            <path className="colorist-flow-wire" d={path} markerEnd="url(#colorist-arrowhead)"/>
            {label && <foreignObject className="colorist-flow-edge-label" x={Math.min(labelStart, end)} y={y2 - 11} width={labelWidth} height={22}>
              <div className="colorist-flow-edge-caption"><span>{label}</span></div>
            </foreignObject>}
          </g>;
        })}
        {flow.nodes.map(([x,y,russian,english,kind]) => {
          const text = ru ? russian : english;
          const words = text.split(" ");
          const split = text.length > (kind === "decision" ? 12 : 16) && words.length > 1 ? (kind === "decision" ? 1 : Math.ceil(words.length/2)) : words.length;
          return <g key={russian} transform={`translate(${x} ${y})`} className={kind === "end" ? "colorist-flow-terminal" : undefined}>
            {kind === "decision"
              ? <path className="colorist-flow-node" d="M-58 0 0-42 58 0 0 42Z"/>
              : <rect className="colorist-flow-node" x={-flowHalfWidth} y={-flowHalfHeight} width={flowHalfWidth*2} height={flowHalfHeight*2} rx={kind === "end" ? 26 : 14}/>}
            <text className="colorist-flow-node-label" y={split < words.length ? -7 : 0}>{words.slice(0,split).join(" ")}
              {split < words.length && <tspan x="0" dy="15">{words.slice(split).join(" ")}</tspan>}
            </text>
          </g>;
        })}
      </svg>
    </div>
  </section>;
}

const interfaceColors = [
  ["#191919", "Основной текст и активные элементы", "Primary text and active elements"],
  ["#FFFFFF", "Основной фон экранов", "Main screen background"],
  ["#FF3344", "Фирменный акцент в знаке и иллюстрациях", "Brand accent in the app icon and illustrations"],
  ["#F5F5F7", "Подложки карточек и групп", "Card and group backgrounds"],
];

type StatuePoint = {id: number; x: number; y: number; color: string};

function StatuePicker({ru}: {ru: boolean}) {
  const [points, setPoints] = useState<StatuePoint[]>([]);
  const [activeSwatch, setActiveSwatch] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const layer = useRef<HTMLDivElement>(null);
  const pixels = useRef<CanvasRenderingContext2D | null>(null);
  const nextId = useRef(0);
  const drag = useRef<{id: number; pointer: number} | null>(null);

  function sample(x: number, y: number) {
    const context = pixels.current;
    if (!context) return null;
    const {width, height} = context.canvas;
    const pixel = context.getImageData(Math.min(width - 1, Math.floor(x * width)), Math.min(height - 1, Math.floor(y * height)), 1, 1).data;
    return `#${Array.from(pixel.slice(0, 3), value => value.toString(16).padStart(2, "0")).join("")}`;
  }

  function position(clientX: number, clientY: number) {
    const bounds = layer.current!.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (clientY - bounds.top) / bounds.height));
    return {x, y, color: sample(x, y)};
  }

  function pickAutomaticShades() {
    if (!pixels.current) return;
    const automatic = [[.48,.21],[.54,.39],[.37,.52],[.62,.57],[.47,.68]].flatMap(([x,y]) => {
      const color = sample(x, y);
      return color ? [{id: nextId.current++, x, y, color}] : [];
    });
    setPoints(automatic);
  }

  return <figure className="colorist-statue">
    <Reorder.Group as="ol" axis="y" values={points} onReorder={setPoints} layoutScroll
      className="colorist-statue-swatches" aria-label={ru ? "Выбранные цвета" : "Selected colors"}>
      {points.map((point, index) => <Reorder.Item key={point.id} value={point} layout="position"
        dragMomentum={false} dragTransition={{bounceStiffness: 850, bounceDamping: 55}}
        transition={{duration: reduceMotion ? 0 : .12, ease: "easeOut"}}
        onDragStart={() => setActiveSwatch(point.id)} onDragEnd={() => setActiveSwatch(null)}
        data-dragging={activeSwatch === point.id}>
        <button type="button" style={{backgroundColor: point.color}}
          aria-label={ru ? `Оттенок ${index + 1}. Стрелки вверх и вниз меняют порядок` : `Shade ${index + 1}. Use up and down arrows to reorder`}
          onKeyDown={event => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            const target = index + (event.key === "ArrowUp" ? -1 : 1);
            if (target < 0 || target >= points.length) return;
            const reordered = [...points];
            reordered.splice(index, 1);
            reordered.splice(target, 0, point);
            setPoints(reordered);
          }}/>
      </Reorder.Item>)}
    </Reorder.Group>
    <div className="colorist-statue-portrait">
      <div ref={layer} className="colorist-statue-layer">
        <Image unoptimized draggable={false} src="/work/colorist/statue.png"
          alt={ru ? "Статуя в красно-розовом свете" : "Classical statue in red and pink light"} width={865} height={936}
          onLoad={({currentTarget: image}) => {
            const canvas = document.createElement("canvas");
            canvas.width = image.naturalWidth;
            canvas.height = image.naturalHeight;
            const context = canvas.getContext("2d", {willReadFrequently: true});
            if (!context) return;
            // Sample the PNG composited over the same black backdrop as the preview.
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, 0, 0);
            pixels.current = context;
            pickAutomaticShades();
          }}/>
        <button type="button" className="colorist-statue-add" aria-label={ru ? "Добавить оттенок с изображения" : "Add a shade from the image"}
          onClick={event => {
            const bounds = event.currentTarget.closest(".colorist-statue-portrait")!.getBoundingClientRect();
            const {x,y,color} = event.detail ? position(event.clientX,event.clientY) : position(bounds.left + bounds.width / 2,bounds.top + bounds.height / 2);
            if (!color) return;
            const id = nextId.current++;
            setPoints(current => current.length < 16 ? [...current, {id,x,y,color}] : current);
          }}/>
        {points.map(({id,x,y,color}) => <button key={id} type="button" className="colorist-statue-point"
          aria-label={ru ? `Переместить точку оттенка ${color}` : `Move shade point ${color}`}
          style={{left: `${x * 100}%`, top: `${y * 100}%`, color}}
          onPointerDown={event => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = {id, pointer: event.pointerId};
          }}
          onPointerMove={event => {
            if (drag.current?.id !== id || drag.current.pointer !== event.pointerId) return;
            const bounds = event.currentTarget.closest(".colorist-statue-portrait")!.getBoundingClientRect();
            const next = position(Math.max(bounds.left + 10, Math.min(bounds.right - 10, event.clientX)), Math.max(bounds.top + 10, Math.min(bounds.bottom - 10, event.clientY)));
            if (next.color) setPoints(current => current.map(point => point.id === id ? {id, x: next.x, y: next.y, color: next.color!} : point));
          }}
          onLostPointerCapture={() => { drag.current = null; }}/>)}
      </div>
      <button type="button" className="colorist-statue-auto" onClick={pickAutomaticShades}
        aria-label={ru ? "Автоматически подобрать оттенки" : "Pick shades automatically"}>
        {ru ? "Авто" : "Auto"}
      </button>
    </div>
  </figure>;
}

function ColoristPalette({ru}: {ru: boolean}) {
  return <section className="colorist-section" aria-labelledby="colorist-palette">
    <h2 id="colorist-palette" className="colorist-heading">{ru ? "Цвет в\u00a0Colorist" : "Color in Colorist"}</h2>
    <ul className="colorist-interface-palette">{interfaceColors.map(([hex, russian, english]) => <li key={hex}>
      <span className="colorist-palette-chip" style={{backgroundColor: hex}}/>
      <code>{hex}</code>
      <span>{ru ? russian : english}</span>
    </li>)}</ul>
    <div className="colorist-visual-pair">
      <StatuePicker ru={ru}/>
    <figure className="colorist-palette-mockup">
      <Image unoptimized src="/work/colorist/palette-render.png" alt={ru ? "Два iPhone показывают выбор оттенков из\u00a0фотографии и\u00a0готовую палитру" : "Two iPhones show photo color sampling and the finished palette"} width={1440} height={1080}/>
    </figure>
    </div>
  </section>;
}

const coloristTypeScale = [
  ["Заголовок", "Title", 24, 29, 590],
  ["Раздел", "Section", 17, 22, 590],
  ["Текст", "Body", 15, 20, 400],
  ["Акцент", "Emphasis", 15, 20, 590],
  ["Кнопка", "Button", 16, 21, 590],
  ["Подпись", "Caption", 13, 18, 400],
  ["Мелкий текст", "Small text", 12, 16, 400],
] as const;

function ColoristUIKits({ru}: {ru: boolean}) {
  return <section className="colorist-section" aria-labelledby="colorist-system">
    <div className="colorist-kit-header">
      <h2 id="colorist-system">{ru ? "UI-кит Colorist" : "Colorist UI kit"}</h2>
      <PortfolioLink className="colorist-kit-link" href={`${figma}?node-id=5499-4720`}
        label={ru ? "Дизайн-система в Figma" : "Design system in Figma"} full newTab/>
    </div>
    <div className="colorist-kit-grid">
      <section className="colorist-kit-card colorist-kit-foundation-card">
        <h3>{ru ? "Типографика" : "Typography"}</h3>
        <div className="colorist-kit-type-specimen">
          <span aria-hidden="true">{ru ? "Аа" : "Aa"}</span>
          <strong>SF Pro</strong>
        </div>
        <dl className="colorist-type-scale">{coloristTypeScale.map(([russian, english, size, lineHeight, fontWeight]) =>
          <div key={english}>
            <dt style={{fontSize: size, lineHeight: `${lineHeight}px`, fontWeight}}>{ru ? russian : english}</dt>
            <dd>{size}/{lineHeight} · {fontWeight === 590 ? "Semibold" : "Regular"}</dd>
          </div>
        )}</dl>
      </section>
      <section className="colorist-kit-card colorist-kit-foundation-card">
        <h3>{ru ? "Размеры и сетка" : "Dimensions and spacing"}</h3>
        <dl className="colorist-dimension-pair">
          <div><dt>{ru ? "Поля экрана" : "Screen margins"}</dt><dd>20</dd></div>
          <div><dt>{ru ? "Мин. зона нажатия" : "Min. touch target"}</dt><dd>44 × 44</dd></div>
          <div><dt>{ru ? "Высота поля" : "Input height"}</dt><dd>48</dd></div>
          <div><dt>{ru ? "Высота кнопок M / L" : "M / L button heights"}</dt><dd>50 / 56</dd></div>
        </dl>
        <figure className="colorist-dimension-scale">
          <figcaption>{ru ? "Интервалы" : "Spacing"}</figcaption>
          <ul>{[4, 8, 12, 16, 20, 24, 32].map(size => <li key={size}><span style={{height: size}} aria-hidden="true"/><code>{size}</code></li>)}</ul>
        </figure>
        <figure className="colorist-dimension-scale colorist-radius-scale">
          <figcaption>{ru ? "Радиусы" : "Radii"}</figcaption>
          <ul>{[8, 12, 16, 20, 24].map(size => <li key={size}><span style={{borderRadius: `${size / 52 * 100}%`}} aria-hidden="true"/><code>{size}</code></li>)}</ul>
        </figure>
      </section>
    </div>
  </section>;
}
