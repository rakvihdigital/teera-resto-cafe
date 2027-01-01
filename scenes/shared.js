import { sequence } from "./sequence";
import { highlights, wa, money } from "../lib/menu";
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const ids = Object.fromEntries(all("[id]").map((el) => [el.id, el]));
const pad = (n) => String(n).padStart(2, "0"),
  nameOf = (i) => highlights[i].name;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const plate = (i) =>
  `<i class="plate" style="background-position:${(i % 3) * 50}% ${Math.floor(i / 3) * 100}%"></i>`;
const modal = $("#siteDialog"),
  article = $("article");
ids.close.onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
function show(html) {
  article.innerHTML = html;
  modal.showModal();
}
all(".enquiry").forEach((link) => (link.href = wa("your café")));
function indicator(veg) {
  const label = veg ? "Vegetarian" : "Non-vegetarian";
  return `<i class="foodMark ${veg ? "vegetarian" : ""}" role="img" aria-label="${label}" title="${label}"></i>`;
}
function details(item, art = "") {
  show(`${art}<small>${item.category} · ${item.veg ? "Vegetarian" : "Non-vegetarian"}</small><h2>${item.name}</h2>
 ${item.note || item.copy ? `<p>${item.note || item.copy}</p>` : ""}
 <p>${money(item.price)} · Taxes extra</p><a class="gold" target="_blank" rel="noopener" href="${wa(item.name)}">Enquire on WhatsApp</a>`);
}
if ($(".mosaic")) {
  const photos = ["deck", "pizza", "flame", "feast", "lounge-lake", "games"];
  const captions = [
    "On the deck",
    "From the oven",
    "In the kitchen",
    "To share",
    "Lake views",
    "Game night",
  ];
  const tabs = $(".snapTabs");
  tabs.innerHTML = ["Lakeside", "Kitchen", "After hours"]
    .map((label) => "<button>" + label + "</button>")
    .join("");
  $(".mosaic").innerHTML = photos
    .map(
      (p, i) =>
        `<button><img src="/media/${p}.jpg" alt="Teera · ${p.replace("-", " ")}" loading="lazy"><span>${captions[i]}</span></button>`,
    )
    .join("");
  const frames = all(".mosaic button");
  function spread(n) {
    frames.forEach((frame, i) => {
      const distance = Math.floor(i / 2) - n;
      frame.inert = distance !== 0;
      frame.style.setProperty("--offset", distance);
    });
    Array.from(tabs.children).forEach((b, i) =>
      b.setAttribute("aria-pressed", i === n),
    );
  }
  Array.from(tabs.children).forEach((b, i) => (b.onclick = () => spread(i)));
  spread(0);
  sequence($(".memories"), 3, spread);
  function lightbox(i) {
    i = (i + photos.length) % photos.length;
    const p = photos[i];
    show(
      `<img class="largePhoto" src="/media/${p}.jpg" alt="${p}"><button aria-label="Previous image">Prev</button> <button aria-label="Next image">Next</button>`,
    );
    article.querySelector("button").onclick = () => lightbox(i - 1);
    article.lastElementChild.onclick = () => lightbox(i + 1);
  }
  all(".mosaic button").forEach((b, i) => (b.onclick = () => lightbox(i)));
  modal.onkeydown = (e) => {
    if (!$(".largePhoto")) return;
    if (e.key === "ArrowLeft") article.querySelector("button").click();
    if (e.key === "ArrowRight") article.lastElementChild.click();
  };
}
const watch = new IntersectionObserver((entries) =>
  entries.forEach(({ target, isIntersecting }) => {
    if (target.matches("video")) {
      if (!isIntersecting) target.pause();
      else target.play().catch(() => {});
    } else if (isIntersecting) {
      watch.unobserve(target);
      if (!reduced.matches)
        target.animate(
          [
            { opacity: 0, translate: "0 36px" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 800, easing: "ease-out" },
        );
    }
  }),
);
all("video,.feature h2,.cards a,.mosaic button,.cinema div,.setting").forEach(
  (el) => watch.observe(el),
);
if (ids.tables && !ids.home) {
  const banner = document.createElement("div");
  banner.className = "showcase";
  banner.innerHTML =
    '<section></section><button aria-label="Previous feature">Prev</button><button aria-label="Next feature">Next</button>';
  ids.tables.after(banner);
  const slides = [
    ["slice", "Pizza to share", "a table for pizza"],
    ["penne", "Pasta by the lake", "your pasta menu"],
    ["cooler", "Iced coolers", "your coolers"],
    ["sundae-clip", "Two spoons, one sundae", "your desserts"],
  ];
  let featureIndex = 0;
  function slide(delta) {
    featureIndex = (featureIndex + delta + slides.length) % slides.length;
    const [clip, title, topic] = slides[featureIndex];
    const content = banner.firstElementChild;
    const old = content.querySelector("video");
    if (old) watch.unobserve(old);
    content.innerHTML = `<div><small>Teera favourites　 ${pad(featureIndex + 1)} / 04</small><h2>${title}</h2><a class="gold" href="${wa(topic)}" target="_blank">Ask on WhatsApp</a></div><video autoplay disablepictureinpicture disableremoteplayback muted playsinline loop preload="none" poster="/media/${clip}.jpg" src="/media/${clip}.mp4"></video>`;
    watch.observe(content.lastElementChild);
    if (!reduced.matches)
      content.animate(
        [
          { opacity: 0.2, scale: ".96" },
          { opacity: 1, scale: "1" },
        ],
        { duration: 500 },
      );
  }
  banner.children[1].onclick = () => slide(-1);
  banner.children[2].onclick = () => slide(1);
  slide(0);
}

export {
  $,
  all,
  ids,
  pad,
  nameOf,
  reduced,
  plate,
  modal,
  article,
  show,
  indicator,
  details,
  watch,
};
