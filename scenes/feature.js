import { sequence } from "./sequence";
import { $, all, ids, reduced, plate, modal, indicator, pad } from "./shared";
import { highlights, findItem, money, wa } from "../lib/menu";
import { rotate, active, turn, drag, gesture } from "./app";
const { ring } = ids;
(() => {
  const { heroStage: stage, view, intro, wipe } = ids;
  const tastes = [
    "Red chilli",
    "Garlic",
    "Lime",
    "Black pepper",
    "Paneer",
    "Coriander",
    "Noodles",
    "Ice cream",
    "Chocolate",
  ];
  const sets = [
    [0, 2, 3, 5],
    [0, 1, 3, 5],
    [0, 4, 3, 5],
    [1, 0, 2, 3],
    [6, 0, 1, 3],
    [7, 8],
  ];
  const notes = [
    "Spicy, coastal, crisp",
    "Soft, warm, delicate",
    "Smoky, spicy, cheesy",
    "Garlicky, juicy, savoury",
    "Savoury, wok tossed",
    "Cold, creamy, sweet",
  ];
  const focus = document.createElement("div");
  focus.className = "heroFocus";
  stage.append(focus);
  const extra = document.createElement("div");
  extra.className = "backStory";
  intro.append(extra);
  let timer,
    showing = false;
  function back() {
    clearTimeout(timer);
    showing = false;
    stage.classList.remove("closeup");
    focus.replaceChildren();
    extra.replaceChildren();
  }
  function reveal(i) {
    if (showing || modal.open) return;
    const from = ring.children[i].getBoundingClientRect();
    showing = true;
    rotate(turn + ((i - active + 9) % 6) - 3);
    const dish = highlights[i];
    stage.classList.add("closeup");
    focus.innerHTML =
      plate(i) +
      sets[i]
        .map(
          (n, j) =>
            `<div style="--j:${j};--m:${sets[i].length}"><i style="background-position:${(n % 3) * 50}% ${Math.floor(n / 3) * 50}%"></i><span>${tastes[n]}</span></div>`,
        )
        .join("");
    extra.innerHTML = `<em>${notes[i]}</em><div>${indicator(dish.veg)} ${money(dish.price)}　·　${dish.veg ? "Vegetarian" : "Non-vegetarian"}</div><button>Back to table</button> <a class="gold" href="${wa(dish.name)}" target="_blank">Ask on WhatsApp</a>`;
    extra.querySelector("button").onclick = back;
    const dest = focus.getBoundingClientRect();
    if (!reduced.matches)
      focus.firstElementChild.animate(
        [
          {
            transform: `translate(${from.x + from.width / 2 - dest.x - dest.width / 2}px,${from.y + from.height / 2 - dest.y - dest.height / 2}px) scale(${from.width / dest.width}) rotate(-16deg)`,
          },
          { transform: "none" },
        ],
        { duration: 640, easing: "cubic-bezier(.2,.75,.25,1)" },
      );
  }
  view.onclick = () => reveal(active);
  Array.from(ring.children).forEach((b, i) => {
    b.onclick = (e) => {
      if (!drag || !e.detail) reveal(i);
    };
    b.onpointerenter = (e) => {
      if (e.pointerType === "mouse" && !gesture && !showing && !reduced.matches)
        timer = setTimeout(() => {
          if (b.matches(":hover") && !gesture) reveal(i);
        }, 450);
    };
    b.onpointerleave = b.onpointerdown = () => clearTimeout(timer);
  });
  stage.addEventListener("click", (e) => {
    if (showing && !e.target.closest("button,a,#intro")) back();
  });
  stage.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse" && showing) back();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") back();
  });
  addEventListener(
    "scroll",
    () => {
      if (showing) back();
    },
    { passive: true },
  );
  wipe.querySelector("input").oninput = (e) =>
    wipe.style.setProperty("--split", e.target.value + "%");
  const picks = [
    [
      "Chicken 65",
      "Spice lovers",
      "Chicken",
      "65 Special",
      "Crisp with a kick",
      [0, 3, 5, 2],
    ],
    [
      "Fried Veg Momos",
      "Golden & crisp",
      "Momos",
      "Fried Veg",
      "Crunch into the folds",
      [1, 0, 5, 3],
    ],
    [
      "Honey Chilli Wings",
      "Sweet heat",
      "Wings",
      "Honey Chilli",
      "Sticky fingers welcome",
      [0, 1, 2, 5],
    ],
  ];
  const section = document.createElement("section");

  section.className = "specials";
  section.setAttribute("aria-label", "Teera picks");
  section.setAttribute("aria-roledescription", "carousel");
  $(".pickStage").append(section);
  section.innerHTML = `<div class="poster"></div><button class="pArrow" aria-label="Previous special">Prev</button><button class="pArrow" aria-label="Next special">Next</button><div class="pDots">${picks.map(([name]) => `<button aria-label="${name}"></button>`).join("")}</div>`;
  const poster = section.firstChild,
    dots = Array.from(section.querySelectorAll(".pDots button"));
  let introduced = false,
    index = 0,
    start;
  const letters = (word) =>
    Array.from(
      word,
      (c, k) => `<span style="--k:${k}">${c === " " ? "&nbsp;" : c}</span>`,
    ).join("");
  function special(n) {
    index = (n + picks.length) % picks.length;
    const [name, kicker, title, sub, line, ingredients] = picks[index],
      item = findItem(name);
    const slide = document.createElement("div");
    slide.className = "pSlide";
    slide.setAttribute("aria-label", name);
    slide.innerHTML = `<div class="pSun"></div><div class="pBrand">Teera<small>Resto Café</small></div>
 <div class="pCopy"><em>${kicker}</em><h2 aria-label="${name}"><b>${letters(title)}</b><b>${letters(sub)}</b></h2><i>${line}</i></div>
 <div class="pDish"><div class="pFood" style="background-position:${[1.3, 50, 98.6][index]}% 49.5%"></div>
 ${ingredients.map((id, k) => `<i style="--k:${k};background-position:${(id % 3) * 50}% ${Math.floor(id / 3) * 50}%"></i>`).join("")}</div>
 <div class="pStamp"><small>Teera pick</small><strong>${money(item.price)}</strong><small>${item.veg ? "Veg" : "Non-veg"}</small></div>
 <a href="${wa(name)}" target="_blank" rel="noopener">WhatsApp</a>
 <small class="pPlace">Lake Side Heaven　✦　Yelahanka</small>`;
    const old = poster.firstElementChild;
    poster.replaceChildren(slide);
    if (old && !reduced.matches) {
      old.inert = true;
      old.classList.add("outgoing");
      poster.append(old);
      const slash = document.createElement("div");
      slash.className = "pSlash";
      poster.append(slash);
      old.animate(
        [
          { clipPath: "polygon(0 0,125% 0,100% 100%,0 100%)" },
          { clipPath: "polygon(0 0,0 0,-25% 100%,0 100%)" },
        ],
        { duration: 670, easing: "cubic-bezier(.7,0,.25,1)" },
      ).onfinish = () => {
        old.remove();
        slash.remove();
      };
    }
    dots.forEach((b, i) => b.setAttribute("aria-pressed", i === index));
  }
  special(0);
  sequence($("#picks"), picks.length, (n) => {
    if (n !== index) special(n);
  });
  new IntersectionObserver(
    ([entry]) => {
      const visible = entry.isIntersecting;
      if (visible && !introduced) {
        introduced = true;
        if (!reduced.matches)
          poster
            .getAnimations({ subtree: true })
            .forEach((a) => (a.currentTime = 0));
      }
    },
    { threshold: 0.32 },
  ).observe(section);
  section.children[1].onclick = () => special(index - 1);
  section.children[2].onclick = () => special(index + 1);
  dots.forEach((b, i) => (b.onclick = () => special(i)));
  section.onkeydown = (e) => {
    if (e.key === "ArrowLeft") special(index - 1);
    if (e.key === "ArrowRight") special(index + 1);
  };
  poster.ontouchstart = (e) => (start = e.touches[0]);
  poster.ontouchend = (e) => {
    if (!start) return;
    const t = e.changedTouches[0],
      dx = t.clientX - start.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - start.clientY))
      special(index - Math.sign(dx));
    start = null;
  };
})();
