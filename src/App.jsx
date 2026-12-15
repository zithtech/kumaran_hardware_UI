import { useState, useEffect, useRef, useCallback } from "react";

import {
  Menu, X, ArrowRight, ArrowDown, Phone, Mail, MapPin, Clock, Globe,
  ExternalLink, MessageCircle, Send, ShieldCheck, Users, Truck,
  Handshake, MessagesSquare, CheckCircle, Sun, Moon, Building2,
  Ruler, HardHat, Hammer, Package, Boxes, Droplets, Zap, Bug,
  Paintbrush, LayoutGrid, ChevronDown
} from "lucide-react";

import "./App.css";
import {
  COMPANY,
  PRODUCTS,
  CLIENTS,
  NETWORK,
  BRICK_VARIETIES,
  SAND_VARIETIES,
} from "./data";
import Gallery from "./Gallery";
/* =========================================================
   NAVIGATION AND HELPERS
========================================================= */

const NAV = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Products", "#products"],
  ["Why Choose Us", "#why-us"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"],
];

const NETWORK_ICONS = {
  Ruler, HardHat, Hammer, Package, Boxes,
  Droplets, Zap, Bug, Paintbrush, LayoutGrid,
};

const waLink = (message) =>
  COMPANY.whatsapp
    ? `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`
    : null;

const telLink = () =>
  COMPANY.phone
    ? `tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`
    : null;

const existingConnections = [
  ...new Set(CLIENTS.flatMap((client) => client.connections || [])),
];

const targetConnections = [
  ...new Set(CLIENTS.flatMap((client) => client.additional || [])),
];

/* =========================================================
   REVEAL ANIMATION
========================================================= */

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("in");
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* =========================================================
   IMAGE WITH FALLBACK
========================================================= */

function Img({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <Building2 size={34} />
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/* =========================================================
   SECTION HEADING
========================================================= */

function SectionHead({ tag, title, em, text, light = false }) {
  return (
    <Reveal className={`section-head ${light ? "light" : ""}`}>
      <span className="tag">{tag}</span>
      <h2>
        {title} {em && <em>{em}</em>}
      </h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}

/* =========================================================
   THEME
========================================================= */

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("kh-theme") || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("kh-theme", theme);
    } catch {
      // Theme still works for this visit.
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === "light" ? "dark" : "light"));

  return { theme, toggleTheme };
}

const HEADER_NAV = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Products", "#products", true],
  ["Why Us", "#why-us"],
  ["Gallery", "#gallery"],
  ["Contact Us", "#contact"],
];

function LogoMark({ size = 52 }) {
  return (
    <svg
      className="kh-logo-mark"
      width={size}
      height={(size * 56) / 70}
      viewBox="0 0 70 56"
      aria-hidden="true"
    >
      <path fill="#ff8a1f" d="M0 0h17v23L40 0h21L31 30 17 42v14H0z" />
      <path fill="#fff" d="M25 36l18-14 27 34H46L36 44z" />
      <path fill="#ff8a1f" d="M39 36l6-4 9 12h-9z" opacity=".95" />
    </svg>
  );
}

