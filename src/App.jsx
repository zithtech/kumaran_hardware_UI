import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  AppWindow, ArrowRight, ArrowUpRight, Award, BadgeCheck, Bug, Check, Clock, Construction, Droplets,
  Handshake, HardHat, Layers, LayoutGrid, List, Mail, MapPin, Menu,
  MessageCircle, Paintbrush, Phone, Ruler, Search, Truck, Warehouse, X, Zap,
} from "lucide-react";

import "./App.css";
import { AWARD, CATALOGUE, CATEGORIES, CLIENTS, COMPANY, NETWORK, PROMISES, USES } from "./data";
import { DELIVERY_VIDEOS } from "./GalleryData";
import Gallery, { Dialog } from "./Gallery";
import HowWeWork from "./HowWeWork";
import { MaterialsArt, TrowelProp } from "./HeroArt";

/* =========================================================
   HELPERS
========================================================= */

const NAV = [
  ["Home", "#home"],
  ["Materials", "#materials"],
  ["Estimator", "#estimator"],
  ["Clients", "#clients"],
  ["Gallery", "#gallery"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

const NETWORK_ICONS = {
  Ruler, HardHat, AppWindow, Warehouse, Construction, Droplets, Zap, Bug, Paintbrush, LayoutGrid,
};
const PROMISE_ICONS = { Layers, BadgeCheck, Truck, Handshake };

const BY_SLUG = Object.fromEntries(CATALOGUE.map((item) => [item.slug, item]));
const inCategory = (id) => CATALOGUE.filter((item) => item.category === id);

const plain = (text) => text.toLowerCase().replace(/-/g, "");

// The words a material can be found by. Both "M-Sand" spellings are kept, and
// matching is by start of word, so "cement" does not find "reinforcement".
const TOKENS = new Map(
  CATALOGUE.map((item) => {
    const categoryName = CATEGORIES.find((c) => c.id === item.category).name;
    const text = [item.name, item.type, categoryName, item.bestFor, ...item.uses].join(" ");
    return [item, `${plain(text)} ${text.toLowerCase().replace(/-/g, " ")}`.split(/[\s,]+/)];
  })
);

const startsWithAll = (tokens, query) =>
  plain(query).split(/\s+/).filter(Boolean).every((word) => tokens.some((t) => t.startsWith(word)));
const findMaterials = (query) => CATALOGUE.filter((item) => startsWithAll(TOKENS.get(item), query));

const waLink = (message) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
const telLink = (number) => `tel:${number.replace(/[^\d+]/g, "")}`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.address)}`;
const askAbout = (what) => waLink(`Hello ${COMPANY.name}, I would like to enquire about ${what}.`);
const HELLO = `Hello ${COMPANY.name}, I would like to enquire about building materials.`;

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView();

/* There are two pages: the main page, and the catalogue at #materials. Each
   material also has its own link (#material-m-sand), so it can be shared and
   the phone's Back button closes it. It opens over whichever page is showing. */
const readRoute = (currentPage) => {
  const { hash } = window.location;
  const slug = hash.replace("#material-", "");
  if (BY_SLUG[slug]) return { page: currentPage, slug };
  return { page: hash === "#materials" ? "materials" : "home", slug: null };
};

function useRoute() {
  const [{ page, slug }, setRoute] = useState(() => readRoute("materials"));

  useEffect(() => {
    const sync = () => setRoute((current) => readRoute(current.page));
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const openItem = useCallback((next) => {
    const method = BY_SLUG[window.location.hash.replace("#material-", "")] ? "replaceState" : "pushState";
    window.history[method](null, "", `#material-${next}`);
    setRoute((current) => ({ ...current, slug: next }));
  }, []);

  const closeItem = useCallback(() => {
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", page === "materials" ? "#materials" : pathname + search);
    setRoute({ page, slug: null });
  }, [page]);

  const showMaterials = useCallback(() => {
    window.history.pushState(null, "", "#materials");
    setRoute({ page: "materials", slug: null });
  }, []);

  return { page, item: slug ? BY_SLUG[slug] : null, openItem, closeItem, showMaterials };
}

const isOpenNow = () => {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata",
    }).format(new Date())
  );
  return hour >= COMPANY.opens && hour < COMPANY.closes;
};

function OpenStatus() {
  const [open, setOpen] = useState(isOpenNow);

  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className={`status ${open ? "is-open" : ""}`}>
      {open ? "Open now, until 9 PM" : "Closed now, opens 8 AM"}
    </span>
  );
}

