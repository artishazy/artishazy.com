"use client";

import Image from "next/image";
import {useEffect, useRef, useState} from "react";
import {ArrowIcon, PortfolioLink} from "../../components";
import {CaseStudyHeader, CaseStudyStages} from "../case-study";
import "./patina.css";

const figmaUrl = "https://www.figma.com/design/TeiQJqa4EVQF5sKnjIWP1h/Portfolio-Ux-Ui?node-id=4001-221";

const screenshots = {
  persona: [248, 372],
  editorial: [1920, 1080],
  catalog: [1920, 1080],
  product: [1920, 1024],
  cart: [1920, 1080],
  sell: [1920, 1080],
  favorites: [1920, 1080],
  homepage: [1920, 1080],
  "mood-archive": [1325, 1035],
  "mood-style": [1180, 873],
  orders: [1920, 1080],
  "mega-menu": [1600, 900],
  "editorial-grid": [1920, 1420],
} as const;

const fullScreens = {
  homepage: 6728,
  catalog: 3542,
  product: 2791,
  editorial: 5084,
  cart: 1583,
  favorites: 2092,
  sell: 2715,
} as const;

function Screenshot({name, alt, priority = false, className}: {name: keyof typeof screenshots; alt: string; priority?: boolean; className?: string}) {
  const [width, height] = screenshots[name];
  return <Image src={`/work/patina/${name}.jpg`} alt={alt} className={className} width={width} height={height} priority={priority} unoptimized/>;
}

function PatinaHero({ru}: {ru: boolean}) {
  const videos = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    videos.current?.querySelectorAll("video").forEach(video => {
      if (playing) void video.play().catch(() => {});
      else video.pause();
    });
  }, [playing]);

  return <div ref={videos} className="patina-motion">
    <div className="patina-motion-pair patina-portraits" role="img"
      aria-label={ru ? "Мужское и женское направления на главной Patina" : "Menswear and womenswear on the Patina homepage"}>
      {[
        ["men", ru ? "Мужское" : "Menswear"],
        ["women", ru ? "Женское" : "Womenswear"],
      ].map(([clip, label]) => <div className="patina-motion-panel" key={clip}>
        <video src={`/work/patina/${clip}.mp4`} poster={`/work/patina/${clip}-poster.jpg`} muted loop playsInline preload="metadata"
          onEnded={event => {
            if (!playing) return;
            const video = event.currentTarget;
            video.currentTime = 0;
            void video.play().catch(() => {});
          }}/>
        <span>{label}</span>
      </div>)}
    </div>
    <button className="patina-motion-toggle" type="button" onClick={() => setPlaying(value => !value)}>
      {playing ? (ru ? "Пауза" : "Pause") : (ru ? "Воспроизвести" : "Play")}
    </button>
  </div>;
}

type ScreenEntry = {
  name: keyof typeof fullScreens;
  label: string;
  title: string;
  description: string;
  alt: string;
};

function ScreenGallery({id, label, entries, ru}: {id: string; label: string; entries: ScreenEntry[]; ru: boolean}) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const screen = entries[active];

  return <div className="patina-gallery">
    <div className="graphic-filters patina-gallery-controls" role="group" aria-label={label}>
      {entries.map((entry, index) => <button type="button" key={entry.name} aria-controls={id}
        aria-pressed={index === active} className={index === active ? "is-active" : ""}
        onClick={() => setActive(index)}>{entry.label}</button>)}
    </div>
    <figure id={id} className="patina-gallery-view">
      <div className="patina-gallery-screen">
        <Screenshot name={screen.name} alt={screen.alt}/>
      </div>
      <figcaption className="patina-screen-caption">
        <div aria-live="polite">
          <h3>{screen.title}</h3>
          <p>{screen.description}</p>
        </div>
        <button type="button" className="patina-screen-open" onClick={() => {
          dialog.current?.showModal();
          if (scroll.current) scroll.current.scrollTop = 0;
        }}>{ru ? "Открыть весь макет" : "View full mockup"}<ArrowIcon direction="up-right"/></button>
      </figcaption>
    </figure>
    <dialog ref={dialog} className="patina-screen-dialog" aria-labelledby={`${id}-dialog-title`}>
      <div className="patina-dialog-toolbar">
        <strong id={`${id}-dialog-title`}>{screen.label}</strong>
        <button type="button" onClick={() => dialog.current?.close()}>{ru ? "Закрыть" : "Close"}</button>
      </div>
      <div ref={scroll} className="patina-dialog-scroll" data-lenis-prevent
        role="region" aria-label={ru ? "Прокрутка полного макета" : "Full mockup scroll area"}>
        <Image width={1600} height={fullScreens[screen.name]}
          src={`/work/patina/${screen.name}-full.jpg`} alt={screen.alt} unoptimized/>
      </div>
    </dialog>
  </div>;
}

