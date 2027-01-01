import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { directions } from "../lib/location";
import { useState, useRef } from "react";
import { wa } from "../lib/menu";
import s from "./Visit.module.css";

const views = [
  ["deck", "Lakeside deck", "A table overlooking the lake on the open deck"],
  ["lounge-lake", "Indoor lounge", "The lake framed by the lounge windows"],
  [
    "lanterns",
    "Lantern courtyard",
    "Hanging lanterns above the courtyard at dusk",
  ],
];
function Icon({ path }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
export default function Visit() {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  function swipe(e) {
    const start = touch.current,
      end = e.changedTouches[0];
    touch.current = null;
    if (!start) return;
    const dx = end.clientX - start.clientX;
    if (
      Math.abs(dx) > 45 &&
      Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.4
    )
      setIndex((i) => (i + views.length - Math.sign(dx)) % views.length);
  }
  function tilt(e) {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--turn",
      ((e.clientX - box.left) / box.width - 0.5) * 14 + "deg",
    );
  }
  return (
    <section id="visit" className={s.visit} aria-labelledby="visitTitle">
      <svg
        viewBox="0 0 1500 300"
        preserveAspectRatio="none"
        className={s.water}
        aria-hidden="true"
      >
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={`M-20 ${90 + i * 18} Q310 ${-80 + i * 20} 740 ${135 + i * 12} T1520 ${30 + i * 19}`}
          />
        ))}
      </svg>
      <div className={s.layout}>
        <div className={s.copy}>
          <small className="flex items-center gap-3">
            Visit Teera　✦　Bengaluru
          </small>
          <h2 id="visitTitle">
            By the
            <br />
            <em>lake.</em>
          </h2>
          <address>
            4th Floor, MTS Lake View Building
            <br />
            15th A Cross Rd, Sector A, Ambedkar Colony
            <br />
            Yelahanka New Town, Bengaluru 560064
          </address>
          <div className="flex flex-wrap gap-3">
            <a
              className="gold"
              href={directions}
              target="_blank"
              rel="noopener"
            >
              <Icon path="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z" />
              Get directions
            </a>
            <a
              className={s.outline}
              href={wa("visiting the café")}
              target="_blank"
              rel="noopener"
            >
              WhatsApp
            </a>
          </div>
          <div className={s.social}>
            <a href="tel:+917353535757">
              <Phone size={19} aria-hidden="true" />
              <span>
                <b>Call Teera</b>+91 73535 35757
              </span>
            </a>
            <a
              href="https://www.instagram.com/teera_resto_cafe/"
              target="_blank"
              rel="noopener"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.4"
                  cy="6.7"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
              <span>
                <b>Instagram</b>@teera_resto_cafe
              </span>
            </a>
          </div>
        </div>
        <div
          className={s.views}
          onPointerMove={tilt}
          onPointerLeave={(e) => e.currentTarget.style.removeProperty("--turn")}
        >
          <div className={s.frame}>
            <div
              className={s.arch}
              onTouchStart={(e) => (touch.current = e.touches[0])}
              onTouchEnd={swipe}
            >
              {views.map(([photo, label, alt], i) => (
                <img
                  key={photo}
                  src={"/media/" + photo + ".jpg"}
                  alt={alt}
                  aria-hidden={i !== index}
                  loading="lazy"
                />
              ))}
              <div className={s.caption}>
                <small aria-live="polite">0{index + 1}　/　03</small>
                <strong>{views[index][1]}</strong>
              </div>
            </div>
            <div className={s.stamp} aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path
                    id="lakeSeal"
                    d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0"
                  />
                </defs>
                <text>
                  <textPath href="#lakeSeal" textLength="269">
                    TEERA RESTO CAFÉ ✦ LAKE SIDE HEAVEN ✦{" "}
                  </textPath>
                </text>
              </svg>
              <svg viewBox="178 158 660 386">
                {["sun", "gold", "lake", "ink"].map((id) => (
                  <use key={id} href={"/brand.svg#" + id} fill="currentColor" />
                ))}
              </svg>
            </div>
          </div>
          <div className={s.controls}>
            <button
              aria-label="Previous café view"
              onClick={() => setIndex((index + 2) % 3)}
            >
              <ArrowLeft size={22} aria-hidden="true" />
            </button>
            {views.map(([, label], i) => (
              <button
                key={label}
                aria-label={label}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
            <button
              aria-label="Next café view"
              onClick={() => setIndex((index + 1) % 3)}
            >
              <ArrowRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
