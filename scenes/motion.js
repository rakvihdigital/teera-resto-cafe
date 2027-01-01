import { sequence } from "./sequence";
import { $, all, ids, pad, reduced } from "./shared";

(() => {
  const logo = $(".foot-logo svg").outerHTML;
  if (ids.home && !location.hash && !reduced.matches && scrollY === 0) {
    const welcome = document.createElement("button");
    welcome.className = "welcome";
    welcome.setAttribute("aria-label", "Skip Teera introduction");
    welcome.innerHTML =
      logo +
      Array.from(
        { length: 26 },
        (_, i) =>
          `<i style="--x:${Math.sin(i * 91) * 88}px;--delay:${i * 43}ms"></i>`,
      ).join("");
    document.body.append(welcome);
    const target = $(".identity").getBoundingClientRect();
    const icon = welcome.firstElementChild;
    icon.animate(
      [
        { transform: "none" },
        {
          transform: `translate(${target.x + target.width / 2 - innerWidth / 2}px,${target.y + target.height / 2 - innerHeight / 2}px) scale(.24)`,
          opacity: 0,
        },
      ],
      { delay: 1560, duration: 650, fill: "forwards", easing: "ease-in-out" },
    );
    welcome.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay: 1840,
      duration: 440,
      fill: "forwards",
    }).onfinish = () => welcome.remove();
    const entrance = ids.wheel.animate(
      [
        { scale: ".37", rotate: "-65deg" },
        { scale: "1", rotate: "0deg" },
      ],
      {
        duration: 1100,
        delay: 1820,
        fill: "backwards",
        easing: "cubic-bezier(.22,.8,.25,1)",
      },
    );
    const copy = ids.intro.animate(
      [
        { opacity: 0, translate: "0 30px" },
        { opacity: 1, translate: "0 0" },
      ],
      { duration: 620, delay: 2260, fill: "backwards" },
    );
    welcome.onclick = () => {
      welcome.remove();
      entrance.cancel();
      copy.cancel();
    };
    addEventListener("scroll", () => welcome.remove(), { once: true });
  }
  function carousel(host, items, labels, eventMode) {
    const stage = document.createElement("div");
    stage.className = "reel3d";
    stage.innerHTML =
      '<div class="fan"></div><div class="reelControls"><button aria-label="Previous slide">Prev</button><span aria-live="polite"></span><button aria-label="Next slide">Next</button></div>';
    host.before(stage);
    const fan = stage.firstChild;
    let pos = 0,
      startX,
      startY;
    function select(n) {
      pos = (n + items.length) % items.length;
      Array.from(fan.children).forEach((b, i) => {
        let delta = (i - pos + items.length) % items.length;
        if (delta > items.length / 2) delta -= items.length;
        b.style.setProperty("--d", delta);
        b.style.setProperty("--a", Math.abs(delta));
        b.style.zIndex = 10 - Math.abs(delta);
        b.inert = Math.abs(delta) >= 2;
        b.tabIndex = delta === 0 ? 0 : -1;
      });
      stage.querySelector("span").textContent =
        pad(pos + 1) + "　/　" + pad(items.length);
    }
    items.forEach((item, i) => {
      const b = document.createElement("button");
      b.innerHTML =
        item.querySelector("img").outerHTML +
        `<div><small>${pad(i + 1)}　 /　 Teera</small><strong>${labels[i]}</strong>${eventMode ? "<p>" + ["Gather around the cake in a lantern-lit corner.", "A quiet table for two by the water.", "Bring the team together over shared plates.", "Make space for family and friends in the lounge."][i] + "</p>Plan your event" : "View photo"}</div>`;
      b.onclick = () => (pos === i ? item.click() : select(i));
      fan.append(b);
    });
    const controls = stage.querySelectorAll(".reelControls button");
    controls[0].onclick = () => select(pos - 1);
    controls[1].onclick = () => select(pos + 1);
    fan.ontouchstart = (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    fan.ontouchend = (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (
        Math.abs(dx) > 45 &&
        Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - startY)
      )
        select(pos - Math.sign(dx));
    };
    stage.onkeydown = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        select(pos + (e.key === "ArrowLeft" ? -1 : 1));
        fan.children[pos].focus();
      }
    };
    select(0);
    sequence($(".celebrations"), items.length, select);
  }
  if (document.body.matches(".events")) {
    const cards = $(".cards");
    carousel(
      cards,
      all(".cards a"),
      ["Birthdays", "Anniversaries", "Team lunches", "Private gatherings"],
      true,
    );
    cards.hidden = true;
  }
  if (!reduced.matches)
    all(".cards a,.mosaic button,#chapters button,.categoryPhoto").forEach(
      (b) => {
        b.onpointermove = (e) => {
          if (e.pointerType !== "mouse") return;
          const r = b.getBoundingClientRect();
          b.style.transform = `perspective(800px) rotateY(${((e.clientX - r.left - r.width / 2) * 16) / r.width}deg) rotateX(${((r.top + r.height / 2 - e.clientY) * 16) / r.height}deg) scale(1.025)`;
        };
        b.onpointerleave = () => (b.style.transform = "");
      },
    );
})();

const dining = $(".diningTrack");
if (dining) {
  const rail = dining.querySelector(".strips");
  const cards = Array.from(rail.children);
  const tabs = document.createElement("div");
  tabs.className = "diningTabs";
  rail.after(tabs);
  function mark(index) {
    cards.forEach((card, i) => {
      card.classList.toggle("featuredSeat", index === i);
      tabs.children[i].setAttribute("aria-pressed", index === i);
    });
  }
  function go(index) {
    if (rail.scrollWidth <= rail.clientWidth) return;
    const card = cards[index];
    const direction = Math.sign(card.offsetLeft - rail.scrollLeft);
    mark(index);
    rail.scrollTo({ left: card.offsetLeft, behavior: "instant" });
    if (!reduced.matches && direction) {
      card.animate(
        [
          {
            transform: `perspective(900px) translateX(${direction * 7}%) rotateY(${direction * 14}deg) scale(.93)`,
            opacity: 0.48,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 560, easing: "cubic-bezier(.17,.75,.2,1)" },
      );
    }
  }
  cards.forEach((card, i) => {
    const tab = document.createElement("button");
    tab.setAttribute("aria-label", card.textContent.trim());
    tab.onclick = () => go(i);
    tabs.append(tab);
  });
  mark(0);
  rail.addEventListener(
    "scroll",
    () => {
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      if (step > 0) mark(Math.round(rail.scrollLeft / step));
    },
    { passive: true },
  );
  sequence(dining, cards.length, go);
}
