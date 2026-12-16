import { useEffect, useRef, useState } from "react";
import { HOW_WE_WORK } from "./data";

/* Line drawings for the steps. Each one stands on the road, which is the
   bottom edge (y = 120) of its 180 x 120 frame. "tint" is the orange part. */
const DRAWINGS = {
  quote: (
    <>
      <rect x="52" y="30" width="50" height="90" rx="9" />
      <path d="M71 108h12" />
      <path className="tint" d="M86 12h56a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8h-36l-13 12V58h-7a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8Z" />
      <path d="M92 28h44M92 42h28" />
    </>
  ),
  load: (
    <>
      <path className="tint" d="M8 120c18-8 32-52 50-52s34 44 52 52Z" />
      <path d="M46 94h.1M62 84h.1M70 102h.1M54 108h.1M36 110h.1" />
      <path d="M122 102h50v18h-50zM122 84h50v18h-50zM134 66h26v18h-26zM147 84v18M138 102v18M156 102v18" />
    </>
  ),
  drive: (
    <>
      <path className="tint" d="M20 58c14-4 22-20 40-20s28 16 44 20Z" />
      <path d="M12 58h100v40H12zM37 58v40M62 58v40M87 58v40" />
      <path d="M112 98V50h28l22 24v24h-8M12 98v8h12M52 106h74M112 98v8" />
      <path d="M124 60h12l13 14h-25z" />
      <circle className="wheel" cx="38" cy="106" r="13" />
      <circle className="wheel" cx="140" cy="106" r="13" />
      <path d="M38 106h.1M140 106h.1" />
    </>
  ),
  arrive: (
    <>
      <path d="M62 120V70M150 120V70M52 76l54-40 54 40" />
      <path d="M94 120V88h24v32M74 84h10v12H74zM128 84h10v12h-10z" />
      <path className="tint" d="M10 120c9-4 15-24 24-24s15 20 24 24Z" />
      <path className="tint" d="M106 30C97 20 94 15 94 10a12 12 0 0 1 24 0c0 5-3 10-12 20Z" />
      <path d="M106 10h.1" />
    </>
  ),
};

/* The road fills in and the truck drives up once, when the section is first seen. */
export default function HowWeWork() {
  const flowRef = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(flowRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="how-we-work">
      <div className="wrap">
        <div className="head-row">
          <h2>How we work</h2>
          <p>From our yard to your place, in our own vehicle.</p>
        </div>
        <ol className={`flow ${seen ? "is-seen" : ""}`} ref={flowRef}>
          {HOW_WE_WORK.map(({ drawing, title, text }, step) => (
            <li key={title}>
              <div className="flow-art" style={{ "--step": step }}>
                <svg className={`is-${drawing}`} viewBox="0 0 180 120" aria-hidden="true">{DRAWINGS[drawing]}</svg>
              </div>
              <div className="flow-text">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
