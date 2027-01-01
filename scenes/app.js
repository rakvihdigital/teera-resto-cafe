import {
  $,
  all,
  ids,
  pad,
  nameOf,
  reduced,
  plate,
  indicator,
  details,
} from "./shared";
import { highlights, drinks, blends, wa, money } from "../lib/menu";
const {
  ring,
  wheel,
  marks,
  view,
  count,
  desc,
  price,
  controls,
  track,
  progress,
  curve,
  words,
} = ids;
let turn = 2,
  active = 2;
for (let i = 0; i < 6; i++) {
  ring.insertAdjacentHTML(
    "beforeend",
    `<button aria-label="${nameOf(i)}" style="--a:${i * 60}deg">${plate(i)}</button>`,
  );
  marks.insertAdjacentHTML(
    "beforeend",
    '<button aria-label="' + nameOf(i) + '"></button>',
  );
}
function rotate(n) {
  turn = n;
  active = ((n % 6) + 6) % 6;
  ring.style.setProperty("--r", -60 * n + "deg");
  [...ring.children, ...marks.children].forEach((b, i) =>
    b.classList.toggle("on", i % 6 === active),
  );
  const { title, price: cost, category, copy, veg } = highlights[active];
  count.textContent = pad(active + 1) + "　/ 06　 ━━━　" + category;
  $("h1").innerHTML = title.replace("|", "<br><em>") + "</em>";
  desc.textContent = copy;
  price.innerHTML = indicator(veg) + " " + money(cost);
}
rotate(turn);
controls.firstElementChild.onclick = () => rotate(turn - 1);
controls.lastElementChild.onclick = () => rotate(turn + 1);
// Measure the angle about the centre, including the rotated mobile layout.
let gesture = null,
  drag = false;
function angle(e) {
  return (
    (Math.atan2(e.clientY - gesture.y, e.clientX - gesture.x) * 180) / Math.PI
  );
}
wheel.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  const r = ids.hub.getBoundingClientRect();
  gesture = {
    x: r.left + r.width / 2,
    y: r.top + r.height / 2,
    delta: 0,
    speed: 0,
    time: e.timeStamp,
  };
  gesture.start = angle(e);
  drag = false;
  e.target.setPointerCapture(e.pointerId);
};
wheel.onpointermove = (e) => {
  if (!gesture || !e.isPrimary) return;
  const g = gesture,
    a = angle(e),
    step = ((a - g.start + 540) % 360) - 180;
  g.start = a;
  g.delta += step;
  g.speed = 0.55 * g.speed + (0.45 * step) / Math.max(8, e.timeStamp - g.time);
  g.time = e.timeStamp;
  if (Math.abs(g.delta) > 1.5) drag = true;
  if (drag) {
    ring.classList.add("drag");
    ring.style.setProperty("--r", -60 * turn + g.delta + "deg");
  }
};
wheel.onpointerup = (e) => {
  if (!gesture || !e.isPrimary) return;
  const coast =
    e.timeStamp - gesture.time < 85
      ? Math.max(-32, Math.min(32, gesture.speed * 145))
      : 0;
  ring.classList.remove("drag");
  if (drag) {
    const delta = gesture.delta + coast;
    rotate(
      turn -
        (Math.round(delta / 60) ||
          (Math.abs(gesture.delta) > 6 ? Math.sign(gesture.delta) : 0)),
    );
  }
  gesture = null;
};
wheel.onpointercancel = () => {
  gesture = null;
  ring.classList.remove("drag");
  rotate(turn);
};
[...ring.children, ...marks.children].forEach(
  (b, i) =>
    (b.onclick = (e) => {
      if (i < 6 && drag && e.detail) return;
      if (i % 6 === active) view.click();
      else rotate(turn + ((i - active + 9) % 6) - 3);
    }),
);
view.onclick = () =>
  details(highlights[active], `<div class="detail">${plate(active)}</div>`);
track.innerHTML = drinks
  .map(
    (item, i) =>
      `<div><i class="photo"><i style="--col:${i % 4};--row:${Math.floor(i / 4)}"></i></i><b>${pad(i + 1)}</b><span>${item.name}</span><button aria-label="View ${item.name}">${money(item.price)}</button></div>`,
  )
  .join("");
