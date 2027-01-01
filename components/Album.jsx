import { useState, useRef, useEffect } from "react";
import { Expand, X } from "lucide-react";
import s from "./Album.module.css";

const album = [
  ["deck", "At the water’s edge", "Spaces"],
  ["pizza", "Pizza night", "Kitchen"],
  ["lanterns", "After sunset", "Spaces"],
  ["table-spread", "Lunch for the table", "Kitchen"],
  ["games", "One more round", "Spaces"],
  ["drinks", "A splash of colour", "Drinks"],
  ["flame", "Behind the pass", "Kitchen"],
  ["booth", "A quiet corner", "Spaces"],
  ["pasta", "Fresh from the pan", "Kitchen"],
  ["lounge-lake", "A window on the lake", "Spaces"],
  ["cooler", "Ice and citrus", "Drinks"],
  ["starters", "To share", "Kitchen"],
  ["counter", "At the counter", "Spaces"],
  ["feast", "A full table", "Kitchen"],
  ["lounge", "Inside Teera", "Spaces"],
  ["penne", "A swirl of pesto", "Kitchen"],
];
const tabs = ["All", "Spaces", "Kitchen", "Drinks"];
export default function Album() {
  const [filter, setFilter] = useState("All"),
    [selected, setSelected] = useState(0);
  const dialog = useRef(null),
    wall = useRef(null),
    touch = useRef(null);
  const photos = album.filter((a) => filter === "All" || filter === a[2]);
  const current = photos[selected] || photos[0];
  function step(n) {
    setSelected((i) => (i + n + photos.length) % photos.length);
  }
  function open(photo) {
    setSelected(photos.indexOf(photo));
    dialog.current.showModal();
  }
  useEffect(() => {
    const obs = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          obs.unobserve(target);
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
            target.animate(
              [
                {
                  opacity: 0,
                  transform:
                    "perspective(800px) translateY(55px) rotateX(12deg)",
                },
                { opacity: 1, transform: "none" },
              ],
              { duration: 790, easing: "cubic-bezier(.22,1,.36,1)" },
            );
        }
      }),
    );
    Array.from(wall.current.children).forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [filter]);
  function move(e) {
    if (
      e.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--angle",
      ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg",
    );
  }
  return (
    <section className={s.album}>
      <header className={s.intro}>
        <small>Teera Resto Café　✦　Yelahanka</small>
        <h1>
          Life by <em>the lake.</em>
        </h1>
        <div
          className={s.triptych}
          onPointerMove={move}
          onPointerLeave={(e) =>
            e.currentTarget.style.removeProperty("--angle")
          }
        >
          {[album[1], album[0], album[2]].map(([photo, name]) => (
            <button
              key={photo}
              aria-label={"Open " + name}
              onClick={() => {
                setFilter("All");
                setSelected(album.findIndex((a) => a[0] === photo));
                dialog.current.showModal();
              }}
            >
              <img src={"/media/" + photo + ".jpg"} alt={name} />
            </button>
          ))}
          <div className={s.seal} aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path
                  id="albumSeal"
                  d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0"
                />
              </defs>
              <text>
                <textPath textLength="275" href="#albumSeal">
                  LAKE SIDE HEAVEN　✦　TEERA RESTO CAFÉ　✦　
                </textPath>
              </text>
            </svg>
            ✳
          </div>
        </div>
      </header>
      <div className={s.toolbar}>
        <h2>Moments at Teera</h2>
        <div>
          {tabs.map((t) => (
            <button
              key={t}
              aria-pressed={filter === t}
              onClick={() => {
                setSelected(0);
                setFilter(t);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div ref={wall} className={s.wall}>
        {photos.map((photo, i) => (
          <button key={photo[0]} onClick={() => open(photo)}>
            <div>
              <img
                loading="lazy"
                src={"/media/" + photo[0] + ".jpg"}
                alt={photo[1]}
              />
              <Expand size={22} />
            </div>
            <span>
              <small>{String(i + 1).padStart(2, "0")}</small>
              {photo[1]}
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className={s.viewer}
        aria-label="Teera photographs"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onTouchStart={(e) => (touch.current = e.touches[0])}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.clientX;
          if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
        }}
      >
        <button
          aria-label="Close photo"
          className={s.exit}
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <img
          key={current[0]}
          src={"/media/" + current[0] + ".jpg"}
          alt={current[1]}
        />
        <div>
          <button onClick={() => step(-1)}>Prev</button>
          <strong aria-live="polite">{current[1]}</strong>
          <button onClick={() => step(1)}>Next</button>
        </div>
      </dialog>
    </section>
  );
}