function Brand({ onClick }) {
  return (
    <a
      className="brand kh-brand"
      href="#home"
      onClick={onClick}
      aria-label="Kumaran Hardwares home"
    >
    <img
  src="/images/kumaran_logo_K_-removebg-preview.png"
  alt="Kumaran logo"
  className="kh-logo-image"
/>
      <span className="kh-wordmark">
        <strong>KUMARAN</strong>
        <small>HARDWARES</small>
      </span>
    </a>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("#home");
  const { theme, toggleTheme } = useTheme();

  const isMobile = () => window.matchMedia("(max-width: 900px)").matches;

  const close = useCallback(() => {
    setOpen(false);
    setProductsOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    const onResize = () => {
      if (window.innerWidth > 900) close();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [close]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const ids = HEADER_NAV.map(([, href]) => href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (event, hasMenu) => {
    // On mobile, tapping "Products" opens/closes the dropdown
    if (hasMenu && isMobile()) {
      event.preventDefault();
      setProductsOpen((v) => !v);
      return;
    }
    close();
  };

  return (
    <header className={`header ${solid || open ? "solid" : ""}`}>
      <div className="header-inner">
        <Brand onClick={close} />

        <button
          type="button"
          className="burger"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => {
            setOpen((v) => !v);
            setProductsOpen(false);
          }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav kh-nav ${open ? "open" : ""}`}>
          <div className="kh-links">
            {HEADER_NAV.map(([label, href, hasMenu]) => (
              <div
                className={`kh-item ${hasMenu ? "has-menu" : ""} ${
                  hasMenu && productsOpen ? "dropdown-open" : ""
                }`}
                key={href}
              >
                <a
                  href={href}
                  className={active === href ? "is-active" : ""}
                  aria-haspopup={hasMenu ? "true" : undefined}
                  aria-expanded={hasMenu ? productsOpen : undefined}
                  onClick={(e) => handleNavClick(e, hasMenu)}
                >
                  {label}
                  {hasMenu && <ChevronDown size={16} className="kh-chevron" />}
                </a>

                {hasMenu && (
                  <div className="kh-dropdown">
                    {PRODUCTS.map((p) => (
                      <a key={p.slug} href="#products" onClick={close}>
                        {p.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="kh-actions">
            <button
              type="button"
              className="theme-toggle kh-theme"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "bright"} mode`}
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <a className="kh-quote" href="#contact" onClick={close}>
              Get a Quote <ArrowRight size={16} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

/* =========================================================
   HERO WITH QUARRY SUNRISE VIDEO BACKGROUND
   Video file: public/videos/quarry-sunrise.mp4
========================================================= */

function QuarryScene() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const playPromise = video.play();

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Keep the fallback background if autoplay is blocked.
      });
    }
  }, []);

  return (
    <div className="qh-scene">
      <video
        ref={videoRef}
        className="qh-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/blue-metal.jpg"
      >
        <source
          src="/videos/quarry-sunrise.mp4"
          type="video/mp4"
        />
        Your browser does not support HTML video.
      </video>

      <div className="qh-shade"></div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero qh-hero" id="home">
      <QuarryScene />

      <div className="qh-inner">
        <Reveal className="qh-content">
          <span className="qh-eyebrow">
            YOUR TRUSTED CONSTRUCTION
            <br />
            MATERIAL SUPPLIER <i />
          </span>

          <h1>
            <span>Strong foundations.</span>
            <em>Stronger futures.</em>
          </h1>

          <p className="qh-tagline">
            Quality Materials <b>|</b> Reliable Supply <b>|</b> Built to Last
          </p>

          <a className="qh-cta" href="#products">
            Explore Our Products <ArrowRight size={18} />
          </a>

          <div className="qh-trust">
            <div>
              <ShieldCheck size={38} strokeWidth={1.5} />
              <span>Premium<br />Quality</span>
            </div>
            <div>
              <Truck size={38} strokeWidth={1.5} />
              <span>On-Time<br />Delivery</span>
            </div>
            <div>
              <Handshake size={38} strokeWidth={1.5} />
              <span>Trusted<br />Partner</span>
            </div>
          </div>
        </Reveal>
      </div>

      <a href="#about" className="qh-scroll" aria-label="Scroll down">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}

/* =========================================================
   OWNER SPOTLIGHT
========================================================= */

function OwnerSpotlight() {
  return (
    <section className="owner-section" id="owner">
      <div className="owner-orbit orbit-one" />
      <div className="owner-orbit orbit-two" />

      <div className="container owner-grid">
        <Reveal className="owner-photo-column">
          <div className="owner-photo-glow" />
          <div className="owner-photo-frame">
            <Img
              src={COMPANY.ownerPhoto}
              alt={`${COMPANY.owner}, owner of ${COMPANY.name}`}
              className="owner-photo"
            />
          </div>

        <div className="owner-experience">
  <strong>{COMPANY.experienceYears}+</strong>
  <span>YEARS OF<br />EXPERIENCE</span>
</div>

          <div className="owner-float owner-float-top">
            <HardHat size={16} /> Trusted Supplier
          </div>
          <div className="owner-float owner-float-bottom">
            <Handshake size={16} /> Customer First
          </div>
        </Reveal>

        <Reveal className="owner-content" delay={150}>
          <span className="tag">MEET THE OWNER</span>
          <h2>
            Built on Trust.
            <br />
            <em>Led by Experience.</em>
          </h2>

          <h3>{COMPANY.owner}</h3>
          <p className="owner-position">{COMPANY.ownerRole}</p>

          <div className="owner-divider" />

          <p>
            At {COMPANY.name}, our journey is built on trust, commitment
            and quality service. With {COMPANY.experienceYears} years of
            business experience, we focus on supplying River Sand, M-Sand
            and Blue Metal for construction requirements.
          </p>

          <p>
            Our goal is to build long-term relationships with customers
            through dependable materials and professional service.
          </p>

          <div className="owner-points">
            <span><CheckCircle size={16} /> Quality Materials</span>
            <span><CheckCircle size={16} /> Trusted Service</span>
            <span><CheckCircle size={16} /> Customer Commitment</span>
          </div>

          <div className="owner-signature">
            <span>Thank you for trusting us.</span>
            <strong>KUMARAN HARDWARES</strong>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   STATISTICS
========================================================= */

function Stats() {
  const stats = [
    [COMPANY.experienceYears + "+", "Years of Experience"],
    [PRODUCTS.length, "Core Materials"],
    [CLIENTS.length, "Customer Stories"],
    [existingConnections.length, "Business Connections"],
  ];

  return (
    <section className="stats">
      <div className="container stats-grid">
        {stats.map(([value, label]) => (
          <Reveal key={label} className="stat-item">
            <strong>{value}</strong>
            <span>{label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   PRODUCT MODAL
========================================================= */

function ProductModal({ product, onClose, onEnquire }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const whatsapp = waLink(
    `Hello ${COMPANY.name}, I would like to enquire about ${product.name}.`
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="product-modal product-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} details`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X />
        </button>

        {/* PRODUCT IMAGE */}
        <div className="modal-image product-detail-image">
          <Img src={product.image} alt={product.name} />
          <span className="product-image-label">
            {product.tag}
          </span>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="modal-content product-detail-content">
          <span className="tag">KUMARAN HARDWARES PRODUCTS</span>

          <h2>{product.name}</h2>

          <p className="product-detail-description">
            {product.details}
          </p>

          {/* HIGHLIGHTS */}
          <div className="product-detail-block">
            <h4>
              <ShieldCheck size={19} />
              Product Highlights
            </h4>

            <div className="product-highlight-grid">
              {(product.highlights || []).map((item) => (
                <div className="product-highlight" key={item}>
                  <CheckCircle size={17} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* APPLICATIONS */}
          <div className="product-detail-block">
            <h4>
              <HardHat size={19} />
              Common Applications
            </h4>

            <ul className="checks product-application-list">
              {product.uses.map((use) => (
                <li key={use}>
                  <CheckCircle size={17} />
                  {use}
                </li>
              ))}
            </ul>
          </div>

          {/* PRODUCT INFORMATION */}
          <div className="product-detail-block">
            <h4>
              <Package size={19} />
              Product Information
            </h4>

            <div className="product-info-grid">
              <div>
                <span>Material Type</span>
                <strong>{product.productType}</strong>
              </div>

              <div>
                <span>Sizes / Grades</span>
                <strong>{product.grades}</strong>
              </div>

              <div>
                <span>Availability</span>
                <strong>{product.availability}</strong>
              </div>

              <div>
                <span>Pricing</span>
                <strong>{product.pricing}</strong>
              </div>
            </div>
          </div>

          {/* CUSTOMER GUIDANCE */}
          <div className="product-selection-note">
            <h4>Need help choosing?</h4>
            <p>{product.selectionNote}</p>
          </div>

          <p className="note">
            Final material suitability, sizes, grades, availability
            and pricing are confirmed directly on enquiry.
          </p>

          {/* ENQUIRY BUTTONS */}
          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-accent"
              onClick={() => {
                onClose();
                onEnquire(product.name);
              }}
            >
              Enquire About {product.name}
              <ArrowRight size={16} />
            </button>

            {whatsapp && (
              <a
                className="btn btn-whatsapp"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FULL-PAGE PRODUCT DETAILS
========================================================= */

function ProductDetailPage({ product, onBack, onEnquire }) {
  const isBricks = product.slug === "bricks";

  const isSand = [
    "river-sand",
    "m-sand",
    "filling-sand"
  ].includes(product.slug);

  const varieties = isBricks
    ? BRICK_VARIETIES
    : isSand
      ? SAND_VARIETIES
      : [];

  const pageTitle = isBricks
    ? "Explore Our Brick Varieties"
    : isSand
      ? "Explore Our Sand Varieties"
      : product.name;

  const pageDescription = isBricks
    ? "Explore the available brick varieties and contact our team for product information and quotations."
    : isSand
      ? "Explore our available sand materials and discuss your construction requirements with our team."
      : product.details;

  const displayImage =
    product.slug === "steel"
      ? "/images/steelkh.jpeg"
      : product.image;

  const whatsapp = waLink(
    `Hello ${COMPANY.name}, I would like to enquire about ${product.name}.`
  );

  return (
    <section className="section product-page">
      <div className="container">

        <button
          type="button"
          className="btn btn-outline product-back-button"
          onClick={onBack}
        >
          <ArrowRight
            size={17}
            style={{ transform: "rotate(180deg)" }}
          />
          Back to Products
        </button>

        <div className="product-page-heading">
          <span className="tag">KUMARAN HARDWARES</span>
          <h1>{pageTitle}</h1>
          <p>{pageDescription}</p>
        </div>

        {varieties.length > 0 ? (
          <div className="product-variety-grid">
            {varieties.map((item) => (
              <article
                className="product-variety-card"
                key={item.slug}
              >
                {item.gallery?.length > 0 ? (
                  <div className="product-variety-gallery">
                    {item.gallery.map((image, index) => (
                      <div
                        className="product-variety-image"
                        key={`${item.slug}-${index}`}
                      >
                        <Img src={image} alt={`${item.name} ${index + 1}`} />
                      </div>
                    ))}
                  </div>
                ) : item.image ? (
                  <div className="product-variety-image">
                    <Img src={item.image} alt={item.name} />
                  </div>
                ) : (
                  <div className="product-variety-placeholder">
                    Image coming soon
                  </div>
                )}

                <div className="product-variety-content">
                  <span className="tag">PRODUCT VARIETY</span>
                  <h2>{item.name}</h2>
                  <p>{item.description}</p>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onEnquire(item.name)}
                  >
                    Enquire About {item.name}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="product-single-detail">
            <div className="product-single-image">
              <Img src={displayImage} alt={product.name} />
            </div>

            <div className="product-single-content">
              <span className="tag">{product.tag}</span>
              <h2>{product.name}</h2>
              <p>{product.details}</p>

              <div className="product-detail-block">
                <h4>
                  <ShieldCheck size={19} />
                  Product Highlights
                </h4>

                <div className="product-highlight-grid">
                  {(product.highlights || []).map((item) => (
                    <div className="product-highlight" key={item}>
                      <CheckCircle size={17} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="product-detail-block">
                <h4>
                  <HardHat size={19} />
                  Common Applications
                </h4>

                <ul className="checks product-application-list">
                  {(product.uses || []).map((use) => (
                    <li key={use}>
                      <CheckCircle size={17} />
                      {use}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="product-detail-block">
                <h4>
                  <Package size={19} />
                  Product Information
                </h4>

                <div className="product-info-grid">
                  <div>
                    <span>Material Type</span>
                    <strong>{product.productType}</strong>
                  </div>
                  <div>
                    <span>Sizes / Grades</span>
                    <strong>{product.grades}</strong>
                  </div>
                  <div>
                    <span>Availability</span>
                    <strong>{product.availability}</strong>
                  </div>
                  <div>
                    <span>Pricing</span>
                    <strong>{product.pricing}</strong>
                  </div>
                </div>
              </div>

              <div className="product-selection-note">
                <h4>Need help choosing?</h4>
                <p>{product.selectionNote}</p>
              </div>

              <div className="product-page-actions">
                <button
                  type="button"
                  className="btn btn-accent"
                  onClick={() => onEnquire(product.name)}
                >
                  Enquire About {product.name}
                  <ArrowRight size={16} />
                </button>

                {whatsapp && (
                  <a
                    className="btn btn-whatsapp"
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="product-page-bottom">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onBack}
          >
            Back to All Products
          </button>
        </div>

      </div>
    </section>
  );
}

/* =========================================================
   PRODUCTS
========================================================= */

function ProductCard({ product, index, onView, onEnquire }) {
  const whatsapp = waLink(
    `Hello ${COMPANY.name}, I would like to enquire about ${product.name}.`
  );

  return (
    <Reveal delay={index * 80}>
      <article className="product-card">
        <button
          type="button"
          className="product-image"
          onClick={() => onView(product)}
          aria-label={`View ${product.name}`}
        >
          <Img src={product.image} alt={product.name} />
          <span className="product-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="image-overlay">VIEW MATERIAL</span>
        </button>

        <div className="product-body">
          <span className="tag">{product.tag}</span>
          <h3>{product.name}</h3>
          <p>{product.short}</p>

          <div className="product-actions">
            <button
              type="button"
              className="btn btn-primary btn-small"
              onClick={() => onView(product)}
            >
              View Details
            </button>

            <button
              type="button"
              className="btn btn-outline btn-small"
              onClick={() => onEnquire(product.name)}
            >
              Enquire
            </button>

            {whatsapp && (
              <a className="icon-btn" href={whatsapp} target="_blank" rel="noreferrer" aria-label={`WhatsApp about ${product.name}`}>
                <MessageCircle size={18} />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Products({ onEnquire }) {
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section className="section" id="products">
      <div className="container">
        <SectionHead
          tag="OUR PRODUCTS"
          title="Materials for"
          em="strong foundations."
          text="Explore our construction materials. Contact us to discuss your requirements."
        />

        <div className="product-grid">
          {PRODUCTS.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              index={index}
              onView={setSelected}
              onEnquire={onEnquire}
            />
          ))}
        </div>
      </div>

      {selected && (
        <ProductModal
          product={selected}
          onClose={close}
          onEnquire={onEnquire}
        />
      )}
    </section>
  );
}
/* =========================================================
   WHY CHOOSE US
========================================================= */

const STRENGTHS = [
  [ShieldCheck, "Quality-Focused Supply", "Materials selected with care for your project."],
  [Users, "Customer-First Approach", "Your requirements matter to us."],
  [Truck, "Supply Support", "Support with planning your material requirements."],
  [Handshake, "Business Relationships", "Building trust with customers and contractors."],
  [MessagesSquare, "Clear Communication", "Straightforward answers to every enquiry."],
];

function WhyUs() {
  return (
    <section className="section section-dark" id="why-us">
      <div className="container">
        <SectionHead
          light
          tag="WHY KUMARAN HARDWARES"
          title="Built on"
          em="trust."
          text="A customer-focused approach to construction material supply."
        />

        <div className="strength-grid">
          {STRENGTHS.map(([Icon, title, description], index) => (
            <Reveal key={title} delay={index * 70} className="strength-card">
              <Icon size={30} />
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ABOUT
========================================================= */

function About() {
  return (
    <section className="section about-section owner-section" id="about">
      <div className="container owner-grid">

        {/* OWNER PHOTO */}
        <Reveal className="owner-photo-column">
          <div className="owner-photo-glow" />

          <div className="owner-photo-frame">
            <Img
              src={COMPANY.ownerPhoto}
              alt="Thangarajan Natarajan, Founder and Business Owner"
              className="owner-photo"
            />
          </div>

          <div className="owner-experience">
            <strong>{COMPANY.experienceYears}+</strong>
            <span>YEARS OF<br />EXPERIENCE</span>
          </div>

          <div className="owner-float owner-float-top">
            <HardHat size={16} /> Trusted Supplier
          </div>

          <div className="owner-float owner-float-bottom">
            <Handshake size={16} /> Customer First
          </div>
        </Reveal>

        {/* OWNER INFORMATION */}
        <Reveal className="owner-content" delay={150}>
          <span className="tag">ABOUT US · MEET THE OWNER</span>

          <h2>
            Built on Trust.
            <br />
            <em>Led by Experience.</em>
          </h2>

          <h3>Thangarajan Natarajan</h3>
          <p className="owner-position">
            Founder &amp; Business Owner
          </p>

          <div className="owner-divider" />

          <p>
            At Kumaran Hardwares, our journey is built on trust,
commitment and quality service. With {COMPANY.experienceYears} years of
business experience, we focus on supplying River Sand,
M-Sand and Blue Metal for construction requirements.
          </p>

          <p>
            Our goal is to build long-term relationships with
            customers through dependable materials and
            professional service.
          </p>

          <div className="owner-points">
            <span><CheckCircle size={16} /> Quality Materials</span>
            <span><CheckCircle size={16} /> Trusted Service</span>
            <span><CheckCircle size={16} /> Customer Commitment</span>
          </div>

          <div className="owner-signature">
            <span>Thank you for trusting us.</span>
            <strong>KUMARAN HARDWARES</strong>
          </div>
        </Reveal>

      </div>
    </section>
  );
}

/* =========================================================
   SUCCESS STORIES
========================================================= */

function SuccessStories() {
  return (
    <section className="section" id="success">
      <div className="container">
        <SectionHead
          tag="CUSTOMER SUCCESS STORIES"
          title="Built through"
          em="relationships."
          text="Three customer stories shared by the business."
        />

        <div className="story-grid">
          {CLIENTS.map((client, index) => (
            <Reveal key={client.name} delay={index * 90} className="story-card">
              <div className="story-image">
                <Img src={client.image} alt={`${client.name} project`} />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="story-content">
                <span className="tag">CUSTOMER STORY</span>
                <h3>{client.name}</h3>

                {client.location && (
                  <p className="story-location">
                    <MapPin size={14} /> {client.location}
                  </p>
                )}

                {client.website && (
                  <a className="text-link" href={client.website} target="_blank" rel="noreferrer">
                    Visit website <ExternalLink size={14} />
                  </a>
                )}

                <h4>Materials supplied</h4>
                <div className="chips">
                  {client.materials.map((material) => (
                    <span key={material}>{material}</span>
                  ))}
                </div>

                <h4>Business connections</h4>
                <ul className="connection-list">
                  {client.connections.map((connection) => (
                    <li key={connection}>{connection}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="disclaimer">
          Customer names and material details are presented as supplied by
          the business. These are not independent testimonials.
        </p>
      </div>
    </section>
  );
}

/* =========================================================
   EXISTING AND TARGET CONNECTIONS
========================================================= */

function Connections() {
  return (
    <section className="section section-soft" id="connections">
      <div className="container">
        <SectionHead
          tag="EXISTING BUSINESS CONNECTIONS"
          title="Our professional"
          em="network."
          text="Business connections shared by Kumaran Hardwares."
        />

        <div className="connection-grid">
          {existingConnections.map((name, index) => (
            <Reveal key={name} delay={(index % 5) * 50} className="connection-card">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <Handshake size={22} />
              <h3>{name}</h3>
              <small>Existing connection</small>
            </Reveal>
          ))}
        </div>

        <div className="target-section">
          <SectionHead
            tag="FUTURE NETWORK"
            title="Connections we'd like"
            em="to build."
            text="Potential business connections. These are not confirmed partnerships."
          />

          <div className="target-grid">
            {targetConnections.map((name, index) => (
              <Reveal key={name} delay={(index % 4) * 50} className="target-card">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <Building2 size={20} />
                <strong>{name}</strong>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="network-section">
          <SectionHead
            tag="CONSTRUCTION INDUSTRY"
            title="A connected"
            em="industry."
            text="Professional categories across different stages of construction."
          />

          <div className="network-grid">
            {NETWORK.map((item, index) => {
              const Icon = NETWORK_ICONS[item.icon] || Building2;

              return (
                <Reveal key={item.name} delay={(index % 5) * 50} className="network-card">
                  <Icon size={28} />
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ENQUIRY FORM
========================================================= */

function EnquiryForm({ initialMaterial = "" }) {
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = Object.fromEntries(new FormData(event.currentTarget));

    const message = [
      `New Enquiry - ${COMPANY.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "-"}`,
      `Material: ${form.material}`,
      `Quantity: ${form.quantity || "-"}`,
      `Location: ${form.location || "-"}`,
      `Requirements: ${form.details}`,
    ].join("\n");

    const whatsapp = waLink(message);

    if (whatsapp) {
      window.open(whatsapp, "_blank", "noopener,noreferrer");
      setStatus("Opening WhatsApp with your enquiry...");
    } else if (COMPANY.email) {
      window.location.href =
        `mailto:${COMPANY.email}?subject=${encodeURIComponent("Kumaran Hardwares Enquiry")}&body=${encodeURIComponent(message)}`;
      setStatus("Opening your email application...");
    } else {
      setStatus(
        "Online sending is not configured yet. Please add the verified WhatsApp number or email in src/data.js."
      );
    }
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <h3>Send an Enquiry</h3>
      <p>Share your construction material requirements with us.</p>

      <label>
        Your Name
        <input name="name" required placeholder="Enter your name" autoComplete="name" />
      </label>

      <div className="form-row">
        <label>
          Phone Number
          <input name="phone" type="tel" required placeholder="Phone number" autoComplete="tel" />
        </label>
        <label>
          Email
          <input name="email" type="email" placeholder="Optional" autoComplete="email" />
        </label>
      </div>

      <div className="form-row">
        <label>
          Material
          <select name="material" defaultValue={initialMaterial} required>
            <option value="" disabled>Select material</option>
            {PRODUCTS.map((product) => (
              <option key={product.slug} value={product.name}>{product.name}</option>
            ))}
            <option value="Multiple materials">Multiple materials</option>
          </select>
        </label>

        <label>
          Quantity
          <input name="quantity" placeholder="Example: 1 load" />
        </label>
      </div>

      <label>
        Delivery Location
        <input name="location" placeholder="Your project location" />
      </label>

      <label>
        Your Requirements
        <textarea name="details" required rows="4" placeholder="Tell us about your requirements..." />
      </label>

      <button className="btn btn-accent btn-block" type="submit">
        Submit Enquiry <Send size={16} />
      </button>

      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}

/* =========================================================
   CONTACT
========================================================= */


function ContactRow({ icon: Icon, label, value, href }) {
  return (
    <div className="contact-row">
      <Icon size={20} />
      <div>
        <span>{label}</span>
        {href && value ? (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="contact-value"
          >
            {value}
          </a>
        ) : (
          <strong className="contact-value">
            {value || "To be added"}
          </strong>
        )}
      </div>
    </div>
  );
}

function LinkedinIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.5V10H5.85V17.5H8.34ZM7.1 8.98A1.45 1.45 0 1 0 7.1 6.08A1.45 1.45 0 0 0 7.1 8.98ZM18.15 17.5V13.4C18.15 11.2 16.98 10 15.23 10C14.03 10 13.5 10.66 13.2 11.13V10H10.71C10.74 10.8 10.71 17.5 10.71 17.5H13.2V13.31C13.2 13.09 13.22 12.87 13.28 12.72C13.45 12.29 13.83 11.85 14.48 11.85C15.33 11.85 15.66 12.5 15.66 13.46V17.5H18.15Z" />
    </svg>
  );
}
function Contact({ enquiryMaterial }) {
  const whatsapp = waLink(
    `Hello ${COMPANY.name}, I would like to enquire about building materials.`
  );
const call = telLink();

const call2 = COMPANY.phone2
  ? `tel:${COMPANY.phone2.replace(/[^\d+]/g, "")}`
  : null;

  const mapSrc = COMPANY.mapsQuery
    ? `https://www.google.com/maps?q=${encodeURIComponent(COMPANY.mapsQuery)}&output=embed`
    : null;

  const addressLink = COMPANY.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.address)}`
    : null;

  return (
    <section className="section section-soft contact-section" id="contact">
      <div className="container">
        <SectionHead
          tag="CONTACT US"
          title="Let's discuss your"
          em="requirement."
         text="Contact us to enquire about Bricks, Steel, Cement, River Sand, M-Sand, Blue Metal and Filling Sand."
        />

        <div className="contact-grid">
          <Reveal className="contact-info">

            <div className="contact-owner">
              <Users size={20} />
              <span>Business Owner: {COMPANY.owner}</span>
            </div>

            <ContactRow
              icon={MapPin}
              label="Location"
              value={COMPANY.city}
            />

            <ContactRow
              icon={Building2}
              label="Shop / Office Address"
              value={COMPANY.address}
              href={addressLink}
            />

           <ContactRow
  icon={Phone}
  label="Phone 1"
  value={COMPANY.phone || "To be added"}
  href={call}
/>

<ContactRow
  icon={Phone}
  label="Phone 2"
  value={COMPANY.phone2 || "To be added"}
  href={call2}
/>

            <ContactRow
              icon={MessageCircle}
              label="WhatsApp"
              value={COMPANY.whatsapp ? `+${COMPANY.whatsapp}` : "To be added"}
              href={whatsapp}
            />

            <ContactRow
              icon={Mail}
              label="Email"
              value={COMPANY.email || "To be added"}
              href={COMPANY.email ? `mailto:${COMPANY.email}` : null}
            />
            <ContactRow
              icon={Clock}
              label="Working Hours"
              value={COMPANY.hours}
            />

            {(call || whatsapp) && (
              <div className="contact-actions">
               {call && (
  <a className="btn btn-primary" href={call}>
    <Phone size={16} /> Call 1
  </a>
)}

{call2 && (
  <a className="btn btn-primary" href={call2}>
    <Phone size={16} /> Call 2
  </a>
)}

                {whatsapp && (
                  <a
                    className="btn btn-whatsapp"
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                )}
              </div>
            )}

          </Reveal>

          <Reveal delay={120}>
            <EnquiryForm
              key={enquiryMaterial}
              initialMaterial={enquiryMaterial}
            />
          </Reveal>
        </div>

        {mapSrc && (
          <div className="map-frame">
            <iframe
              title={`${COMPANY.name} location`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   FOOTER
========================================================= */

function Footer() {
  const whatsapp = waLink(`Hello ${COMPANY.name}, I would like to enquire.`);

  const mapLink = COMPANY.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.address)}`
    : null;

  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div className="footer-brand">
          <a className="brand" href="#home">
            <img
              src="/images/kumaran_logo_K_-removebg-preview.png"
              alt="Kumaran Logo"
              className="brand-mark footer-logo"
            />
            <span className="brand-name">
              <strong>KUMARAN</strong>
              <small>HARDWARES</small>
            </span>
          </a>

          <p>
            {COMPANY.tagline}. Serving construction material requirements
            with {COMPANY.experienceYears} years of business experience.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          {NAV.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>

        <div>
          <h4>Our Products</h4>
          {PRODUCTS.map((product) => (
            <a key={product.slug} href="#products">
              {product.name}
            </a>
          ))}
        </div>

        <div>
          <h4>Contact Information</h4>
          <p>{COMPANY.owner}</p>
          <p>{COMPANY.phone || "Phone number to be added"}</p>
          <p>{COMPANY.email || "Email to be added"}</p>

          {COMPANY.address && (
            <p>
              <a href={mapLink} target="_blank" rel="noreferrer">
                {COMPANY.address}
              </a>
            </p>
          )}

          <p>
            <strong>Working Hours:</strong>
            <br />
            {COMPANY.hours}
          </p>

          {whatsapp && (
            <a
              className="btn btn-accent btn-small"
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          )}
        </div>

      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
        </span>
        <span>Built for stronger foundations.</span>
      </div>
    </footer>
  );
}


/* =========================================================
   MAIN APP — WEBSITE PAGE ORDER
========================================================= */

export default function App() {
  const [enquiryMaterial, setEnquiryMaterial] = useState("");

  const handleEnquire = useCallback((material = "") => {
    setEnquiryMaterial(material);

    setTimeout(() => {
      document.querySelector("#contact")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }, []);

  return (
    <>
      <Header />

      <main>
        {/* Homepage */}
        <Hero />

        {/* Business information */}
        <Stats />
        <About />

        {/* Products and services */}
        <Products onEnquire={handleEnquire} />

        {/* Why choose us */}
        <WhyUs />

        {/* Customer and business network */}
        <SuccessStories />
        <Connections />

        {/* Business photographs */}
        <Gallery onEnquire={handleEnquire} />

        {/* Contact and enquiry */}
        <Contact enquiryMaterial={enquiryMaterial} />
      </main>

      <Footer />
    </>
  );
}