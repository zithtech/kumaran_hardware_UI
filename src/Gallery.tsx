import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import type { TouchEvent } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  ZoomIn,
  Images,
  Building2,
  CheckCircle,
  HardHat,
} from "lucide-react";
import { GALLERY_CATEGORIES } from "./GalleryData";

type Category = (typeof GALLERY_CATEGORIES)[number];
type Detail = Category["groups"][number];
type MediaItem = Detail["items"][number];

/* =========================================================
   HELPERS
========================================================= */

function countLabel(groups: Detail[]) {
  const all = groups.flatMap((group) => group.items);
  const videos = all.filter((item) => item.type === "video").length;
  const photos = all.length - videos;

  const parts: string[] = [];
  if (photos > 0) parts.push(`${photos} ${photos === 1 ? "photo" : "photos"}`);
  if (videos > 0) parts.push(`${videos} ${videos === 1 ? "video" : "videos"}`);
  return parts.join(" \u00B7 ");
}

function useBodyLock() {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
}

function GImg({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = !src || failedSrc === src;

  if (failed) {
    return (
      <div className={`kg-fallback ${className}`} role="img" aria-label={alt}>
        <Building2 size={32} />
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  );
}

function VideoSources({ src, hash = "" }: { src: string; hash?: string }) {
  const uriEncoded = encodeURI(decodeURIComponent(src));
  return (
    <>
      <source src={`${src}${hash}`} type="video/mp4" />
      {uriEncoded !== src && <source src={`${uriEncoded}${hash}`} type="video/mp4" />}
    </>
  );
}

function MediaThumb({ item, alt }: { item: MediaItem; alt: string }) {
  if (item.type === "video") {
    return (
      <>
        <video
          className="kg-thumb-video"
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <VideoSources src={item.src} hash="#t=0.1" />
        </video>
        <span className="kg-play" aria-hidden="true">
          <Play size={20} />
        </span>
      </>
    );
  }
  return <GImg src={item.src} alt={alt} />;
}

function Benefits({ detail }: { detail: Detail }) {
  const benefits = "benefits" in detail ? detail.benefits : undefined;
  const recommended = "recommended" in detail ? detail.recommended : undefined;
  const hasBenefits = !!benefits && benefits.length > 0;
  if (!hasBenefits && !recommended) return null;

  const title =
    ("benefitsTitle" in detail ? detail.benefitsTitle : undefined) ??
    "Key Benefits";

  return (
    <div className="kg-benefits">
      {hasBenefits && (
        <>
          {title && <h3>{title}</h3>}
          <ul className="kg-list">
            {benefits!.map((benefit) => (
              <li key={benefit}>
                <CheckCircle size={16} />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {recommended && (
        <p className="kg-recommended">
          <HardHat size={16} />
          <span>
            <strong>Recommended For:</strong> {recommended}
          </span>
        </p>
      )}
    </div>
  );
}

/* =========================================================
   LIGHTBOX
========================================================= */

function Lightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: MediaItem[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const total = items.length;
  const item = items[index];

  useBodyLock();

  const prev = useCallback(
    () => onChange((index - 1 + total) % total),
    [index, total, onChange]
  );
  const next = useCallback(
    () => onChange((index + 1) % total),
    [index, total, onChange]
  );

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        prev();
      } else if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next, total]);

  useEffect(() => {
    if (total < 2) return;
    [index + 1, index - 1].forEach((i) => {
      const neighbour = items[(i + total) % total];
      if (neighbour && neighbour.type !== "video") {
        const preload = new Image();
        preload.src = neighbour.src;
      }
    });
  }, [index, items, total]);

  if (!item) return null;

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchX.current === null || total < 2) return;
    const dx = event.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) {
      if (dx < 0) next();
      else prev();
    }
  };

  return createPortal(
    <div
      className="kg-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.caption} viewer`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {total > 1 && (
        <span className="kg-lb-counter">
          {index + 1} / {total}
        </span>
      )}

      <button
        ref={closeRef}
        type="button"
        className="kg-lb-close"
        onClick={onClose}
        aria-label="Close viewer"
      >
        <X size={22} />
      </button>

      {total > 1 && (
        <button
          type="button"
          className="kg-lb-nav kg-lb-prev"
          onClick={prev}
          aria-label="Previous"
        >
          <ChevronLeft size={28} />
        </button>
      )}

      <figure className="kg-lb-figure" key={item.src}>
        {item.type === "video" ? (
          <video
            className="kg-lb-media"
            controls
            autoPlay
            playsInline
          >
            <VideoSources src={item.src} />
          </video>
        ) : (
          <GImg src={item.src} alt={item.caption} className="kg-lb-media" eager />
        )}
        <figcaption>{item.caption}</figcaption>
      </figure>

      {total > 1 && (
        <button
          type="button"
          className="kg-lb-nav kg-lb-next"
          onClick={next}
          aria-label="Next"
        >
          <ChevronRight size={28} />
        </button>
      )}
    </div>,
    document.body
  );
}

