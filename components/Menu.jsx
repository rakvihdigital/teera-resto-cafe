import { useState, useRef, useEffect } from "react";
import {
  Soup,
  Salad,
  Leaf,
  Drumstick,
  Fish,
  Shrimp,
  Croissant,
  Pizza,
  CookingPot,
  Utensils,
  Wheat,
  Sandwich,
  CakeSlice,
  Martini,
  IceCreamBowl,
  Coffee,
  CupSoda,
  Hamburger,
  ChefHat,
  HandPlatter,
  Flame,
  SlidersHorizontal,
  Check,
  Search,
  X,
  Plus,
  Minus,
  LayoutGrid,
  UtensilsCrossed,
} from "lucide-react";
import { catalogue, menuItems, highlights, money, wa } from "../lib/menu";
import s from "./Menu.module.css";
const photos = [
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  "pizza",
  "penne",
  11,
  12,
  "feast",
  13,
  "pasta-clip",
  "flame",
  14,
  "table-spread",
  15,
  "sundae-clip",
  "cooler",
  "drinks",
  "counter",
];
const categories = Object.keys(catalogue);
const icons = [
  Soup,
  Soup,
  Salad,
  Leaf,
  Flame,
  Drumstick,
  Flame,
  Fish,
  HandPlatter,
  Croissant,
  Utensils,
  Pizza,
  Wheat,
  Flame,
  Shrimp,
  CookingPot,
  CookingPot,
  Soup,
  CookingPot,
  Sandwich,
  UtensilsCrossed,
  Hamburger,
  CakeSlice,
  Martini,
  IceCreamBowl,
  Coffee,
];
const diets = { "": "Veg & non-veg", veg: "Vegetarian", non: "Non-vegetarian" };
function dishIcon(d) {
  if (/coffee|tea\b/i.test(d.name)) return Coffee;
  if (/prawn/i.test(d.name)) return Shrimp;
  if (/fish/i.test(d.name)) return Fish;
  if (/shake/i.test(d.name)) return CupSoda;
  if (/ice cream|sundae/i.test(d.name)) return IceCreamBowl;
  return icons[categories.indexOf(d.category)] || ChefHat;
}
function Picker({ title, options, value, change, id }) {
  const [open, toggle] = useState(false),
    box = useRef(),
    trigger = useRef();
  const Icon = id === "category" ? LayoutGrid : SlidersHorizontal;
  useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (!box.current.contains(e.target)) toggle(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <div
      ref={box}
      className={s.picker}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          trigger.current.focus();
        }
      }}
    >
      <button
        className={s.trigger}
        id={id}
        ref={trigger}
        aria-label={title + ": " + options[value]}
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <Icon size={17} />
        <span>{options[value]}</span>
        {open ? <Minus size={16} /> : <Plus size={16} />}
      </button>
      {open && (
        <div className={s.options} role="group" aria-label={title}>
          <small>{title}</small>
          {Object.entries(options).map(([key, label]) => (
            <button
              key={key}
              aria-pressed={key === value}
              onClick={() => {
                change(key);
                toggle(false);
                trigger.current.focus();
              }}
            >
              {label}
              {key === value && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
function Dietary({ dish }) {
  return (
    <span className={s.diet}>
      <i className={"foodMark " + (dish.veg ? "vegetarian" : "")} />
      {dish.veg ? "Vegetarian" : "Non-vegetarian"}
    </span>
  );
}
function DishArt({ dish }) {
  const Icon = dishIcon(dish),
    i = highlights.findIndex((d) => d.name === dish.name);
  return (
    <div className={s.art}>
      {i >= 0 ? (
        <i
          className={s.plate}
          style={{
            backgroundPosition:
              (i % 3) * 50 + "% " + Math.floor(i / 3) * 100 + "%",
          }}
        />
      ) : (
        <div className={s.seal}>
          <Icon size={66} strokeWidth={1.25} />
        </div>
      )}
    </div>
  );
}

function MenuSpread({ results, inspect }) {
  const list = useRef(null);
  const [active, setActive] = useState(results[0].category);
  const groups = Array.from(new Set(results.map((item) => item.category)));
  const current = groups.includes(active) ? active : groups[0];
  const number = categories.indexOf(current);
  const image = photos[number];
  const count = results.filter((item) => item.category === current).length;
  useEffect(() => {
    const starts = Array.from(list.current.querySelectorAll("[data-start]"));

    function sync() {
      const line =
        window.innerWidth < 760
          ? Math.min(innerHeight * 0.22, 165) + 115
          : Math.min(innerHeight * 0.43, 365);
      let low = 0,
        high = starts.length;
      while (low + 1 < high) {
        const mid = Math.floor((low + high) / 2);
        if (starts[mid].getBoundingClientRect().top <= line) low = mid;
        else high = mid;
      }
      setActive(starts[low].dataset.start);
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [results]);
  const style =
    typeof image === "number"
      ? {
          backgroundImage: "url(/assets/menu-scenes.png)",
          backgroundSize: "400% 400%",
          backgroundPosition:
            ((image % 4) * 100) / 3 +
            "% " +
            (Math.floor(image / 4) * 100) / 3 +
            "%",
        }
      : { backgroundImage: "url(/media/" + image + ".jpg)" };
  return (
    <div className={s.spread}>
      <aside className={s.feature} aria-label="Current category">
        <div key={current} className={s.visual} style={style} />
        <div className={s.shade} />
        <small className={s.brand}>TEERA　✦　RESTO CAFÉ</small>
        <div className={s.caption} key={"caption" + current}>
          <small>
            Chapter {String(number + 1).padStart(2, "0")}　 /　{count}{" "}
            {count === 1 ? "item" : "items"}
          </small>
          <h3>{current}</h3>
          <div className={s.progress}>
            <i
              style={{
                width:
                  ((groups.indexOf(current) + 1) * 100) / groups.length + "%",
              }}
            />
          </div>
        </div>
      </aside>
      <div id="folio" ref={list} className={s.grid}>
        {results.map((d, i) => {
          const Icon = dishIcon(d);
          return (
            <button
              key={d.category + d.name}
              data-start={
                d.category !== results[i - 1]?.category ? d.category : undefined
              }
              className={s.card}
              onClick={() => inspect(d)}
            >
              <span className={s.icon}>
                <Icon size={24} strokeWidth={1.5} />
              </span>
              <span className={s.info}>
                <small>{d.category}</small>
                <strong>{d.name}</strong>
                <Dietary dish={d} />
              </span>
              <b>{money(d.price)}</b>
              <Plus size={16} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
export default function Menu() {
  const [query, search] = useState(""),
    [category, select] = useState(""),
    [diet, choose] = useState(""),
    [dish, inspect] = useState(null);
  const dialog = useRef(null);
  const terms = query.toLowerCase().trim().split(/\s+/);
  const results = menuItems.filter(
    (d) =>
      (!category || category === d.category) &&
      (!diet || d.veg === (diet === "veg")) &&
      terms.every((t) =>
        (d.name + " " + d.category + " " + d.note).toLowerCase().includes(t),
      ),
  );
  const clear = () => {
    search("");
    select("");
    choose("");
  };
  return (
    <section id="menu" aria-label="Full menu">
      <div className="menu-title">
        <div>
          <small>Teera Resto Café　✦　Lake Side Heaven</small>
          <h2>Explore <em>the menu</em></h2>
        </div>
      </div>
      <div className={s.filters}>
        <label className={s.search}>
          <Search size={19} />
          <input
            type="search"
            id="query"
            aria-label="Search menu"
            placeholder="Search dishes and drinks"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <Picker
          title="Menu category"
          id="category"
          options={{
            "": "All categories",
            ...Object.fromEntries(categories.map((g) => [g, g])),
          }}
          value={category}
          change={select}
        />
        <Picker
          title="Dietary preference"
          id="diet"
          options={diets}
          value={diet}
          change={choose}
        />
      </div>
      <div className={s.chapters} aria-label="Quick categories">
        {["", ...categories].map((g) => (
          <button
            key={g}
            aria-pressed={category === g}
            onClick={() => select(category === g ? "" : g)}
          >
            {g || "All dishes"}
          </button>
        ))}
      </div>{" "}
      <div className={s.summary}>
        <small id="pages" aria-live="polite">
          {results.length} items　·　{category || "All categories"}
        </small>
        {(query || category || diet) && (
          <button onClick={clear}>Clear filters</button>
        )}
      </div>
      {results.length > 0 && (
        <MenuSpread
          results={results}
          inspect={(item) => {
            inspect(item);
            dialog.current.showModal();
          }}
        />
      )}
      {!results.length && (
        <p className="text-center">
          No dishes match these filters. Try another category or search term.
        </p>
      )}
      <p className="text-center text-sm">
        Prices in ₹, excluding applicable taxes. Please allow 15–20 minutes for
        preparation.
      </p>
      <dialog
        className={s.detail}
        ref={dialog}
        aria-labelledby="dishName"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          className={s.close}
          aria-label="Close dish"
          onClick={() => dialog.current.close()}
        >
          <X size={20} />
        </button>
        {dish && (
          <div>
            <DishArt dish={dish} />
            <div className={s.description}>
              <small>Teera　✦　{dish.category}</small>
              <h2 id="dishName">{dish.name}</h2>
              <Dietary dish={dish} />
              {dish.note && <p>{dish.note}</p>}
              <div className={s.price}>
                <strong>{money(dish.price)}</strong> Taxes extra
              </div>
              <a
                className="gold"
                href={wa(dish.name)}
                target="_blank"
                rel="noopener"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
