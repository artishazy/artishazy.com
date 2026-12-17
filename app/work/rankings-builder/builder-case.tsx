"use client";

import Image from "next/image";
import {useEffect, useRef, useState, type ReactNode} from "react";
import {ArrowIcon, PortfolioLink} from "../../components";
import {CaseStudyHeader, CaseStudyStages} from "../case-study";
import {Switch} from "./builder-switch";
import "./builder-case.css";

type Translate = (ru: string, en: string) => string;
const media = "/work/rankings-builder/";
const figma = "https://www.figma.com/design/TeiQJqa4EVQF5sKnjIWP1h/Portfolio-Ux-Ui?node-id=6343-49108";

function Shot({file, width, height, alt, priority = false}: {
  file: string;
  width: number;
  height: number;
  alt: string;
  priority?: boolean;
}) {
  return <Image src={media + file + ".png"} width={width} height={height} unoptimized
    alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}/>;
}

function Exhibit({variant, caption, children}: {variant: string; caption: string; children: ReactNode}) {
  return <figure className="ranking-frame rb-exhibit">
    <div className={"rb-board rb-" + variant}>{children}</div>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function Features({items}: {items: [string, string][]}) {
  return <div className="case-study-feature-list">
    {items.map(([title, text]) => <article key={title}>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>)}
  </div>;
}

function CardTitle({title, children}: {title: string; children: ReactNode}) {
  return <div className="rb-intro">
    <h3>{title}</h3>
    <p>{children}</p>
  </div>;
}

function Cover({ru, t}: {ru: boolean; t: Translate}) {
  return <CaseStudyHeader ru={ru} title={ru ? <>Конструк<span className="rb-kern">тор</span></> : "Ranking Builder"}
    subtitle={t("Редактор финансовых рейтингов Exnode", "A builder for financial rankings at Exnode")}
    description={t("Я отвечал за три раздела — таблицу, текстовые блоки и баннеры.", "I designed the table, text blocks and banner editor.")}
    facts={[
      [t("Роль", "Role"), t("Продуктовый дизайнер", "Product designer")],
      [t("Платформа", "Platform"), t("Веб", "Web")],
      [t("Статус", "Status"), t("Запущено", "Launched")],
      [t("Команда", "Team"), t("Два дизайнера, аналитик и разработчики", "Two designers, an analyst and engineers")],
    ]}>
    <div className="rb-workspace">
      <Shot file="composite-table" width={2880} height={1624} priority
        alt={t("Предпросмотр рейтинга в конструкторе. Выделен столбец «Получаете».", "Ranking preview in the builder with the You receive column highlighted.")}/>
      <span className="rb-selection" aria-hidden="true">
        <svg viewBox="0 0 40 44"><path d="M4 3 36 26 21 27 12 40Z"/></svg>
      </span>
    </div>
    <div className="rb-inspector">
      <Shot file="composite-detail" width={1200} height={1328} priority
        alt={t("В одной ячейке собраны сумма, валюта и город. Для города выбран вид тега.", "An editor combines an amount, currency and city in one cell and styles the city as a tag.")}/>
    </div>
  </CaseStudyHeader>;
}

function Brief({ru, t}: {ru: boolean; t: Translate}) {
  return <>
    <section className="case-study-section" id="builder-task">
      <h2 className="case-study-heading">{t("Задача", "The challenge")}</h2>
      <div className="case-study-feature-grid rb-overview">
        <div className="rb-public">
          <Shot file="public-ranking" width={2880} height={1600}
            alt={t("Рейтинг сервисов для оплаты зарубежных подписок. Сервисы можно сравнить по комиссии, способу оплаты и оценке.", "A ranking of services for paying for overseas subscriptions, with fees, payment methods and ratings.")}/>
        </div>
        <Features items={[
          [t("Как запускали рейтинги", "How rankings went live"),
            t("Редакторы ждали разработчиков или собирали страницы в Тильде. Одни и те же блоки на соседних страницах выглядели по-разному.", "Editors waited for developers or built pages in Tilda. The same blocks looked different from one ranking to the next.")],
          [t("Что нужно редактору", "What editors needed"),
            t("Собрать рейтинг из готовых блоков и проверить до публикации, как посетители увидят таблицу, условия и рекламу.", "Editors needed to build a ranking from reusable blocks and preview the table, terms and ads before publishing.")],
          [t("Общая таблица", "One table, several rankings"),
            t("Одна таблица может стоять в нескольких рейтингах. Я показал редактору, какие страницы затронет удаление столбца.", "Several rankings can use the same table. I had to show editors which other pages would lose a column if they deleted it here.")],
        ]}/>
      </div>
    </section>
    <CaseStudyStages id="builder-stages" ru={ru} stages={[
      [t("Анализ", "Analysis"), t("Требования аналитика", "Requirements"), t("Сценарии редактора", "Editor workflows"), t("Зависимости данных", "Data dependencies")],
      [t("Проектирование", "Design"),
        {label: t("Таблица", "Table"), href: "#builder-table"},
        {label: t("Текстовые блоки", "Text blocks"), href: "#builder-content"},
        {label: t("Зоны баннера", "Banner zones"), href: "#builder-banner"}],
      [t("Прототип", "Prototyping"),
        {label: t("Удаление столбца", "Column deletion"), href: "#builder-dependencies"},
        {label: t("Предпросмотр", "Preview"), href: "#builder-preview"},
        {label: t("Порядок слоёв", "Layer order"), href: "#builder-layers"}],
    ]}/>
  </>;
}

function Dependencies({t}: {t: Translate}) {
  const [perUrl, setPerUrl] = useState(false);
  const shared = "/ratings/forex";
  const routes = [
    ["/ratings/forex/commission", shared],
    ["/ratings/crypto/commission", perUrl ? "/ratings/crypto" : shared],
    ["/compare/brokers/commission", perUrl ? t("Ответ 404", "404 response") : shared],
  ];
  return <section className="case-study-section" id="builder-dependencies">
    <h2 className="case-study-heading">{t("Скрытие и удаление столбца", "Hiding and deleting a column")}</h2>
    <div className="rb-grid rb-impact">
      <article className="case-study-panel rb-panel">
        <CardTitle title={t("Скрыть на странице", "Hide on one page")}>
          {t("Иногда столбец лишний только в одном рейтинге. Я добавил выбор страниц, где его нужно скрыть. Данные в таблице сохраняются.", "Sometimes a column is only redundant in one ranking. I let editors choose the pages where it should be hidden. All values stay in the table.")}
        </CardTitle>
        <div className="rb-hide">
          <Shot file="hide-detail" width={1200} height={504}
            alt={t("В окне «Скрыть Slug» выбрана только текущая страница", "Only the current page is selected in the Hide Slug dialog")}/>
        </div>
      </article>
      <article className="case-study-panel rb-panel rb-delete">
        <CardTitle title={t("Удалить из таблицы", "Delete from the table")}>
          {t("При удалении столбец исчезнет из всех рейтингов. Я сверился с требованиями аналитика и вывел в окне подтверждения связанные фильтры и ссылки.", "At a design review the team asked what would happen to the other rankings. I checked the requirements and listed affected filters and links in the confirmation dialog.")}
        </CardTitle>
        <div className="rb-confirm">
          <div aria-hidden={perUrl}>
            <Shot file="delete-detail" width={1200} height={1320}
              alt={t("Перед удалением «Суммы» для трёх адресов выбран один путь /ratings/forex", "Before deleting Amount, the editor redirects all three URLs to /ratings/forex")}/>
          </div>
          <div aria-hidden={!perUrl}>
            <Shot file="workflow/delete-per-url" width={648} height={902}
              alt={t("По отдельности выбраны рейтинг Forex, рейтинг криптовалют и ответ 404", "The destinations are the Forex ranking, the crypto ranking and a 404 response")}/>
          </div>
        </div>
      </article>
      <article className="case-study-panel rb-panel rb-redirects">
        <CardTitle title={t("Куда ведут ссылки", "Where the links lead")}>
          {t("Если удалить столбец «Сумма», отключится фильтр «Сумма от». У него три ссылки. Редактор выбирает общий адрес для перехода или настраивает каждую ссылку отдельно.", "Deleting Amount disables the minimum amount filter. Editors can set one destination for all three links to the filter or handle each separately.")}
        </CardTitle>
        <Switch label={t("Перенаправление ссылок", "Redirect settings")}
          options={[t("Общий редирект", "One redirect"), t("Для каждого URL", "Per URL")]}
          target="ranking-routes" second={perUrl} select={setPerUrl}/>
        <table className="rb-table rb-routes" id="ranking-routes" aria-label={t("Ссылки после удаления", "Links after deletion")}>
          <thead><tr><th scope="col">{t("Исходный адрес", "Original URL")}</th><th scope="col">{t("После удаления", "After deletion")}</th></tr></thead>
          <tbody aria-live="polite" aria-atomic="true">
            {routes.map(([from, to]) => <tr key={from}>
              <th scope="row">{from.slice(0, from.lastIndexOf("/"))}<wbr/>{from.slice(from.lastIndexOf("/"))}<ArrowIcon direction="right"/></th>
              <td>{to}</td>
            </tr>)}
          </tbody>
        </table>
      </article>
    </div>
  </section>;
}

function RatingExample({t, preview = false}: {t: Translate; preview?: boolean}) {
  const columns = [
    [t("Комиссия", "Fee"), t("текст", "text")],
    [t("Кол-во", "Qty"), "number"],
    [t("Цена", "Price"), "range"],
    [t("Оценка", "Rating"), "rating"],
  ];
  const rows = [
    [t("от 11.4%", "from 11.4%"), "32", "1 000–2 000", "4.7"],
    ["14%", "32", t("до 1 000", "up to 1 000"), "4.7"],
    [t("до 13.1%", "up to 13.1%"), "32", "1 000–2 000", "4.7"],
  ];
  return <div className="rb-rating-example">
    <table>
      <caption>{preview ? t("На клиенте", "Customer view") : t("Данные", "Data")}</caption>
      <thead><tr>{columns.map(([label, type]) => <th key={type} scope="col">
        {label}{!preview && <small>{type}</small>}
      </th>)}</tr></thead>
      <tbody>{rows.map(([fee, quantity, price, rating]) => <tr key={fee}>
        <td>{fee}</td><td>{quantity}</td><td>{price}</td>
        <td>{preview ? <span>{rating}<small>{t("Хорошо", "Good")}</small></span> : rating}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

function FieldExamples({t}: {t: Translate}) {
  const preview = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const revealPreview = () => {
      if (location.hash !== "#builder-preview" || !preview.current) return;
      preview.current.open = true;
      preview.current.scrollIntoView({block: "start"});
    };
    revealPreview();
    window.addEventListener("hashchange", revealPreview);
    return () => window.removeEventListener("hashchange", revealPreview);
  }, []);

  return <div className="rb-more">
    <details>
      <summary>{t("Как столбцы связаны со строками и фильтрами?", "How do columns shape rows and filters?")}</summary>
      <div className="case-study-feature-grid rb-pair rb-fields">
        <div className="rb-copy">
          <h3>{t("Единый список статусов", "One set of statuses")}</h3>
          <p>{t("Чтобы один статус не записывали по-разному, я вынес все варианты в настройки столбца. В каждой строке редактор выбирает один из них.", "To keep status labels consistent, I put the options in the column settings. Editors choose from that list in each row.")}</p>
        </div>
        <div className="rb-copy">
          <h3>{t("Фильтры после столбцов", "Columns first, then filters")}</h3>
          <p>{t("Я предложил настраивать фильтры, когда уже известны типы данных. Для цены подходит диапазон, для особенностей сервиса — выбор нескольких вариантов.", "I moved filter setup to the point where the data types are known. Price takes a range, while service features allow multiple selections.")}</p>
        </div>
        <Exhibit variant="status" caption={t("Настройка столбца «Статус» и выбор значения в строке", "Setting up the Status column and picking a value in a row")}>
          <Shot file="workflow/status-column" width={808} height={500} alt={t("Столбец «Статус» с одиночным выбором из трёх вариантов", "A single-choice Status column with three options")}/>
          <Shot file="workflow/status-row" width={616} height={106} alt={t("Активна, на модерации или заблокирована", "Active, pending review or blocked")}/>
        </Exhibit>
        <Exhibit variant="filters" caption={t("Для каждого фильтра видны тип и порядок в списке", "Filter types and display order")}>
          <div className="rb-filter">
            <Shot file="workflow/filter-manager" width={1479} height={835}
              alt={t("Окно управления фильтрами. Для цены выбран диапазон, для особенностей — множественный выбор.", "The filter manager shows a range for price and multiple selection for service features.")}/>
          </div>
        </Exhibit>
      </div>
    </details>
    <details>
      <summary>{t("Что исчезнет вместе с полем?", "What disappears with a field?")}</summary>
      <p>{t("Если убрать «Город» из ячейки, вместе с ним исчезнет тег «г. Москва». Я добавил предупреждение, чтобы редактор видел это до подтверждения.", "Removing City from the cell also removes the Moscow tag. I added a warning so editors can see this before confirming.")}</p>
    </details>
    <details ref={preview}>
      <summary>{t("Что видит редактор до публикации?", "What can editors preview before publishing?")}</summary>
      <p id="builder-preview">{t("Я разделил ввод данных и предпросмотр на две вкладки. Например, в первой редактор работает с числом 4.7, во второй видит, какой цвет и подпись получит оценка.", "I split editing and preview into two tabs. The first takes a number like 4.7. The second shows the colour and label that will accompany it.")}</p>
      <div className="case-study-feature-grid rb-pair">
        <RatingExample t={t}/>
        <RatingExample t={t} preview/>
      </div>
    </details>
  </div>;
}

function Table({t}: {t: Translate}) {
  const fields = [
    [t("Сумма", "Amount"), "86", t("Число", "Number"), t("Полужирный", "Semibold")],
    [t("Валюта", "Currency"), t("Наличные RUB", "Cash RUB"), t("Текст", "Text"), t("Серый текст", "Muted text")],
    [t("Город", "City"), t("г. Москва", "Moscow"), t("Текст", "Text"), t("Тег", "Tag")],
  ];
  return <section className="case-study-section" id="builder-table">
    <h2 className="case-study-heading">{t("Три поля в одной ячейке", "Three fields in one cell")}</h2>
    <div className="rb-grid rb-composite">
      <article className="case-study-panel rb-panel">
        <CardTitle title={t("Столбец «Получаете»", "The “You receive” column")}>
          {t("При сравнении обменников важно сразу увидеть, сколько денег выдадут, в какой валюте и где. Я собрал эти данные в одной ячейке.", "People comparing exchange offers need to see how much they’ll get, in which currency and where. I grouped all three fields in one cell.")}
        </CardTitle>
        <div className="rb-cell">
          <div className="rb-anatomy">{fields.map(([label, value]) =>
            <div key={label}><strong>{value}</strong><span>{label}</span></div>
          )}</div>
        </div>
        <table className="rb-table" aria-label={t("Оформление полей ячейки", "Fields and their presentation")}>
          <thead><tr>
            {[t("Поле", "Field"), t("Тип данных", "Data type"), t("Оформление", "Style")].map(label => <th key={label} scope="col">{label}</th>)}
          </tr></thead>
          <tbody>{fields.map(([label, , type, style]) => <tr key={label}>
            <th scope="row">{label}</th><td>{type}</td><td>{style}</td>
          </tr>)}</tbody>
        </table>
      </article>
      <article className="case-study-panel rb-panel">
        <CardTitle title={t("Сортировка по сумме", "Sorting by amount")}>
          {t("Из трёх полей только сумма задаёт порядок предложений. Я оставил валюту и город в списке, но отключил выбор этих полей.", "Only the amount determines the order of offers. I kept the currency and city visible in the list and disabled them as sorting options.")}
        </CardTitle>
        <div className="rb-sort">
          <Shot file="sort-detail" width={1200} height={920} alt={t("Сортировка по возрастанию суммы. Текстовые поля недоступны для выбора.", "Sort by ascending amount. The two text fields are unavailable.")}/>
        </div>
        <div className="rb-default-sort">
          <h4>{t("Сортировка по умолчанию", "Default sort order")}</h4>
          <p>{t("Если таблица уже отсортирована по цене, я предлагаю редактору два варианта. Можно сохранить текущий порядок или сортировать предложения по сумме в столбце «Получаете».", "A table can only have one default sort order. If it already sorts by Price, editors can switch to You receive or keep the existing order.")}</p>
        </div>
      </article>
    </div>
    <FieldExamples t={t}/>
  </section>;
}

function TextBlocks({t}: {t: Translate}) {
  const [active, setActive] = useState(0);
  const blocks = [
    {
      label: t("Заметка", "Note"), title: t("Как выделить условие", "Highlighting a requirement"),
      copy: t("Если регион карты и аккаунта не совпадают, код не сработает. Чтобы покупатель заметил это заранее, я вынес условие в отдельный блок. Редактор выбирает иконку и пишет текст, а шаблон задаёт фон и отступы.", "A gift card has to match the account region. To make this clear before purchase, I designed a note block. Editors choose an icon and write the copy. The template sets the background and spacing."),
      file: "workflow/note-editor", width: 600, height: 380,
      alt: t("Форма заметки с иконкой предупреждения, заголовком и текстом о регионе карты", "The note form with a warning icon, title and region requirement"),
      preview: <div className="rb-notice">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 3a2.3 2.3 0 0 1 4 0l9.1 15.3a2.3 2.3 0 0 1-2 3.5H2.9a2.3 2.3 0 0 1-2-3.5Z" fill="currentColor"/><path d="M12 8v5m0 4v.1" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
        <strong>{t("Важно строго соблюдать правило", "Before you activate the card")}</strong>
        <span>{t("Регион приобретаемой карты должен совпадать с регионом вашего аккаунта, иначе код не активируется.", "The card region must match your account region or the code won’t work.")}</span>
      </div>,
    },
    {
      label: t("Шаги", "Steps"), title: t("Как объяснить порядок действий", "Explaining a sequence"),
      copy: t("Для инструкций я разделил текст на шаги. Редактор задаёт заголовок и описание каждого шага. Чтобы изменить порядок, достаточно перетащить нужный пункт.", "I split instructions into steps with a heading and description for each one. Editors can drag any step to change the order."),
      file: "steps-form", width: 1200, height: 1608,
      alt: t("Форма шага с заголовком, описанием и маркером перемещения", "Step form with a heading, description and drag handle"),
      preview: <ol className="rb-steps">{[
        t("Выберите сервис", "Choose a service"), t("Оплатите счёт в рублях", "Pay the invoice in roubles"), t("Дождитесь подтверждения платежа", "Wait for payment confirmation"),
      ].map(step => <li key={step}>{step}</li>)}</ol>,
    },
    {
      label: t("Вопросы и ответы", "FAQ"), title: t("Как уместить длинные ответы", "Making room for long answers"),
      copy: t("Для частых вопросов я сделал раскрывающийся список. Редактор заполняет те же два поля, что и в инструкции. На странице читатель выбирает вопрос и открывает только нужный ответ.", "I used an accordion for frequently asked questions. Editors fill out the same two fields as in a step. Readers can scan the questions and open just the answers they need."),
      file: "accordion-form", width: 1200, height: 1608,
      alt: t("Настройка пункта раскрывающегося списка", "Editing an accordion item"),
      preview: <div className="rb-faq">{[
        [t("Как проверить регион карты?", "How do I check the card region?"), t("Сравните регион в описании карты с регионом в настройках аккаунта.", "Compare the region in the card description with your account settings.")],
        [t("Почему не активируется код?", "Why won’t my code work?"), t("Если регионы различаются, код этой карты не подойдёт для вашего аккаунта.", "If the regions differ, this card won’t work with your account.")],
      ].map(([question, answer], index) => <details key={question} open={index === 0}>
        <summary>{question}</summary><span>{answer}</span>
      </details>)}</div>,
    },
  ];
  const block = blocks[active];
  return <section className="case-study-section" id="builder-content">
    <h2 className="case-study-heading">{t("Текстовые блоки", "Text blocks")}</h2>
    <div className="graphic-filters rb-tabs" role="group" aria-label={t("Тип блока", "Block type")}>
      {blocks.map(({label}, index) => <button key={label} type="button" className={index === active ? "is-active" : ""}
        aria-pressed={index === active} aria-controls="rb-block-example" onClick={() => setActive(index)}>{label}</button>)}
    </div>
    <div className="case-study-feature-grid rb-block" id="rb-block-example" aria-live="polite">
      <div className="rb-form" data-full={active === 0}>
        <Shot file={block.file} width={block.width} height={block.height} alt={block.alt}/>
      </div>
      <article className="case-study-panel rb-panel">
        <CardTitle title={block.title}>{block.copy}</CardTitle>
        <div className="rb-output" key={active}>{block.preview}</div>
      </article>
    </div>
  </section>;
}

function Banner({t}: {t: Translate}) {
  const [local, setLocal] = useState(false);
  const [assembled, setAssembled] = useState(false);
  const [phone, setPhone] = useState(false);
  return <section className="case-study-section" id="builder-banner">
    <h2 className="case-study-heading">{t("Баннер из трёх зон", "A banner in three zones")}</h2>
    <div className="rb-format">
      <Switch label={t("Формат баннера", "Banner format")}
        options={[t("Десктоп", "Desktop"), t("Телефон", "Phone")]}
        target="rb-format-preview" second={phone} select={setPhone}/>
    </div>
    <div id="rb-format-preview" aria-live="polite">
      {phone ? <div className="rb-phone">
        <Shot file="workflow/banner-output-mobile" width={391} height={128}
          alt={t("На телефоне логотип над текстом, иллюстрация справа.", "On mobile the logo sits above the copy and the artwork is on the right.")}/>
      </div> : <div className="rb-banner">
        <Shot file="workflow/banner-desktop" width={1200} height={787} alt={t("Баннер Bitget. В левой зоне логотип, в центре текст, справа иллюстрация. Фон чёрный.", "Bitget banner with a logo on the left, headline in the centre and artwork on the right, on a black background.")}/>
      </div>}
    </div>
    <div className="case-study-feature-grid rb-iteration" id="builder-layers">
      <figure className="ranking-frame rb-exhibit" id="rb-layer-model">
        <div className="rb-board rb-model" data-local={local} data-assembled={assembled}>
          <div className="rb-stage" aria-hidden="true">
            <div className="rb-planes">
              <div className="rb-plane rb-back"><div/><div/><div/></div>
              <div className="rb-plane rb-art">
                <Shot file="workflow/banner-output-desktop" width={1133} height={137} alt=""/>
                {["logo", "text", "picture"].map(zone => <div key={zone}>
                  <Shot file="workflow/banner-output-desktop" width={1133} height={137} alt=""/>
                </div>)}
              </div>
              <div className="rb-plane rb-front"><div/><div/><div/></div>
            </div>
          </div>
          <button type="button" className="rb-assemble" onClick={() => setAssembled(!assembled)}>
            {assembled ? t("Показать слои", "Show layers") : t("Собрать баннер", "Assemble banner")}
          </button>
        </div>
        <figcaption className="visually-hidden" aria-live="polite">
          {assembled ? t("Логотип, текст и иллюстрация образуют единый баннер Bitget.", "The logo, copy and illustration form one continuous Bitget banner.")
            : local ? t("У каждой зоны свой порядок файлов", "Each zone has its own layer order")
            : t("Два общих слоя над зонами и под ними", "Two shared layers span all three zones")}
        </figcaption>
      </figure>
      <div className="case-study-feature-list">
        <article>
          <h3>{t("Сборка без разработчика", "Building a custom banner")}</h3>
          <p>{t("Я разделил баннер на три зоны. Дизайнер готовит прозрачные PNG, а редактор расставляет логотип, текст и иллюстрацию и выбирает фон.", "I divided the banner into three zones. The designer supplies transparent PNGs. The editor places the logo, copy and artwork and picks a background.")}</p>
        </article>
        <article>
          <h3>{t("Как менялся прототип", "How the prototype evolved")}</h3>
          <Switch label={t("Версия прототипа баннера", "Banner prototype version")}
            options={[t("v53 · Общие слои", "v53 · Shared layers"), t("v54 · Внутри зон", "v54 · By zone")]}
            second={local} select={next => {
              setLocal(next);
              setAssembled(false);
            }} target="rb-layer-model"/>
          <p aria-live="polite">{local
            ? t("В v54 я перенёс управление слоями внутрь зоны. Теперь можно поднять логотип над декором, не меняя соседние зоны.", "In v54 I moved layer controls into each zone. Editors can bring the logo forward without rearranging the other zones.")
            : t("В v53 верхний и нижний слои были общими. Чтобы поднять логотип над декором, приходилось переключаться между зоной и общими слоями.", "In v53 the top and bottom layers spanned the banner. Moving the logo in front of the artwork meant switching between zone and shared controls.")}</p>
        </article>
      </div>
    </div>
  </section>;
}

export function BuilderCase({ru}: {ru: boolean}) {
  const t: Translate = (russian, english) => ru ? russian : english;
  return <article className="case-study rb-case" lang={ru ? "ru" : "en"}>
    <Cover ru={ru} t={t}/>
    <Brief ru={ru} t={t}/>
    <Table t={t}/>
    <Dependencies t={t}/>
    <TextBlocks t={t}/>
    <Banner t={t}/>
    <section className="case-study-section" id="builder-result">
      <div className="case-study-heading-row">
        <h2>{t("Что запустили", "What shipped")}</h2>
        <PortfolioLink className="case-study-heading-link" href={figma} label={t("Макеты в Figma", "View in Figma")} full newTab/>
      </div>
      <div className="case-study-feature-grid rb-result">
        <Image className="case-study-feature-image" src="/work/rankings/builder-laptop-cover.jpg"
          width={1600} height={1000} unoptimized alt={t("Таблица рейтинга в интерфейсе конструктора", "The ranking table in the builder")}/>
        <article className="case-study-panel rb-panel">
          <CardTitle title={t("Конструктор в Exnode", "The builder at Exnode")}>
            {t("Теперь редактор сам собирает рейтинг в админке, настраивает фильтры и проверяет страницу до публикации.", "Editors can now build a ranking, configure filters and preview a page before publishing, all in the admin tool.")}
          </CardTitle>
          <div className="rb-scope">
            <div>3 <span>{t("из", "of")} 9</span></div>
            <p>{t("разделов я спроектировал для запуска", "sections I designed for launch")}</p>
          </div>
          <ul>{[t("Таблица", "Table"), t("Текстовые блоки", "Text blocks"), t("Баннер", "Banner")].map(label => <li key={label}>{label}</li>)}</ul>
        </article>
      </div>
    </section>
  </article>;
}