/* =========================================================
   VARIETIES LAYOUT (Sand, Bricks) + DETAIL MODAL
========================================================= */

function DetailModal({
  detail,
  onClose,
  onEnquire,
}: {
  detail: Detail;
  onClose: () => void;
  onEnquire?: (material: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = detail.items.length;
  const item = detail.items[index];

  useBodyLock();

  const go = useCallback(
    (direction: number) => {
      if (total < 2) return;
      setIndex((current) => (current + direction + total) % total);
    },
    [total]
  );

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, go]);

  return createPortal(
    <div
      className="kg-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${detail.name} details`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="kg-modal-wrap">
        <button
          ref={closeRef}
          type="button"
          className="kg-modal-close"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={22} />
        </button>

        <div className="kg-modal-panel">
          <div className="kg-modal-media">
            {item ? (
              <GImg
                key={item.src}
                src={item.src}
                alt={item.caption}
                className="kg-modal-img"
                eager
              />
            ) : (
              <div className="kg-soon kg-soon-dark">
                <Images size={34} />
                <span>Photographs coming soon</span>
              </div>
            )}

            {total > 1 && (
              <>
                <button
                  type="button"
                  className="kg-modal-nav kg-modal-prev"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={26} />
                </button>
                <button
                  type="button"
                  className="kg-modal-nav kg-modal-next"
                  onClick={() => go(1)}
                  aria-label="Next image"
                >
                  <ChevronRight size={26} />
                </button>
                <span className="kg-modal-counter">
                  {index + 1} / {total}
                </span>
              </>
            )}
          </div>

          <div className="kg-modal-content">
            <span className="tag">KUMARAN HARDWARES</span>
            <h2>{detail.name}</h2>
            {"subtitle" in detail && detail.subtitle && (
              <h3 className="kg-subtitle">{detail.subtitle}</h3>
            )}
            <div className="kg-divider" />
            <p className="kg-desc">{detail.description}</p>

            <Benefits detail={detail} />

            {total > 1 && (
              <div className="kg-modal-thumbs">
                {detail.items.map((thumb, i) => (
                  <button
                    type="button"
                    key={`${detail.slug}-thumb-${i}`}
                    className={i === index ? "kg-thumb is-active" : "kg-thumb"}
                    onClick={() => setIndex(i)}
                    aria-label={`Show ${thumb.caption}`}
                  >
                    <GImg src={thumb.src} alt={thumb.caption} />
                  </button>
                ))}
              </div>
            )}

            {"enquiry" in detail && detail.enquiry !== undefined && onEnquire && (
              <button
                type="button"
                className="btn btn-accent btn-block kg-enquire"
                onClick={() => {
                  onClose();
                  onEnquire(detail.enquiry ?? "");
                }}
              >
                Send an Enquiry <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

function VarietiesLayout({
  category,
  onEnquire,
}: {
  category: Category;
  onEnquire?: (material: string) => void;
}) {
  const [open, setOpen] = useState<Detail | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <div className="kg-variety-grid">
        {category.groups.map((detail) => {
          const first = ("cover" in detail ? detail.cover : undefined) ?? detail.items[0];
          return (
            <article className="kg-variety" key={detail.slug}>
              <button
                type="button"
                className="kg-variety-main"
                onClick={() => setOpen(detail)}
                aria-label={`Explore ${detail.name}`}
              >
                {first ? (
                  <MediaThumb item={first} alt={first.caption} />
                ) : (
                  <span className="kg-soon">
                    <Images size={30} />
                    <span>Photographs coming soon</span>
                  </span>
                )}
                {detail.items.length > 1 && (
                  <span className="kg-count-badge">
                    <Images size={14} /> {detail.items.length} photos
                  </span>
                )}
                {first && (
                  <span className="kg-zoom" aria-hidden="true">
                    <ZoomIn size={18} />
                  </span>
                )}
              </button>

              <div className="kg-variety-body">
                <h2>{detail.name}</h2>
                {"subtitle" in detail && detail.subtitle && (
                  <span className="kg-variety-sub">{detail.subtitle}</span>
                )}
                <p>{detail.description}</p>
                <button type="button" className="kg-link" onClick={() => setOpen(detail)}>
                  Explore More <ArrowRight size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {open && (
        <DetailModal
          key={open.slug}
          detail={open}
          onClose={close}
          onEnquire={onEnquire}
        />
      )}
    </>
  );
}

/* =========================================================
   SHOWCASE LAYOUT (Steel, Blue Metal, Awards & Office)
========================================================= */

function ShowcaseLayout({
  category,
  openAt,
  onEnquire,
}: {
  category: Category;
  openAt: (detailIndex: number, itemIndex: number) => void;
  onEnquire?: (material: string) => void;
}) {
  return (
    <div className="kg-showcase-list">
      {category.groups.map((detail, di) => {
        const first = detail.items[0];

        return (
          <section
            key={detail.slug}
            className={`kg-showcase${di % 2 === 1 ? " is-reverse" : ""}`}
          >
            {first && (
              <button
                type="button"
                className="kg-showcase-media"
                onClick={() => openAt(di, 0)}
                aria-label={`View ${first.caption}`}
              >
                <GImg src={first.src} alt={first.caption} />
                <span className="kg-zoom" aria-hidden="true">
                  <ZoomIn size={18} />
                </span>
              </button>
            )}

            <div className="kg-showcase-body">
              <h2>{detail.name}</h2>
              {"subtitle" in detail && detail.subtitle && (
                <span className="kg-variety-sub">{detail.subtitle}</span>
              )}
              {detail.description && <p className="kg-desc">{detail.description}</p>}
              <Benefits detail={detail} />
              {"tagline" in detail && detail.tagline && (
                <p className="kg-tagline">{detail.tagline}</p>
              )}

              {"enquiry" in detail && detail.enquiry !== undefined && onEnquire && (
                <button
                  type="button"
                  className="btn btn-accent kg-enquire-inline"
                  onClick={() => onEnquire(detail.enquiry ?? "")}
                >
                  Enquire About {detail.name} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* =========================================================
   CEMENT LAYOUT
========================================================= */

function CementLayout({
  category,
  openAt,
  onEnquire,
}: {
  category: Category;
  openAt: (detailIndex: number, itemIndex: number) => void;
  onEnquire?: (material: string) => void;
}) {
  return (
    <div className="kg-cement-grid">
      {category.groups.map((detail, di) => {
        const first = detail.items[0];
        return (
          <article className="kg-cement-card" key={detail.slug}>
            <button
              type="button"
              className="kg-cement-media"
              onClick={() => openAt(di, 0)}
              aria-label={`View ${detail.name} photograph`}
            >
              {first && <GImg src={first.src} alt={first.caption} />}
              <span className="kg-cement-index">{String(di + 1).padStart(2, "0")}</span>
              <span className="kg-zoom" aria-hidden="true">
                <ZoomIn size={18} />
              </span>
            </button>

            <div className="kg-cement-body">
              <h2>{detail.name}</h2>
              <p className="kg-desc">{detail.description}</p>
              <Benefits detail={detail} />

              {"enquiry" in detail && detail.enquiry !== undefined && onEnquire && (
                <button
                  type="button"
                  className="btn btn-outline btn-block kg-enquire-inline"
                  onClick={() => onEnquire(detail.enquiry ?? "")}
                >
                  Enquire About Cement <ArrowRight size={16} />
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* =========================================================
   VIDEOS LAYOUT (Loading & Delivery)
========================================================= */

function VideosLayout({ category }: { category: Category }) {
  return (
    <div className="kg-video-grid">
      {category.groups.map((detail, index) => {
        const video = detail.items[0];
        return (
          <article className="kg-video-card" key={detail.slug}>
            {video && (
              <div className={`kg-video-frame${"portrait" in detail && detail.portrait ? " is-portrait" : ""}`}>
                <video
                  className="kg-video-player"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={video.caption}
                >
                  <VideoSources src={video.src} />
                  Your browser does not support HTML video.
                </video>
              </div>
            )}

            <div className="kg-video-body">
              <span className="kg-video-num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{detail.name}</h3>
              <p className="kg-desc">{detail.description}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* =========================================================
   CATEGORY PAGE
========================================================= */

function CategoryPage({
  category,
  onBack,
  onEnquire,
}: {
  category: Category;
  onBack: () => void;
  onEnquire?: (material: string) => void;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // One flat list so the lightbox can move across the whole category
  const { flat, offsets } = useMemo(() => {
    const items = category.groups.flatMap((group) => group.items);
    const starts: number[] = [];
    let running = 0;
    category.groups.forEach((group) => {
      starts.push(running);
      running += group.items.length;
    });
    return { flat: items, offsets: starts };
  }, [category]);

  const openAt = (detailIndex: number, itemIndex: number) =>
    setLightboxIndex(offsets[detailIndex] + itemIndex);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const changeIndex = useCallback((index: number) => setLightboxIndex(index), []);

  return (
    <div className="container kg-page kg-fade">
      <header className="kg-page-head">
        <span className="tag">OUR GALLERY</span>
        <h1>{category.title}</h1>
        <div className="kg-divider" />
        {category.description && <p>{category.description}</p>}
      </header>

      {category.sectionTitle && (
        <h2 className="kg-section-title">{category.sectionTitle}</h2>
      )}

      {category.layout === "varieties" && (
        <VarietiesLayout category={category} onEnquire={onEnquire} />
      )}
      {category.layout === "showcase" && (
        <ShowcaseLayout category={category} openAt={openAt} onEnquire={onEnquire} />
      )}
      {category.layout === "cement" && (
        <CementLayout category={category} openAt={openAt} onEnquire={onEnquire} />
      )}
      {category.layout === "videos" && <VideosLayout category={category} />}

      {category.closing && (
        <div className="kg-closing">
          <h3>{category.closing.title}</h3>
          {category.closing.text && <p>{category.closing.text}</p>}
        </div>
      )}

      <div className="kg-page-bottom">
        <button type="button" className="btn btn-outline" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to Gallery
        </button>
      </div>

      {lightboxIndex !== null && flat[lightboxIndex] && (
        <Lightbox
          items={flat}
          index={lightboxIndex}
          onClose={closeLightbox}
          onChange={changeIndex}
        />
      )}
    </div>
  );
}

/* =========================================================
   GALLERY SECTION
========================================================= */

export default function Gallery({
  onEnquire,
}: {
  onEnquire?: (material: string) => void;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const category = GALLERY_CATEGORIES.find((item) => item.id === activeId) ?? null;

  const scrollToTop = () => {
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({ block: "start" });
    }, 0);
  };

  const openCategory = (id: string) => {
    setActiveId(id);
    scrollToTop();
  };

  const backToGallery = () => {
    setActiveId(null);
    scrollToTop();
  };

  return (
    <section className="section kg-section" id="gallery" ref={sectionRef}>
      {category ? (
        <CategoryPage
          key={category.id}
          category={category}
          onBack={backToGallery}
          onEnquire={onEnquire}
        />
      ) : (
        <div className="container kg-fade">
          <div className="section-head">
            <span className="tag">OUR GALLERY</span>
            <h2>
              Materials in <em>action.</em>
            </h2>
            <p>Explore construction materials and business photographs.</p>
          </div>

          <div className="kg-cards">
            {GALLERY_CATEGORIES.map((item, index) => (
              <button
                type="button"
                className="kg-card"
                key={item.id}
                onClick={() => openCategory(item.id)}
                aria-label={`Open ${item.title}`}
              >
                <span className="kg-card-media">
                  <MediaThumb item={item.cover} alt={item.title} />
                  <span className="kg-card-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="kg-count-badge">
                    <Images size={14} /> {countLabel(item.groups)}
                  </span>
                </span>

                <span className="kg-card-body">
                  <span className="kg-card-title">{item.title}</span>
                  <span className="kg-card-desc">{item.short}</span>
                  <span className="kg-chips">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                  <span className="kg-card-cta">
                    View Collection <ArrowRight size={16} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}