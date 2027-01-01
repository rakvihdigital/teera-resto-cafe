import { $, all, ids, pad, reduced, indicator, details } from "./shared";
import { catalogue, menuItems, money } from "../lib/menu";
(() => {
  const { menu, hinge, leaves, cover, tabs, leafCount } = ids;
  const groups = Object.keys(catalogue);
  const images =
    "table-spread flame starters starters penne feast flame feast starters table-spread starters pizza pasta flame feast table-spread feast pasta-clip flame slice starters feast sundae-clip cooler drinks drinks".split(
      " ",
    );
  const photos = Object.fromEntries(groups.map((g, i) => [g, images[i]]));
  groups.sort((a, b) => Number(b === "Momos") - Number(a === "Momos"));
  const spreads = [];
  const names = groups.map((g, i) => {
    const dishes = menuItems.filter((item) => item.category === g);
    const start = spreads.length;
    const step =
      g === "Momos"
        ? 6
        : Math.ceil(dishes.length / Math.ceil(dishes.length / 5));
    for (let j = 0; j < dishes.length; j += step)
      spreads.push({
        g,
        items: dishes.slice(j, j + step),
        photo: photos[g],
        i,
      });
    const b = document.createElement("button");
    b.textContent = g;
    b.onclick = () => render(start);
    tabs.append(b);
    return b;
  });
  let current = 0,
    done = false,
    angle = 0;
  const [prev, next] = all(".readerBar>button");
  function render(n) {
    if (n < 0 || n >= spreads.length) return;
    const { g, items, photo, i } = spreads[n];
    const old = leaves.querySelector(n > current ? ".leaf" : ".artLeaf");
    leaves.innerHTML = `<div class="artLeaf" style="background-image:linear-gradient(transparent 45%,#130805eb),url(/media/${photo}.jpg)"><small>Teera　 /　 ${pad(i + 1)}</small><h3>${g}</h3></div><div class="leaf"><small>Chapter ${pad(i + 1)}　✦</small><h3>${g}</h3><div></div><a href="/menu/">Search & filter</a></div>`;
    const list = leaves.querySelector(".leaf div");
    for (const item of items) {
      const b = document.createElement("button");
      b.innerHTML = `${indicator(item.veg)}<span>${item.name}</span><b>${money(item.price)}</b>`;
      b.onclick = () => details(item);
      list.append(b);
    }
    if (old && !reduced.matches && current !== n) {
      old.inert = true;
      old.classList.add("flip");
      leaves.append(old);
      old.animate(
        [
          { transform: "rotateY(0)" },
          {
            transform: "rotateY(" + (n > current ? -103 : 103) + "deg)",
            filter: "brightness(.55)",
          },
        ],
        { duration: 500, easing: "ease-in-out" },
      ).onfinish = () => old.remove();
    }
    current = n;
    prev.disabled = !n;
    next.disabled = n === spreads.length - 1;
    leafCount.textContent =
      pad(n + 1) + " / " + spreads.length + "　·　Prices in ₹ before tax";
    names.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    tabs.scrollTo({
      left:
        names[i].offsetLeft - tabs.clientWidth / 2 + names[i].offsetWidth / 2,
      behavior: reduced.matches ? "instant" : "smooth",
    });
    if (done) hinge.hidden = n !== 0;
  }
  render(0);
  prev.onclick = () => render(current - 1);
  next.onclick = () => render(current + 1);
  let touch;
  $(".binding").ontouchstart = (e) => (touch = e.touches[0]);
  $(".binding").ontouchend = (e) => {
    if (!touch || !done) return;
    const t = e.changedTouches[0],
      x = t.clientX - touch.clientX;
    if (
      Math.abs(x) > 45 &&
      Math.abs(x) > Math.abs(t.clientY - touch.clientY) * 1.4
    )
      render(current + (x < 0 ? 1 : -1));
  };
  const bar = $(".readerBar");
  function progress(p) {
    if (done) return;
    angle = p;
    const v = p * p * (3 - 2 * p);
    hinge.style.transform = "rotateY(" + -180 * v + "deg)";
    $(".binding").style.transform = "translateX(" + -25 * (1 - v) + "%)";
    leaves.style.clipPath = "inset(0 0 0 50%)";
    bar.inert = leaves.inert = p < 1;
    bar.style.opacity = leafCount.style.opacity = String(v);
    if (p >= 1) {
      done = true;
      cover.inert = true;
      leaves.style.clipPath = "none";
    }
  }
  function scrollBook() {
    const box = menu.getBoundingClientRect(),
      travel = box.height - $(".reader").offsetHeight;
    progress(
      reduced.matches
        ? 1
        : Math.min(
            1,
            Math.max(0, (-box.top + 16) / Math.max(1, travel * 0.78)),
          ),
    );
  }
  cover.onclick = () => {
    const start = performance.now() - angle * 840;
    function animate(t) {
      const p = Math.min(1, Math.max(0, (t - start) / 840));
      progress(p);
      if (!done) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  };
  addEventListener("scroll", scrollBook, { passive: true });
  addEventListener("resize", scrollBook);
  scrollBook();
})();