function SpotlightCarousel({ru}: {ru: boolean}) {
  const slides = [
    {
      name: "escada", store: "Reallure", color: "#4C0000",
      title: ru ? "Бархатный жакет Escada by Margareta Ley" : "Escada by Margareta Ley velvet jacket",
      detail: ru ? "С шёлковыми вставками. Такой же жакет носила Лили Коллинз в «Эмили в Париже»." : "With silk inserts. Lily Collins wore the same jacket in Emily in Paris.",
    },
    {
      name: "angelina", store: "Reallure", color: "#213931",
      title: ru ? "Байкерская куртка Angelina" : "Angelina biker jacket",
      detail: ru ? "Нубуковая кожа, двойная молния, 2012 год." : "Nubuck leather, double zip, 2012.",
    },
  ] as const;
  const [active, setActive] = useState(0);
  const swipe = useRef<{x: number; y: number} | null>(null);
  const move = (direction: number) => setActive(index => (index + direction + slides.length) % slides.length);
  const slide = slides[active];

  return <figure className="patina-spotlight" aria-label={ru ? "Карусель уникальных вещей" : "Featured vintage pieces carousel"}>
    <div className="patina-spotlight-stage" style={{backgroundColor: slide.color}}
      onPointerDown={event => {
        if (event.button !== 0 || (event.target as HTMLElement).closest("button")) return;
        swipe.current = {x: event.clientX, y: event.clientY};
      }}
      onPointerLeave={() => { swipe.current = null; }}
      onPointerCancel={() => { swipe.current = null; }}
      onPointerUp={event => {
        const start = swipe.current;
        swipe.current = null;
        if (!start) return;
        const dx = event.clientX - start.x;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(event.clientY - start.y)) move(dx < 0 ? 1 : -1);
      }}>
      <div className="patina-spotlight-slide" key={slide.name} aria-live="polite">
        <div className="patina-spotlight-copy">
          <span>{ru ? "Уникальная вещь" : "One of a kind"}</span>
          <div><h3>{slide.title}</h3><p>{slide.detail}</p></div>
          <div className="patina-spotlight-boutique">
            <Image src={`/work/patina/${slide.name}-boutique.png`} alt="" width={40} height={40} unoptimized/>
            <span>{slide.store}<small>{ru ? "Бутик" : "Boutique"}</small></span>
          </div>
        </div>
        <Image className="patina-spotlight-item" src={`/work/patina/${slide.name}.png`} alt="" width={760} height={760} unoptimized draggable={false}/>
      </div>
      <div className="patina-spotlight-arrows" role="group" aria-label={ru ? "Листать карточки" : "Browse the slides"}>
        {(["left", "right"] as const).map(direction => <button type="button" key={direction}
          aria-label={direction === "left" ? (ru ? "Предыдущая карточка" : "Previous slide") : (ru ? "Следующая карточка" : "Next slide")}
          onClick={() => move(direction === "left" ? -1 : 1)}
          onKeyDown={event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }}>
          <ArrowIcon direction={direction}/>
        </button>)}
      </div>
    </div>
    <figcaption className="patina-spotlight-footer">
      <span>{ru ? "Подборка с главной страницы" : "Homepage spotlight"}</span>
      <span className="patina-slide-index" aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
    </figcaption>
  </figure>;
}

