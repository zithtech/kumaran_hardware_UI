import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_FILTERS, PHOTOS } from "./GalleryData";

/* A native <dialog>: the browser handles focus, Escape and layering. */
export function Dialog({
  label,
  className = "",
  onClose,
  children,
}: {
  label: string;
  className?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <button type="button" className="dialog-close" onClick={onClose} aria-label="Close">
        <X size={20} />
      </button>
      {children}
    </dialog>
  );
}

const FIRST_SHOWN = 10;

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState<number | null>(null);

  const matching = PHOTOS.filter((photo) => filter === "All" || photo.group === filter);
  const shown = expanded ? matching : matching.slice(0, FIRST_SHOWN);
  const photo = index === null ? null : matching[index];

  const total = matching.length;
  const step = useCallback(
    (by: number) =>
      setIndex((current) => (current === null ? null : (current + by + total) % total)),
    [total]
  );

  const viewing = index !== null;
  useEffect(() => {
    if (!viewing) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewing, step]);

  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <div className="head-row">
          <h2>Photographs from our yard and sites</h2>
          <div className="chips" role="group" aria-label="Filter photographs">
            {GALLERY_FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => {
                  setFilter(name);
                  setExpanded(false);
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="photos">
          {shown.map((item, i) => (
            <button
              key={item.src}
              type="button"
              className="photo"
              onClick={() => setIndex(i)}
              aria-label={`Enlarge: ${item.caption}`}
            >
              <img src={item.src} alt="" width={item.w} height={item.h} loading="lazy" />
              <span>{item.caption}</span>
            </button>
          ))}
        </div>

        {matching.length > shown.length && (
          <p className="more">
            <button type="button" className="btn" onClick={() => setExpanded(true)}>
              Show all {matching.length} photographs
            </button>
          </p>
        )}
      </div>

      {photo && (
        <Dialog label={photo.caption} className="lightbox" onClose={() => setIndex(null)}>
          <figure>
            <img src={photo.src} alt={photo.caption} />
            <figcaption>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photograph">
                <ChevronLeft size={22} />
              </button>
              <span>
                {photo.caption}
                <small>
                  {(index ?? 0) + 1} of {matching.length}
                </small>
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next photograph">
                <ChevronRight size={22} />
              </button>
            </figcaption>
          </figure>
        </Dialog>
      )}
    </section>
  );
}