function Picture({ item, src = item.images?.[0] ?? item.image, alt = "", eager = false }) {
  return (
    <span className={`pic ${item.fit === "pack" ? "is-pack" : ""}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        style={item.zoom ? { transform: `scale(${item.zoom})`, transformOrigin: "50% 6%" } : undefined}
      />
    </span>
  );
}

/* =========================================================
   SEARCH WITH SUGGESTIONS
   Typing lists matching materials. Choosing one opens it; Enter or the
   Search button shows every match in the catalogue.
========================================================= */

const MAX_SUGGESTIONS = 6;

function suggestionsFor(text) {
  const query = text.trim();
  if (!query) {
    return CATEGORIES.map((c) => ({
      key: c.id, picture: c, label: c.name, search: c.name,
      note: inCategory(c.id).map((item) => item.name).slice(0, 3).join(", "),
    }));
  }
  const matches = findMaterials(query);
  // Materials whose own name matches come before matches on use or type.
  const named = (item) => startsWithAll(`${plain(item.name)} ${item.name.toLowerCase()}`.split(/[\s-]+/), query);
  return [
    ...[...matches].sort((a, b) => named(b) - named(a)).slice(0, MAX_SUGGESTIONS).map((item) => ({
      key: item.slug, picture: item, label: item.name, note: item.bestFor, slug: item.slug,
    })),
    {
      key: "all",
      label: matches.length
        ? `See all results for “${query}” (${matches.length})`
        : `Nothing found for “${query}”. Search anyway`,
      search: query,
    },
  ];
}

function SearchBox({ id, value, onChange, onSearch, onOpenItem, placeholder, className = "" }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const inputRef = useRef(null);
  const options = suggestionsFor(value);

  const close = () => {
    setOpen(false);
    setActive(-1);
  };

  const search = (text) => {
    onChange(text);
    close();
    inputRef.current.blur(); // Puts the phone keyboard away so results show.
    onSearch(text);
  };

  const choose = (option) => {
    if (!option.slug) return search(option.search);
    close();
    onOpenItem(option.slug);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setOpen(true);
      setActive((current) =>
        current < 0 ? (step > 0 ? 0 : options.length - 1) : (current + step + options.length) % options.length
      );
    } else if (event.key === "Enter" && open && options[active]) {
      event.preventDefault();
      choose(options[active]);
    } else if (event.key === "Escape" && open) {
      event.preventDefault(); // First Escape closes the list and keeps the text.
      close();
    }
  };

  return (
    <form
      className={`search ${className}`}
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        search(value.trim());
      }}
    >
      <Search size={20} />
      <input
        ref={inputRef}
        id={id}
        type="search"
        role="combobox"
        autoComplete="off"
        aria-label="Search materials and brands"
        aria-expanded={open}
        aria-controls={`${id}-options`}
        aria-autocomplete="list"
        aria-activedescendant={open && active >= 0 ? `${id}-option-${active}` : undefined}
        placeholder={placeholder}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onBlur={close}
        onKeyDown={onKeyDown}
      />
      <button type="submit" className="btn btn-orange">Search</button>

      {open && (
        // preventDefault keeps focus in the input, so a click is not lost to blur.
        <div className="suggest" onMouseDown={(event) => event.preventDefault()}>
          {!value.trim() && <p>Browse by type</p>}
          <ul id={`${id}-options`} role="listbox" aria-label="Suggestions">
            {options.map((option, i) => (
              <li
                key={option.key}
                id={`${id}-option-${i}`}
                role="option"
                aria-selected={i === active}
                className={option.picture ? "" : "is-all"}
                ref={i === active ? (el) => el?.scrollIntoView({ block: "nearest", behavior: "instant" }) : null}
                onMouseMove={() => i !== active && setActive(i)}
                onClick={() => choose(option)}
              >
                {option.picture ? <Picture item={option.picture} /> : <Search size={18} />}
                <span>
                  {option.label}
                  {option.note && <small>{option.note}</small>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}

/* =========================================================
   HEADER
========================================================= */

/* The supplied logo is orange and white, for dark backgrounds. "logo-ink"
   turns only its white parts dark so the same file works on white. */
function LogoFilter() {
  return (
    <svg width="0" height="0" className="sr" aria-hidden="true">
      <filter id="logo-ink" colorInterpolationFilters="sRGB">
        <feColorMatrix
          values="1 0 -1.06 0 .159  0 1 -1.06 0 .159  0 0 -.06 0 .159  0 0 0 1 0"
        />
      </filter>
    </svg>
  );
}

function Brand() {
  return (
    <a className="brand" href="#home" aria-label={`${COMPANY.name}, home`}>
      <span className="mark">
        <img src="/images/kumaran_logo_K_-removebg-preview.png" alt="" />
      </span>
      <span>
        Kumaran
        <br />
        Hardwares
      </span>
    </a>
  );
}

/* Marks the page being shown in the menus. */
const currentPage = (href, page) => (href === `#${page}` ? "page" : undefined);

/* Sections that are not in the menu but belong to one that is. */
const PART_OF = { range: "home" };

/* On the main page, the id of the menu section being read: the last section
   whose top has passed a line a third of the way down the screen. At the very
   bottom of the page it is the last section, which may be too short to reach
   the line. Sections not in the menu, such as the delivery steps, mark nothing. */
function useSectionInView(enabled) {
  const [current, setCurrent] = useState("home");

  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = [...document.querySelectorAll("main > section[id]")];
      const line = window.innerHeight / 3;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const section = atEnd ? sections.at(-1) : sections.findLast((el) => el.getBoundingClientRect().top <= line);
      const id = section?.id ?? "home";
      setCurrent(PART_OF[id] ?? id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled]);

  return current;
}

function Header({ page, onNavigate }) {
  const [menu, setMenu] = useState(false);
  const section = useSectionInView(page === "home");
  const marked = (href) =>
    page === "home" ? (href === `#${section}` ? "location" : undefined) : currentPage(href, page);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <OpenStatus />
          <a href={MAP_LINK} target="_blank" rel="noreferrer">
            <MapPin size={15} /> {COMPANY.city}
          </a>
          <a className="push" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <a href={telLink(COMPANY.phone)}>
            <Phone size={15} /> {COMPANY.phone}
          </a>
        </div>
      </div>

      <header className="header">
        <div className="wrap">
          <Brand />
          <nav id="site-nav" className={menu ? "is-open" : ""} aria-label="Main">
            {NAV.map(([label, href]) => (
              <a
                key={href}
                href={href}
                aria-current={marked(href)}
                onClick={() => {
                  setMenu(false);
                  onNavigate(href);
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="btn btn-dark quote-btn" href="#contact">Get a quote</a>
          <button
            type="button"
            className="burger"
            aria-label="Menu"
            aria-controls="site-nav"
            aria-expanded={menu}
            onClick={() => setMenu((open) => !open)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}

/* =========================================================
   HERO
========================================================= */

const PANELS = [
  { category: "sand", text: "M-Sand, river sand and filling sand", image: "/images/river-sand.jpg" },
  { category: "aggregate", text: "Crushed stone for concrete, foundations and roads", video: "/videos/quarry-sunrise.mp4", image: "/images/blue-metal.jpg" },
  { category: "bricks", text: "Seven varieties for walls and masonry", image: "/images/VIP%20bricks.jpeg" },
  { category: "steel", text: "Reinforcement for foundations and structures", image: "/images/steelkh.jpeg" },
  {
    category: "cement", text: "UltraTech, Ramco, Dalmia and four more brands",
    packs: ["/images/cement-brands/ramco.jpg", "/images/cement-brands/ultratech.webp", "/images/cement-brands/coromandel.jpg"],
  },
];

function PanelMedia({ panel, playing }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.muted = true;
      video.play().catch(() => {
        // Autoplay blocked: the poster image stays in place.
      });
    } else {
      video.pause();
    }
  }, [playing]);

  if (panel.packs) {
    return <div className="packs">{panel.packs.map((src) => <img key={src} src={src} alt="" />)}</div>;
  }
  return panel.video ? (
    <video ref={videoRef} src={panel.video} poster={panel.image} muted loop playsInline preload="auto" />
  ) : (
    <img src={panel.image} alt="" />
  );
}

/* Five material panels. Pointing at one opens it and a click shows that range.
   On a touch screen the first tap opens the panel and the second shows the range. */
function MaterialPanels({ onCategory }) {
  const [active, setActive] = useState(1);
  const pressedWith = useRef("");

  return (
    <ul className="panels">
      {PANELS.map((panel, i) => {
        const { name } = CATEGORIES.find((c) => c.id === panel.category);
        const total = inCategory(panel.category).length;
        const isActive = i === active;
        return (
          <li
            key={panel.category}
            className={`${isActive ? "is-active" : ""} ${panel.packs ? "is-light" : ""}`}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(i)}
          >
            <PanelMedia panel={panel} playing={isActive} />
            <button
              type="button"
              aria-label={isActive ? `See our ${name.toLowerCase()}` : `Show ${name.toLowerCase()}`}
              onPointerDown={(event) => {
                pressedWith.current = event.pointerType;
              }}
              onClick={() => {
                // A mouse has already opened the panel by pointing at it.
                if (isActive || pressedWith.current === "mouse") onCategory(panel.category);
                else setActive(i);
                pressedWith.current = "";
              }}
            />
            <div className="panel-text">
              <strong>{name}</strong>
              <div>
                <p>{panel.text}</p>
                <span className="btn">
                  {total > 1 ? `See all ${total}` : "See details"} <ArrowRight size={17} />
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* The first screen: headline, a drawing of the materials, and small labels
   in the bottom corners. */
function Hero({ onExplore }) {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">Building materials <i>/</i> Chennai</p>
        <h1>small<br />grains,<br />strong homes<b>.</b></h1>
        <p className="lede">We supply the sand, bricks and cement your home is built on.</p>
        <a className="explore" href="#materials" onClick={onExplore}>
          Explore materials <span><ArrowRight size={16} /></span>
        </a>
      </div>

      <div className="hero-art">
        <MaterialsArt />
      </div>
      <TrowelProp className="hero-prop" />

      <p className="hero-corner is-bl">Sand &amp; bricks<br />Cement &amp; steel<br />Delivered to site</p>
      <a className="hero-corner is-br" href="#range">Scroll</a>
    </section>
  );
}

/* Search and the five material panels, just below the hero. */
function MaterialRange({ onSearch, onOpenItem, onCategory }) {
  const [text, setText] = useState("");

  return (
    <section className="range" id="range">
      <div className="wrap head-row">
        <h2>Materials for every stage of your build</h2>
        <SearchBox
          id="home-search"
          value={text}
          onChange={setText}
          onSearch={onSearch}
          onOpenItem={onOpenItem}
          placeholder="What do you need?"
        />
      </div>

      <MaterialPanels onCategory={onCategory} />

      <ul className="wrap facts">
        <li><HardHat size={24} /><span><strong>{COMPANY.experienceYears}+ years</strong>in the business</span></li>
        <li><Award size={24} /><span><strong>{AWARD.title}</strong>from {AWARD.from}, {AWARD.date.slice(-4)}</span></li>
        <li><Clock size={24} /><span><strong>Open every day</strong>8 AM to 9 PM</span></li>
        <li><Phone size={24} /><a href={telLink(COMPANY.phone)}><strong>{COMPANY.phone}</strong>Call for a quote</a></li>
      </ul>
    </section>
  );
}

/* =========================================================
   CATALOGUE
========================================================= */

const NO_FILTERS = { query: "", category: "all", use: "" };

function Catalogue({ filters, setFilters, onSearch, onOpenItem }) {
  const { query, category, use } = filters;
  const change = (part) => setFilters((current) => ({ ...current, ...part }));
  const [sort, setSort] = useState("range");
  const [view, setView] = useState("grid");

  const results = useMemo(() => {
    const found = findMaterials(query).filter(
      (item) =>
        (category === "all" || item.category === category) && (!use || item.uses.includes(use))
    );
    return sort === "name" ? found.sort((a, b) => a.name.localeCompare(b.name)) : found;
  }, [query, category, use, sort]);

  const filtered = query || use || category !== "all";
  const reset = () => setFilters(NO_FILTERS);

  return (
    <section className="section" id="materials">
      <div className="wrap">
        <div className="head-row">
          <h1>Materials catalogue</h1>
          <p>Choose a material to see photographs, uses and how to enquire.</p>
        </div>

        <div className="cats" role="group" aria-label="Material category">
          <button type="button" aria-pressed={category === "all"} onClick={() => change({ category: "all" })}>
            <span className="pic is-all"><LayoutGrid size={26} /></span>
            <span>All<small>{CATALOGUE.length}</small></span>
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={category === c.id}
              onClick={() => change({ category: c.id })}
            >
              <Picture item={c} />
              <span>{c.name}<small>{inCategory(c.id).length}</small></span>
            </button>
          ))}
        </div>

        <div className="tools" id="results">
          <SearchBox
            id="catalogue-search"
            className="is-compact"
            value={query}
            onChange={(text) => change({ query: text })}
            onSearch={onSearch}
            onOpenItem={onOpenItem}
            placeholder="Search materials and brands"
          />
          <select id="filter-use" value={use} onChange={(e) => change({ use: e.target.value })} aria-label="Filter by use">
            <option value="">Any use</option>
            {USES.map((name) => <option key={name}>{name}</option>)}
          </select>
          <select id="sort-by" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by">
            <option value="range">Sort by type</option>
            <option value="name">Sort A to Z</option>
          </select>
          <div className="views" role="group" aria-label="Layout">
            <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")} aria-label="Grid view">
              <LayoutGrid size={18} />
            </button>
            <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")} aria-label="List view">
              <List size={18} />
            </button>
          </div>
        </div>

        <p className="count" role="status">
          {results.length} {results.length === 1 ? "material" : "materials"}
          {filtered && <button type="button" className="link" onClick={reset}>Clear filters</button>}
        </p>

        {results.length > 0 ? (
          <ul className={`items is-${view}`}>
            {results.map((item) => (
              <li key={item.slug}>
                <button type="button" className="item-main" onClick={() => onOpenItem(item.slug)}>
                  <Picture item={item} />
                  <span className="item-text">
                    <strong>{item.name}</strong>
                    {item.type !== "Cement" && <em>{item.type}</em>}
                    <span>{item.short}</span>
                  </span>
                  <span className="item-more">View details <ArrowRight size={16} /></span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty">
            <h3>Nothing matches those filters</h3>
            <p>Clear them to see everything, or ask us directly.</p>
            <button type="button" className="btn btn-dark" onClick={reset}>Clear filters</button>
            <a className="btn" href={waLink(`Hello ${COMPANY.name}, do you supply ${query || "this material"}?`)} target="_blank" rel="noreferrer">
              <MessageCircle size={17} /> Ask on WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   MATERIAL DETAILS
========================================================= */

function MaterialDialog({ item, onClose, onOpenItem }) {
  const [image, setImage] = useState(item.images[0]);
  const related = inCategory(item.category).filter((other) => other !== item);

  return (
    <Dialog label={item.name} className="sheet" onClose={onClose}>
      <div className="sheet-grid">
        <div>
          <Picture item={item} src={image} alt={item.name} eager />
          {item.images.length > 1 && (
            <div className="thumbs">
              {item.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-pressed={src === image}
                  aria-label={`Photo ${i + 1} of ${item.images.length}`}
                  onClick={() => setImage(src)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2>{item.name}</h2>
          <p>{item.description}</p>
          <ul className="ticks">
            {item.points.map((point) => (
              <li key={point}><Check size={17} /> {point}</li>
            ))}
          </ul>
          <dl className="specs">
            <div><dt>Type</dt><dd>{item.type}</dd></div>
            <div className="wide"><dt>Best for</dt><dd>{item.bestFor}</dd></div>
            <div><dt>Grade and size</dt><dd>Confirmed on enquiry</dd></div>
          </dl>

          <div className="ask">
            <a className="btn btn-orange" href={askAbout(item.name)} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> Enquire on WhatsApp
            </a>
            <a className="btn" href={telLink(COMPANY.phone)}>
              <Phone size={17} /> Call us
            </a>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="related">
          <h3>More {CATEGORIES.find((c) => c.id === item.category).name.toLowerCase()}</h3>
          <div>
            {related.map((other) => (
              <button key={other.slug} type="button" onClick={() => onOpenItem(other.slug)}>
                <Picture item={other} />
                {other.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </Dialog>
  );
}

/* =========================================================
   ESTIMATOR
   Standard site arithmetic. Dimensions are in feet and inches because
   that is how slabs and walls are usually described on site.
========================================================= */

const FT3_TO_M3 = 0.0283168;
const FT2_TO_M2 = 0.092903;
const M3_TO_CFT = 35.3147;
const BAG_M3 = 0.0347; // one 50 kg bag of cement

// Nominal mixes, cement : sand : aggregate
const MIXES = { M15: [1, 2, 4], M20: [1, 1.5, 3], M25: [1, 1, 2] };

function concreteFor(length, width, inches, grade) {
  const [c, s, a] = MIXES[grade];
  // Dry materials take about 54% more volume than the finished concrete.
  const part = (length * width * (inches / 12) * FT3_TO_M3 * 1.54) / (c + s + a);
  return {
    cement: Math.ceil((part * c) / BAG_M3),
    sand: Math.ceil(part * s * M3_TO_CFT),
    metal: Math.ceil(part * a * M3_TO_CFT),
  };
}

// Bricks of 230 x 110 x 75 mm with 10 mm joints, laid in 1:6 mortar.
function wallFor(length, height, inches) {
  const area = length * height * FT2_TO_M2;
  const full = inches === 9;
  const net = (area / (0.24 * 0.085)) * (full ? 2 : 1);
  const mortar = area * (full ? 0.23 : 0.11) - net * 0.23 * 0.11 * 0.075;
  const part = (mortar * 1.33) / 7;
  return {
    bricks: Math.ceil((net * 1.05) / 10) * 10, // 5% for breakage
    cement: Math.ceil(part / BAG_M3),
    sand: Math.ceil(part * 6 * M3_TO_CFT),
  };
}

function NumberField({ id, label, suffix, value, onChange }) {
  return (
    <label htmlFor={id}>
      {label}
      <span className="num">
        <input
          id={id} type="number" min="0" step="any" inputMode="decimal"
          value={value} onChange={(e) => onChange(e.target.value)}
        />
        <i>{suffix}</i>
      </span>
    </label>
  );
}

function Estimator() {
  const [job, setJob] = useState("concrete");
  const [length, setLength] = useState("20");
  const [width, setWidth] = useState("15");
  const [thickness, setThickness] = useState("5");
  const [height, setHeight] = useState("10");
  const [wall, setWall] = useState(9);
  const [grade, setGrade] = useState("M20");


  const size = (value) => Math.max(0, Number(value) || 0);
  let rows;
  if (job === "concrete") {
    const need = concreteFor(size(length), size(width), size(thickness), grade);
    rows = [
      ["Cement", need.cement, "bags"],
      ["M-Sand", need.sand, "cft"],
      ["Blue metal", need.metal, "cft"],
    ];
  } else {
    const need = wallFor(size(length), size(height), wall);
    rows = [
      ["Bricks", need.bricks, "nos"],
      ["Cement", need.cement, "bags"],
      ["M-Sand", need.sand, "cft"],
    ];
  }
  const summary = rows.map(([label, amount, unit]) => `${label}: ${amount} ${unit}`).join(", ");

  return (
    <section className="section estimator" id="estimator">
      <div className="wrap">
        <div className="est-form">
          <h2>How much do you need?</h2>
          <p>Enter your slab or wall size for a working quantity.</p>

          <div className="chips" role="group" aria-label="Type of work">
            <button type="button" aria-pressed={job === "concrete"} onClick={() => setJob("concrete")}>Concrete slab</button>
            <button type="button" aria-pressed={job === "wall"} onClick={() => setJob("wall")}>Brick wall</button>
          </div>

          <div className="est-fields">
            <NumberField id="est-length" label="Length" suffix="ft" value={length} onChange={setLength} />
            {job === "concrete" ? (
              <>
                <NumberField id="est-width" label="Width" suffix="ft" value={width} onChange={setWidth} />
                <NumberField id="est-thick" label="Thickness" suffix="in" value={thickness} onChange={setThickness} />
                <label htmlFor="est-grade">
                  Concrete grade
                  <select id="est-grade" value={grade} onChange={(e) => setGrade(e.target.value)}>
                    {Object.entries(MIXES).map(([name, mix]) => (
                      <option key={name} value={name}>{name} ({mix.join(" : ")})</option>
                    ))}
                  </select>
                </label>
              </>
            ) : (
              <>
                <NumberField id="est-height" label="Height" suffix="ft" value={height} onChange={setHeight} />
                <label htmlFor="est-wall">
                  Wall thickness
                  <select id="est-wall" value={wall} onChange={(e) => setWall(Number(e.target.value))}>
                    <option value={9}>9 inch</option>
                    <option value={4.5}>4.5 inch</option>
                  </select>
                </label>
              </>
            )}
          </div>
        </div>

        <div className="est-result">
          <dl aria-live="polite">
            {rows.map(([label, amount, unit]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{amount.toLocaleString("en-IN")} <small>{unit}</small></dd>
              </div>
            ))}
          </dl>
          <a className="btn btn-dark" href={askAbout(`these quantities: ${summary}`)} target="_blank" rel="noreferrer">
            <MessageCircle size={17} /> Ask about these quantities
          </a>
          <p>
            {job === "concrete"
              ? "Nominal mix, 50 kg bags. Steel is not included. "
              : "Assumes 230 × 110 × 75 mm bricks, 1:6 mortar and 5% breakage. Doors and windows are not deducted. "}
            This is a guide only. Confirm quantities with your engineer.
          </p>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ORDERING AND DELIVERY
========================================================= */

const STEPS = [
  ["Tell us what you need", "Call, message or fill in the form with the material and the site location."],
  ["We confirm and quote", "We check the right grade or size for the work, availability and price for your location."],
  ["Loaded and delivered", "Your material is loaded, transported and unloaded at your site."],
];

function Delivery() {
  return (
    <section className="section" id="delivery">
      <div className="wrap delivery">
        <div>
          <h2>From our yard to your site</h2>
          <ol>
            {STEPS.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <a className="btn btn-dark" href={telLink(COMPANY.phone)}>
            <Phone size={17} /> Call {COMPANY.phone}
          </a>
        </div>
        {DELIVERY_VIDEOS.map(({ src, caption }) => (
          <figure key={src}>
            <video controls playsInline preload="metadata" aria-label={caption} src={`${src}#t=2`} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   CLIENTS, ABOUT
========================================================= */

/* Words left out of a builder's initials, so "Noah Construction" is "N". */
const COMMON_WORDS = /^(constructions?|builders?|developers?|propert(y|ies))$/i;

function initialsOf(name) {
  const words = name.split(/\s+/);
  const own = words.filter((word) => !COMMON_WORDS.test(word));
  const picked = own.length ? own : words;
  if (picked.length === 1) return picked[0].includes("&") ? picked[0] : picked[0][0];
  return picked.slice(0, 2).map((word) => word[0]).join("");
}

/* Stands in for a logo: the initials on one of eight colour and shape styles. */
function ClientBadge({ name, tone }) {
  const initials = initialsOf(name).toUpperCase();
  return (
    <span className={`client-badge tone-${tone % 8} ${initials.length > 2 ? "is-long" : ""}`} aria-hidden="true">
      {initials}
    </span>
  );
}

function ClientCard({ client, number }) {
  return (
    <article>
      <span className="client-no">{String(number).padStart(2, "0")}</span>
      <div className="client-logo">
        {client.logo ? <img src={client.logo} alt="" loading="lazy" /> : <ClientBadge name={client.name} tone={number - 1} />}
      </div>
      <div className="client-body">
        <h3>{client.name}</h3>
        {client.location && (
          <p className="client-place"><MapPin size={15} /> {client.location}</p>
        )}
        <p className="client-label">Supplied</p>
        <ul className="client-tags">
          {client.materials.map((material) => <li key={material}>{material}</li>)}
        </ul>
        {client.website && (
          <a className="link" href={client.website} target="_blank" rel="noreferrer">
            Visit website <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </article>
  );
}

/* The client cards drift slowly sideways in a loop. The row is drawn twice
   and slides by exactly one row, so the loop has no jump; the second copy is
   hidden from screen readers and the keyboard. Pointing at the row or
   tabbing into it pauses it. With reduced motion it is a still row that
   scrolls by hand. */
function ClientCarousel() {
  return (
    <div className="clients" style={{ "--count": CLIENTS.length }}>
      <div className="clients-track">
        <div className="clients-set">
          {CLIENTS.map((client, i) => <ClientCard key={client.name} client={client} number={i + 1} />)}
        </div>
        <div className="clients-set" aria-hidden="true" inert>
          {CLIENTS.map((client, i) => <ClientCard key={client.name} client={client} number={i + 1} />)}
        </div>
      </div>
    </div>
  );
}

function Clients() {
  return (
    <section className="section" id="clients">
      <div className="wrap">
        <div className="head-row clients-head">
          <div>
            <p className="eyebrow">Our clients <i>/</i> Trusted on site</p>
            <h2>Builders we supply</h2>
          </div>
          <p className="lede">Construction firms across Chennai that build with our materials.</p>
        </div>
      </div>

      <ClientCarousel />

      <div className="wrap">
        <p className="clients-note">Client details are shared by {COMPANY.name}.</p>

        <div className="client-join">
          <div>
            <h3>Building in Chennai?</h3>
            <p>Join the builders who get their sand, blue metal, steel, bricks and cement from us.</p>
          </div>
          <div className="client-join-actions">
            <a className="btn btn-dark" href="#contact">Get a quote <ArrowRight size={17} /></a>
            <a className="btn" href={waLink(HELLO)} target="_blank" rel="noreferrer">
              <MessageCircle size={17} /> WhatsApp
            </a>
          </div>
        </div>

        <div className="award">
          <img src={AWARD.image} alt={`${AWARD.title} plaque presented to ${COMPANY.name} by ${AWARD.from}`} loading="lazy" />
          <div>
            <p className="eyebrow">Recognition <i>/</i> {AWARD.date.slice(-4)}</p>
            <h3>{AWARD.title}</h3>
            <p className="award-text">
              Presented to {COMPANY.name} by {AWARD.from}, one of our construction clients, on {AWARD.date}.
            </p>
          </div>
          <span className="award-mark" aria-hidden="true"><Award size={28} /></span>
          <span className="award-year" aria-hidden="true">{AWARD.date.slice(-4)}</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about">
        <figure>
          <img
            src={COMPANY.ownerPhoto}
            alt={`${COMPANY.owner}, ${COMPANY.ownerRole.toLowerCase()}`}
            width="1280" height="1599" loading="lazy"
          />
          <figcaption>
            <strong>{COMPANY.owner}</strong>
            {COMPANY.ownerRole}
          </figcaption>
        </figure>
        <div>
          <h2>Built on trust, led by experience</h2>
          <p>
            For {COMPANY.experienceYears} years, {COMPANY.name} has supplied builders with
            dependable materials and professional service.
          </p>
          <ul className="promises">
            {PROMISES.map(({ icon, title, text }) => {
              const Icon = PROMISE_ICONS[icon];
              return (
                <li key={title}>
                  <Icon size={26} strokeWidth={1.75} />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="wrap network">
        <h3>Our network across the construction trade</h3>
        <ul>
          {NETWORK.map(({ name, icon }) => {
            const Icon = NETWORK_ICONS[icon];
            return <li key={name}><Icon size={20} /> {name}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}

/* =========================================================
   CONTACT
========================================================= */

function EnquiryForm() {
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    const message = [
      `New enquiry for ${COMPANY.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.location && `Site: ${form.location}`,
      `Material: ${form.material}`,
      form.details && `Notes: ${form.details}`,
    ].filter(Boolean).join("\n");

    if (event.nativeEvent.submitter?.value === "email") {
      window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Material enquiry")}&body=${encodeURIComponent(message)}`;
      setStatus("Your email app should open with the enquiry filled in. Press send there to finish.");
    } else {
      window.open(waLink(message), "_blank", "noopener,noreferrer");
      setStatus("WhatsApp should open with your enquiry filled in. Press send there to finish.");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Ask for a quote</h3>

      <label>
        Material
        <select id="f-material" name="material" defaultValue="" required>
          <option value="" disabled>Choose a material</option>
          {CATEGORIES.map((c) => (
            <optgroup key={c.id} label={c.name}>
              {inCategory(c.id).map((item) => <option key={item.slug}>{item.name}</option>)}
            </optgroup>
          ))}
          <option>Several materials</option>
        </select>
      </label>

      <div className="two">
        <label>Your name<input id="f-name" name="name" required autoComplete="name" /></label>
        <label>Phone<input id="f-phone" name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <label>Site location<input id="f-location" name="location" placeholder="Area or address" /></label>
      <label>
        Notes
        <textarea id="f-details" name="details" rows="3" placeholder="Quantity, grade, when you need it" />
      </label>

      <div className="form-foot">
        <button type="submit" className="btn btn-orange" value="whatsapp">
          <MessageCircle size={18} /> Send on WhatsApp
        </button>
        <button type="submit" className="btn" value="email">
          <Mail size={17} /> Send by email
        </button>
      </div>
      <p role="status">{status}</p>
    </form>
  );
}

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="wrap contact">
        <div>
          <h2>Tell us what you’re building</h2>
          <ul className="reach">
            <li>
              <Phone size={20} />
              <span>
                <a href={telLink(COMPANY.phone)}>{COMPANY.phone}</a>
                <a href={telLink(COMPANY.phone2)}>{COMPANY.phone2}</a>
              </span>
            </li>
            <li><Mail size={20} /><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            <li><Clock size={20} /><span>{COMPANY.hours}</span></li>
            <li>
              <MapPin size={20} />
              <a href={MAP_LINK} target="_blank" rel="noreferrer">{COMPANY.address}</a>
            </li>
          </ul>
          <iframe
            title={`Map showing ${COMPANY.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY.address)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}

/* Hidden at the very top, where it would cover the hero panels. */
function WhatsAppButton() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > 240);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      className={`wa-float ${shown ? "" : "is-hidden"}`}
      href={waLink(HELLO)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} />
    </a>
  );
}

function Footer({ page, onNavigate }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <Brand />
        <nav aria-label="Footer">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} aria-current={currentPage(href, page)} onClick={() => onNavigate(href)}>{label}</a>
          ))}
        </nav>
        <p>© {new Date().getFullYear()} {COMPANY.name}, {COMPANY.city}</p>
      </div>
    </footer>
  );
}

/* =========================================================
   APP
========================================================= */

const HOME_TITLE = document.title;

export default function App() {
  const { page, item, openItem, closeItem, showMaterials } = useRoute();
  const [filters, setFilters] = useState(NO_FILTERS);
  const shownPage = useRef(page);
  const scrollTarget = useRef(null);

  // After changing page, go to the section that was asked for, or to the top.
  useLayoutEffect(() => {
    const id = scrollTarget.current ?? (page === "home" ? window.location.hash.slice(1) : "");
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "instant" });
    else if (shownPage.current !== page) window.scrollTo({ top: 0, behavior: "instant" });
    scrollTarget.current = null;
    shownPage.current = page;
    document.title = page === "materials" ? `Materials catalogue | ${COMPANY.name}` : HOME_TITLE;
  }, [page]);

  // A new search starts fresh, so an earlier category or use cannot hide matches.
  const showFiltered = (part, sectionId) => {
    setFilters({ ...NO_FILTERS, ...part });
    if (page === "materials") {
      scrollToId(sectionId);
    } else {
      scrollTarget.current = sectionId;
      showMaterials();
    }
  };
  const search = (query) => showFiltered({ query }, "results");

  // The Materials link always shows the whole range.
  const handleNavigate = (href) => {
    if (href === "#materials") setFilters(NO_FILTERS);
  };

  return (
    <>
      <LogoFilter />
      <Header page={page} onNavigate={handleNavigate} />

      {page === "materials" ? (
        <main>
          <Catalogue filters={filters} setFilters={setFilters} onSearch={search} onOpenItem={openItem} />
        </main>
      ) : (
        <main>
          <Hero onExplore={() => handleNavigate("#materials")} />
          <MaterialRange
            onCategory={(category) => showFiltered({ category }, "materials")}
            onOpenItem={openItem}
            onSearch={search}
          />
          <HowWeWork />
          <Estimator />
          <Delivery />
          <Clients />
          <Gallery />
          <About />
          <Contact />
        </main>
      )}

      <Footer page={page} onNavigate={handleNavigate} />

      <WhatsAppButton />

      <nav className="mobile-bar" aria-label="Quick contact">
        <a href={telLink(COMPANY.phone)}><Phone size={20} /> Call</a>
        <a href={waLink(HELLO)} target="_blank" rel="noreferrer"><MessageCircle size={20} /> WhatsApp</a>
        <a href="#contact"><Mail size={20} /> Enquire</a>
      </nav>

      {item && (
        <MaterialDialog key={item.slug} item={item} onClose={closeItem} onOpenItem={openItem} />
      )}
    </>
  );
}