all("#track>div").forEach((b, i) => (b.onclick = () => details(drinks[i])));
words.textContent = (
  drinks.map((d) => d.name).join("　 ◆　 ") + "　 ◆　 "
).repeat(4);
let word = 0,
  len = 0,
  back = false;
function type() {
  let str = ["Coolers", "Shakes", "Iced tea"][word];
  ids.typing.textContent = str.slice(0, len);
  if (len === str.length) back = true;
  if (!len && back) {
    word = (word + 1) % 3;
    back = false;
  }
  len += back ? -1 : 1;
  setTimeout(type, len === str.length - 1 && back ? 1500 : 95);
}
type();
const clamp = (x) => Math.max(0, Math.min(1, x));
let dirty = true,
  last = -1,
  x = 0,
  mx = -500;
window.onresize = window.onscroll = () => (dirty = true);
ids.wave.onpointermove = (e) => (mx = (e.clientX * 1600) / innerWidth);
ids.wave.onpointerleave = () => (mx = -500);
let previousTime = 0;
// The orbit changes the viewing angle without changing the selected dish.
const stage = ids.heroStage;
const canopy = stage.querySelector(".canopy");
const camera = { x: 0, y: 0, tx: 0, ty: 0, p: 0 };
let layout,
  animateCamera = true;
function measureHero() {
  const w = stage.clientWidth,
    h = stage.clientHeight,
    phone = w < 760;
  const size = wheel.offsetWidth;
  layout = {
    w,
    h,
    phone,
    size,
    span: Math.max(1, ids.home.offsetHeight - h),
    dx: (phone ? 0.5 : 0.691) * w - wheel.offsetLeft,
    dy: (phone ? 0.694 : 0.497) * h - wheel.offsetTop,
    scale:
      Math.min((phone ? 0.928 : 0.556) * w, (phone ? 0.52 : 1.02) * h) / size,
  };
  animateCamera = true;
}
measureHero();
new ResizeObserver(measureHero).observe(stage);
stage.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || gesture || reduced.matches) return;
  camera.tx = (e.clientX / layout.w - 0.5) * 2;
  camera.ty = (e.clientY / layout.h - 0.5) * 2;
  animateCamera = true;
});
stage.onpointerleave = () => {
  camera.tx = camera.ty = 0;
  animateCamera = true;
};
function renderHero(dt) {
  if (!dirty && !animateCamera) return;
  const { phone, size, span, scale, dx, dy } = layout;
  const c = camera;
  if (scrollY > span + layout.h) {
    animateCamera = true;
    return;
  }
  const progress = reduced.matches ? 0 : clamp(scrollY / span);
  const blend = 1 - Math.exp(-dt / 85);
  c.p += (progress - c.p) * blend;
  c.x += (c.tx - c.x) * blend;
  c.y += (c.ty - c.y) * blend;
  animateCamera =
    Math.abs(progress - c.p) > 0.0003 ||
    Math.abs(c.tx - c.x) + Math.abs(c.ty - c.y) > 0.003;
  if (!animateCamera) c.p = progress;
  const p = c.p * c.p * (3 - 2 * c.p);
  const arc = Math.sin(Math.PI * p);
  const tilt = (phone ? 7 : 9) + p * (phone ? 24 : 34) + arc * 6 + c.y * 1.7;
  const yaw = c.x * 2.2 - arc * 6;
  const zoom = 1 + (scale - 1) * p;
  wheel.style.transform = `translate3d(calc(-50% + ${dx * p}px),calc(-50% + ${dy * p}px),0) perspective(${size * 2.35}px) scale3d(${zoom},${zoom},${zoom}) rotateX(${tilt}deg) rotateY(${yaw}deg) rotateZ(${phone ? 50 : 0}deg)`;
  const spin = -p * (phone ? 180 : 120);
  ring.style.rotate = spin + "deg";
  // Counter-rotate each place setting so its cast shadow stays in the same light.

  ring.style.setProperty("--upright", -spin + "deg");
  ring.style.setProperty("--pitch", -p * 6 + "deg");
  ring.style.setProperty("--rise", p * size * 0.009 + "px");
  stage.querySelector(".glaze").style.opacity = 0.64 + arc * 0.3;

  canopy.style.setProperty("--sun", p * 65 + c.x * 14 + "px");
}