export function PatinaCase({ru}: {ru: boolean}) {
  const t = (russian: string, english: string) => ru ? russian : english;
  const stages = ru ? [
    ["UX-исследования", "Анализ аналогов", "Портрет покупателя", "Карта пути"],
    ["Проектирование", "Структура каталога", "Покупательский сценарий", "UI-кит"],
    ["Прототипирование", "Веб-прототип", "Доработка сценариев"],
  ] : [
    ["Research", "Competitive analysis", "Buyer persona", "Journey map"],
    ["Design", "Catalog structure", "Buying journey", "UI kit"],
    ["Prototyping", "Web prototype", "Flow iteration"],
  ];
  const [journeyStep, setJourneyStep] = useState(3);
  const mapBranches = [
    {
      title: t("Каталог", "Catalog"), art: "catalog",
      entry: t("Бренды, категории, новинки и страницы бутиков", "Brands, categories, new arrivals and boutique pages"),
      route: [
        [t("Выдача с фильтрами", "Filtered listings")],
        [t("Карточка вещи", "Item details")],
        [t("Корзина", "Cart")],
      ],
    },
    {
      title: t("Медиа", "Editorial"), art: "editorial-grid",
      entry: t("Раздел «Медиа» или съёмка на главной", "Editorial section or a homepage feature"),
      route: [
        [t("Лента материалов", "Article feed")],
        [t("Статья", "Article")],
        [t("Вещи по теме статьи", "Related items")],
      ],
    },
    {
      title: t("Личный кабинет", "Account"), art: "orders",
      entry: t("Иконка профиля в навигации", "Profile icon in the navigation"),
      route: [
        [t("Вход или регистрация", "Sign in or register")],
        [t("Профиль", "Profile"), t("Заказы", "Orders"), t("Избранное", "Favorites"), t("Мои продажи", "My sales")],
      ],
    },
    {
      title: t("Продать", "Sell"), art: "sell",
      entry: t("Раздел «Продать» в навигации", "Sell in the navigation"),
      route: [
        [t("Условия и шаги продажи", "Terms and steps")],
        [t("Отправка фото на оценку", "Send photos for valuation")],
      ],
    },
  ] as const;
  const empathy = [
    [t("Видит", "Sees"), t("Винтажные магазины, арт-пространства и образы друзей в соцсетях.", "Vintage shops, art spaces and friends’ outfits on social media.")],
    [t("Слышит", "Hears"), t("Инди, хип-хоп и электронную музыку. Ориентируется на своё окружение.", "Indie, hip-hop and electronic music. Takes cues from his community.")],
    [t("Делает", "Does"), t("Работает в креативной сфере, делится рекомендациями и экспериментирует со стилем.", "Works in a creative field, shares recommendations and experiments with style.")],
    [t("Думает", "Thinks"), t("Хочет собрать свой образ и тратить меньше времени на поиск вещей.", "Wants a distinctive look and less time spent hunting for pieces.")],
  ];
  const timeline = [
    [t("Шапка и мегаменю", "Header and mega menu"), 1, 4],
    [t("Фильтр категории", "Category filter"), 1, 3],
    [t("Личный кабинет", "Account"), 5, 10],
    [t("Страница «Продать»", "Sell page"), 11, 15],
    [t("Медиа", "Editorial"), 12, 16],
    [t("Избранное", "Favorites"), 17, 22],
    [t("Корзина", "Cart"), 18, 19],
  ] as const;
  const opportunities = ru ? [
    "Подборки и стилизованные образы", "Медиа внутри маркетплейса", "Фильтры по стилю и эпохе", "Шкала состояния, замеры и фото", "Понятные доставка и возврат", "Отслеживание доставки", "Возможность поделиться образом",
  ] : [
    "Curated edits and styled looks", "Editorial feed within the marketplace", "Style and era filters", "Condition ratings, measurements and photos", "Clear delivery and returns", "Delivery tracking", "Ways to share a look",
  ];
  const marketplace: ScreenEntry[] = [
    {name: "homepage", label: t("Главная", "Homepage"), title: t("Съёмки, редкие вещи и подборки", "Campaigns, rare pieces and edits"), description: t("С мужского и женского разделов можно сразу перейти к вещам. Ниже на главной — сезонная съёмка, новые поступления и материалы о моде.", "Menswear and womenswear lead straight to products. Further down are the seasonal campaign, new arrivals and editorial stories."), alt: t("Главная Patina с мужским и женским разделами", "Patina homepage with menswear and womenswear sections")},
    {name: "catalog", label: t("Каталог", "Catalog"), title: t("Вещи разных бутиков в одной выдаче", "Pieces from multiple boutiques in one catalog"), description: t("Фильтры помогают сузить выбор. На карточках видно магазин, размер, состояние и цену.", "Filters narrow the selection. Cards show the boutique, size, condition and price."), alt: t("Каталог пиджаков с фильтрами и карточками бутиков", "Jacket catalog with filters and boutique listings")},
    {name: "product", label: t("Карточка вещи", "Item details"), title: t("Что можно узнать о вещи до покупки", "What buyers can learn about an item before buying"), description: t("Крупные фотографии, отметка о состоянии и замеры помогают оценить вещь. В карточке можно задать вопрос, предложить цену или добавить вещь в корзину.", "Photos, condition and measurements help buyers assess a piece. They can ask a question, make an offer or add it to the cart."), alt: t("Карточка твидового пиджака Ralph Lauren", "Ralph Lauren tweed jacket detail page")},
    {name: "editorial", label: t("Медиа", "Editorial"), title: t("Из статьи можно перейти к вещам", "From the story to the pieces"), description: t("Редакционный материал даёт контекст. В конце статьи собраны вещи, которые продолжают её тему.", "Editorial content provides context. A selection of pieces continues the story at the end of the article."), alt: t("Материал Patina о гардеробе Маяковского", "Patina editorial about Mayakovsky’s wardrobe")},
  ];
  const iteration: ScreenEntry[] = [
    {name: "cart", label: t("Корзина", "Cart"), title: t("Выбрать вещи для оформления", "Choose which pieces to check out with"), description: t("В корзине можно выбрать отдельные вещи или весь список. В соседнем блоке видно, сколько вещей выбрано и сколько они стоят вместе.", "The cart lets buyers select individual items or the full list. The order summary shows the selected count and combined price."), alt: t("Корзина с выбором товаров и итогом заказа", "Cart with item selection and order summary")},
    {name: "favorites", label: t("Избранное", "Favorites"), title: t("Вернуться к сохранённым вещам", "Revisit saved pieces"), description: t("Вещи из разных бутиков собраны на одном экране. Здесь их можно убрать из избранного или добавить в корзину.", "Saved pieces from different boutiques appear together and can be removed or added to the cart."), alt: t("Экран избранного с сохранёнными пиджаками", "Favorites screen with saved jackets")},
    {name: "sell", label: t("Продать", "Sell"), title: t("Понять условия до передачи вещи", "Understand the terms before handing over a piece"), description: t("Страница «Продать» объясняет четыре шага: отправить фото, согласовать оценку и передачу, дождаться подготовки вещи и получить выплату после продажи.", "The Sell page explains four steps: send photos, agree on valuation and handover, wait for preparation and receive payment after the sale."), alt: t("Четыре шага продажи вещи через Patina", "Four steps for selling a piece through Patina")},
  ];
  const added = [
    {image: "mega-menu", label: t("Навигация", "Navigation"), title: t("Категории в меню", "Categories in the menu"), description: t("Мегаменю открывает подкатегории прямо из шапки. В каталоге можно уточнить вид товара отдельным фильтром.", "The mega menu reveals subcategories directly in the header. A dedicated product-type filter narrows catalog results.")},
    {image: "orders", label: t("Личный кабинет", "Account"), title: t("История заказов", "Order history"), description: t("В личном кабинете можно найти заказ и посмотреть его статус. Профиль доступен из бокового меню, избранное — из шапки.", "Buyers can find an order and see its status in their account. The sidebar links to the profile and the header links to favorites.")},
  ] as const;
  const palette = [
    ["#F8F7F3", t("Витрина", "Storefront"), t("Фон каталога и карточки вещи", "Catalog and product page background"), "#1E1E1E"],
    ["#FBFBE4", t("Медиа", "Editorial"), t("Подложка для текста в медиа", "Background for editorial copy"), "#1E1E1E"],
    ["#4C0000", t("Акцент", "Accent"), t("Редкие вещи и редакционные блоки", "Rare pieces and editorial features"), "#FBFBE4"],
    ["#1E1E1E", t("Интерфейс", "Interface"), t("Текст, шапка и подвал", "Type, header and footer"), "#F8F7F3"],
  ] as const;
  const analogues = [
    ["Oskelly", t("Фильтры, подборки под инфоповоды и премиальный фотостиль.", "Filters, timely edits and premium product photography."), t("Длинная презентация сервиса перед каталогом.", "A lengthy introduction before the catalog.")],
    ["Spin4Spin", t("Собственное медиа, авторские съёмки и подборки.", "In-house editorial, original shoots and curated edits."), t("Медиа обновлялось редко.", "Infrequent editorial updates.")],
    ["Kostrovstore", t("Функциональный каталог и развитый Telegram-канал.", "A utilitarian catalog and an active Telegram channel."), t("Ограниченный набор фильтров.", "A limited set of filters.")],
  ];
  const journey = [
    [t("Хочет обновить образ", "Wants to change up an outfit"), t("Не знает, где искать винтаж.", "Does not know where to look for vintage.")],
    [t("Ищет вдохновение", "Looks for inspiration"), t("Образы и подборки разбросаны по разным источникам.", "Looks and edits are scattered across sources.")],
    [t("Ищет вещь", "Searches for an item"), t("Долго листает каталог, пока найдёт подходящее.", "Scrolls through the catalog to find a match.")],
    [t("Оценивает варианты", "Weighs the options"), t("Сложно сравнить состояние, цену и посадку.", "Condition, price and fit are hard to compare.")],
    [t("Решает, покупать ли", "Decides whether to buy"), t("Сомневается, можно ли доверять площадке.", "Questions whether to trust the marketplace.")],
    [t("Покупает и ждёт", "Buys and waits"), t("Переживает, что вещь будет отличаться от фото.", "Worries the item may differ from its photos.")],
    [t("Носит и делится", "Wears and shares"), t("Делится находкой с друзьями за пределами площадки.", "Shares the find with friends outside the marketplace.")],
  ];

  return <article className="case-study patina-case">
    <CaseStudyHeader
      ru={ru}
      title="Patina"
      subtitle={t("Маркетплейс винтажной одежды", "A vintage clothing marketplace")}
      description={t("Площадка для винтажных бутиков и покупателей, которые ищут вещи под свой стиль.", "A home for vintage boutiques and shoppers who want pieces that fit their style.")}
      facts={[
        [t("Объём работы", "Scope"), t("UX/UI и прототип", "UX/UI and prototype")],
        [t("Платформа", "Platform"), t("Веб", "Web")],
        [t("Проект", "Project"), t("Концепция маркетплейса", "Marketplace concept")],
      ]}
    >
      <PatinaHero ru={ru}/>
    </CaseStudyHeader>

    <CaseStudyStages id="patina-stages" ru={ru} stages={stages}/>

    <section className="case-study-section" id="patina-research" aria-labelledby="patina-research-title">
      <h2 id="patina-research-title" className="case-study-heading">{t("Исследование", "Research")}</h2>
      <p className="patina-section-copy">{t("Задача покупателя — найти винтажную вещь под свой стиль и понять, подойдёт ли она, до покупки. Для этого в проекте разобрали аналоги и смоделировали путь покупателя.", "The buyer needs to find a vintage piece that fits their style and assess it before buying. The project explored comparable shops and modeled that buying journey.")}</p>
      <div className="patina-research-grid">
        <section className="case-study-panel patina-research-panel">
          <h3>{t("Портрет покупателя", "Buyer persona")}</h3>
          <figure className="patina-persona">
            <Screenshot name="persona" alt={t("Фотография из портрета покупателя Patina", "Photograph from the Patina buyer persona")}/>
            <figcaption>
              <strong>{t("«Усач Карабинов»", "“Usach Karabinov”")}</strong>
              <p>{t("Знает винтаж и стритвир, экспериментирует с одеждой и ищет редкие вещи для своего гардероба. Его раздражает, сколько времени уходит на поиск. При покупке онлайн он сомневается в качестве вещи и боится переплатить.", "He knows vintage and streetwear, experiments with clothes and looks for rare pieces for his wardrobe. The time spent searching frustrates him. When shopping online, he worries about quality and overpaying.")}</p>
            </figcaption>
          </figure>
        </section>
        <section className="case-study-panel patina-research-panel">
          <h3>{t("Как устроены аналоги", "How comparable shops work")}</h3>
          <table className="patina-research-table">
            <thead><tr><th scope="col">{t("Сервис", "Shop")}</th><th scope="col">{t("Что работает", "Strengths")}</th><th scope="col">{t("Что учесть", "Limitations")}</th></tr></thead>
            <tbody>{analogues.map(([name, strength, limitation]) => <tr key={name}><th scope="row">{name}</th><td data-label={t("Что работает", "Strengths")}>{strength}</td><td data-label={t("Что учесть", "Limitations")}>{limitation}</td></tr>)}</tbody>
          </table>
          <p>{t("Из сравнения выделили два направления для Patina: редакционные подборки для знакомства с вещами и каталог, в котором можно сразу сузить выбор.", "The comparison pointed Patina toward editorial curation for discovery and a catalog that lets shoppers narrow down the selection quickly.")}</p>
        </section>
        <section className="case-study-panel patina-research-panel">
          <h3>{t("Карта эмпатии", "Empathy map")}</h3>
          <dl className="patina-empathy">{empathy.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>
        <section className="case-study-panel patina-research-panel">
          <h3>{t("Задача покупателя", "Buyer point of view")}</h3>
          <p>{t("Усачу нужен способ быстро находить и покупать аутентичный винтаж. Он хочет выражать свой стиль через редкие вещи, а поиск по барахолкам и небольшим магазинам занимает слишком много времени.", "Usach needs a faster way to find and buy authentic vintage. Rare pieces help him express his style, but searching flea markets and small shops takes too long.")}</p>
          <p>{t("Отсюда два вопроса для проекта: как собрать предложения разных бутиков в одном месте и как передать атмосферу винтажной съёмки онлайн?", "The project explored two questions: how to bring boutiques together and how to convey the feel of a vintage editorial online.")}</p>
        </section>
      </div>
      <section className="patina-journey" aria-labelledby="patina-journey-title">
        <div className="patina-subhead">
          <h3 id="patina-journey-title">{t("Путь покупателя", "The buyer journey")}</h3>
          <p>{t("В прототипе подробнее проработали два этапа: поиск и оценку вещи.", "The prototype focused on two stages: searching for an item and assessing it.")}</p>
        </div>
        <ol className="patina-journey-steps" aria-label={t("Этапы покупки", "Stages of buying")}>
          {journey.map(([stage], index) => <li key={stage}>
            <button type="button" aria-controls="patina-journey-detail" aria-pressed={journeyStep === index}
              onClick={() => setJourneyStep(index)} data-focus={index === 2 || index === 3 ? "true" : undefined}>
              <span>{String(index + 1).padStart(2, "0")}</span>{stage}
            </button>
          </li>)}
        </ol>
        <dl className="patina-journey-detail" id="patina-journey-detail" aria-live="polite">
          <div><dt>{t("Что мешает", "Barrier")}</dt><dd>{journey[journeyStep][1]}</dd></div>
          <div><dt>{t("Возможность для сервиса", "Opportunity for the marketplace")}</dt><dd>{opportunities[journeyStep]}</dd></div>
        </dl>
      </section>
      <p className="patina-ideation-note">{t("На брейншторме также рассматривали плейлисты, AR-примерку и паспорта вещей. В прототип вошли съёмки, редакционные подборки и фильтр по стилю.", "The team also explored playlists, AR try-on and item histories. The prototype includes campaigns, curated edits and a style filter.")}</p>
    </section>

    <section className="case-study-section" id="patina-design" aria-labelledby="patina-design-title">
      <h2 id="patina-design-title" className="case-study-heading">{t("Возможности маркетплейса", "What the marketplace does")}</h2>
      <p className="patina-section-copy">{t("На главной истории и съёмки помогают найти вещь по образу. Каталог и карточка товара дают детали, чтобы решить, подойдёт ли она.", "Stories and campaigns on the homepage help shoppers discover pieces through a look. The catalog and item page give them the details they need to decide.")}</p>
      <SpotlightCarousel ru={ru}/>
      <div className="patina-feature-points">
        <article>
          <h3>{t("Начать с подборки", "Start with an edit")}</h3>
          <p>{t("Кураторская колонка собирает вещи разных бутиков вокруг одного образа. Из статьи можно перейти к подборке по её теме.", "The curator’s column brings together pieces from different boutiques. Articles lead to themed selections.")}</p>
        </article>
        <article>
          <h3>{t("Искать по стилю", "Search by style")}</h3>
          <p>{t("Тем, кто уже определился с эстетикой, помогает бета-фильтр «Стилизация» рядом с размером, ценой и шоурумом.", "A beta styling filter sits next to size, price and showroom for shoppers with an aesthetic in mind.")}</p>
        </article>
        <article>
          <h3>{t("Оценить вещь", "Assess a piece")}</h3>
          <p>{t("В карточке видны состояние, фотографии деталей и замеры. Можно задать вопрос или предложить свою цену.", "The item page shows condition, close-ups and measurements. Buyers can ask a question or make an offer.")}</p>
        </article>
      </div>
    </section>

    <section className="case-study-section" id="patina-screens" aria-labelledby="patina-screens-title">
      <h2 id="patina-screens-title" className="case-study-heading">{t("Экраны маркетплейса", "Marketplace screens")}</h2>
      <ScreenGallery id="patina-marketplace-screen" label={t("Экраны маркетплейса", "Marketplace screens")} entries={marketplace} ru={ru}/>
    </section>

    <section className="case-study-section" id="patina-map" aria-labelledby="patina-flows-title">
      <h2 id="patina-flows-title" className="case-study-heading">{t("Карта экранов", "Screen flows")}</h2>
      <div className="patina-map">
        <div className="patina-map-home">
          <Screenshot name="homepage" alt=""/>
          <strong>{t("Главная страница", "Homepage")}</strong>
        </div>
        <ul className="patina-map-branches">
          {mapBranches.map(({title, art, entry, route}) => <li className="patina-map-branch" key={title}>
            <div className="patina-map-cover"><Screenshot name={art} alt=""/></div>
            <h3>{title}</h3>
            <p>{entry}</p>
            <ol className="patina-map-route" aria-label={title}>
              {route.map(group => <li key={group[0]}>
                {group.length === 1 ? group[0] : <>
                  {t("Разделы кабинета", "Account sections")}
                  <ul className="patina-map-subpages">{group.map(item => <li key={item}>{item}</li>)}</ul>
                </>}
              </li>)}
            </ol>
          </li>)}
        </ul>
      </div>
    </section>

    <section className="case-study-section" id="patina-iteration" aria-labelledby="patina-iteration-title">
      <h2 id="patina-iteration-title" className="case-study-heading">{t("Доработка сценариев", "Flow iteration")}</h2>
      <ScreenGallery id="patina-iteration-screen" label={t("Сценарии второй итерации", "Second iteration flows")} entries={iteration} ru={ru}/>
      <div className="patina-iteration-note" id="patina-additions">
        <h3>{t("Что ещё добавили", "What else was added")}</h3>
        <div className="patina-iteration-grid">
          {added.map(({image, label, title, description}) => <figure key={image}>
            <div className="patina-added-image"><Screenshot name={image} alt={title}/></div>
            <figcaption><span>{label}</span><h4>{title}</h4><p>{description}</p></figcaption>
          </figure>)}
        </div>
      </div>
      <figure className="patina-timeline">
        <figcaption><h3>{t("План доработок", "Iteration plan")}</h3><p>{t("Декабрь 2025", "December 2025")}</p></figcaption>
        <div className="patina-timeline-axis" aria-hidden="true">
          <div>{[1, 5, 9, 13, 17, 21, 23].map(day => <span key={day} style={{gridColumn: day}}>{day}</span>)}</div>
        </div>
        <ol>{timeline.map(([task, start, end]) => <li key={task}>
          <span>{task}</span>
          <span className="patina-timeline-track" aria-hidden="true"><i style={{gridColumn: `${start} / ${end + 1}`}}/></span>
          <span className="patina-timeline-dates">{start}–{end}</span>
        </li>)}</ol>
      </figure>
    </section>

    <section className="case-study-section" id="patina-identity" aria-labelledby="patina-identity-title">
      <h2 id="patina-identity-title" className="case-study-heading">{t("Цвет и типографика", "Color and typography")}</h2>
      <div className="patina-brand-grid">
        <figure className="patina-type-card">
          <figcaption><b>Gilroy</b><span>{t("Типографика интерфейса", "Interface typography")}</span></figcaption>
          <div className="patina-type-sample">
            <Image src={`/work/patina/type-${ru ? "ru" : "en"}.svg`} width={880} height={445}
              alt={t("Пиджаки, отличное состояние, 144 500 ₽", "Jackets, excellent condition, 144,500 ₽")} unoptimized/>
          </div>
          <p>{t("Regular для навигации, Medium для заголовков и характеристик, Bold для цены.", "Regular for navigation, Medium for headings and details, Bold for prices.")}</p>
        </figure>
        <div className="patina-brand-right">
          <figure className="patina-wordmark">
            <Image src="/work/patina/wordmark.svg" width={242} height={80} alt="PATINA" unoptimized/>
            <figcaption>{t("Логотип Patina", "Patina wordmark")}</figcaption>
          </figure>
          <ul className="patina-brand-palette" aria-label={t("Основные цвета Patina", "Patina’s core colors")}>
            {palette.map(([hex, name, use, ink]) => <li key={hex} style={{backgroundColor: hex, color: ink}}>
              <b>{name}</b><span>{use}</span><code>{hex}</code>
            </li>)}
          </ul>
        </div>
      </div>
      <figure className="patina-visual-references">
        <div className="patina-reference-images">
          <Screenshot name="mood-archive" alt={t("Архивные фотографии, газетные полосы и старая печатная графика", "Archival photos, newspaper pages and vintage print graphics")}/>
          <Screenshot name="mood-style" alt={t("Образы из референсов по винтажной стилизации", "Vintage styling references")}/>
        </div>
        <figcaption><h3>{t("Визуальные референсы", "Visual references")}</h3><p>{t("Архивная фотография и газетная графика легли в основу медиа. Уличные образы помогли определить стили для съёмок и подборок.", "Archival photography and newspaper graphics informed the editorial. Street-style references helped define looks for campaigns and curated edits.")}</p></figcaption>
      </figure>
    </section>

    <section className="case-study-section" aria-labelledby="patina-result-title">
      <div className="case-study-heading-row">
        <h2 id="patina-result-title">{t("Результат", "Outcome")}</h2>
        <PortfolioLink className="case-study-heading-link" href={figmaUrl} label={t("МАКЕТЫ В FIGMA", "DESIGNS IN FIGMA")} newTab/>
      </div>
      <div className="patina-outcome">
        <div><h3>{t("В прототипе", "In the prototype")}</h3><p>{t("Путь от редакционной подборки до корзины, экраны личного кабинета и отдельная страница для тех, кто хочет продать вещи через Patina.", "A flow from a curated edit to the cart, account screens and a dedicated page for people who want to sell through Patina.")}</p></div>
        <div><h3>{t("Что проверить дальше", "What to test next")}</h3><p>{t("Помогает ли «Стилизация» быстрее найти вещь и хватает ли покупателю фотографий и замеров, чтобы оценить посадку.", "Whether the styling filter helps shoppers find an item faster and whether photos and measurements are enough to assess fit.")}</p></div>
      </div>
    </section>
  </article>;
}