function frame(t) {
  const dt = Math.min(64, t - previousTime);
  previousTime = t;
  const follow = reduced.matches ? 1 : 1 - Math.exp(-dt / 85);

  requestAnimationFrame(frame);
  renderHero(dt);
  const h = innerHeight,
    w = innerWidth;
  const reel = ids.cocktails.getBoundingClientRect();
  if (reel.top < h && reel.bottom > 0) {
    let d = "";
    for (let j = -200; j <= 1800; j += 20)
      d +=
        (j === -200 ? "M" : "L") +
        j +
        " " +
        (60 +
          13 * Math.sin(j / 160 + t / 790) -
          17 * Math.exp(-(((j - mx) / 140) ** 2)));
    curve.setAttribute("d", d);
    words.setAttribute("startOffset", (-t / 25) % 2200);
    const p = clamp(-reel.top / (reel.height - h)),
      target = -p * (track.scrollWidth - w * 0.9);
    x += (target - x) * follow;
    track.style.transform =
      "translateX(" +
      x +
      "px) perspective(1400px) rotateY(" +
      Math.max(-3, Math.min(3, (target - x) / 50)) +
      "deg)";
    const label = "Scroll　 ━━━　 " + pad(1 + Math.round(p * 7)) + " / 08";
    if (progress.textContent !== label) progress.textContent = label;
  }
  if (!dirty) return;
  dirty = false;
  let current = "home";
  for (const id of ["menu", "brew", "cocktails", "visit"])
    if (ids[id].getBoundingClientRect().top < h * 0.52) current = id;
  all("#links a").forEach((a) =>
    a.classList.toggle("on", a.hash === "#" + current),
  );
}
requestAnimationFrame(frame);
// Tilt locally so a card's painted edges follow the cursor.
for (const card of all("#track>div")) {
  let bounds;
  card.addEventListener(
    "pointerenter",
    () => (bounds = card.getBoundingClientRect()),
  );
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduced.matches || !bounds) return;
    const x = (e.clientX - bounds.left) / bounds.width - 0.5;
    const y = (e.clientY - bounds.top) / bounds.height - 0.5;
    card.style.rotate = [-y, x, 0, Math.hypot(x, y) * 13 + "deg"].join(" ");
  });
  card.addEventListener("pointerleave", () => (card.style.rotate = ""));
}

let coffeeScene,
  cupIndex = 0;
function selectCup(i) {
  cupIndex = i;
  const blend = blends[i];
  ids.brew.dataset.flavor = ["filter", "hazelnut", "chocolate"][i];
  ids.profile.innerHTML = `<strong>${blend.name}</strong><b>${money(blend.price)}</b><span>${["A classic start to a lakeside morning.", "A warm cup with a nutty finish.", "Chocolate and coffee in one cup."][i]}</span>`;
  if (!reduced.matches)
    ids.profile.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 420 },
    );
  ids.askCup.href = wa(blend.name);
  Array.from(ids.blend.children).forEach((b, k) =>
    b.setAttribute("aria-pressed", i === k),
  );
  ids.studio.style.setProperty("--foam", ["0% 0%", "0% 0%", "0% 100%"][i]);
  ids.studio.style.setProperty("--glaze", blend.tone);
  coffeeScene?.select(i);
}
ids.blend.innerHTML = blends
  .map(
    (b) =>
      `<button style="--swatch:${b.tone}"><i aria-hidden="true"></i>${b.label}</button>`,
  )
  .join("");
Array.from(ids.blend.children).forEach(
  (button, i) => (button.onclick = () => selectCup(i)),
);
selectCup(0);
const warmUp = new IntersectionObserver(
  ([entry]) => {
    if (!entry.isIntersecting) return;
    warmUp.disconnect();
    import("./coffee.js")
      .then(({ createStudio }) => {
        coffeeScene = createStudio(ids.studio, blends, cupIndex, reduced);
      })
      .catch(() => ids.brew.classList.add("still"));
  },
  { rootMargin: "900px" },
);
warmUp.observe(ids.brew);

export { rotate, active, turn, drag, gesture };
