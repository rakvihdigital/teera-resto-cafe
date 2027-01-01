// Use the sticky panel's measured travel so mobile browser chrome doesn't shift the stops.
export function sequence(track, count, select) {
  if (!track || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  track.classList.add("pinned");
  const panel = track.firstElementChild;
  let last = 0,
    inset = 0;
  function measure() {
    inset = parseFloat(getComputedStyle(panel).top) || 0;
    update();
  }
  function update() {
    const travel = track.offsetHeight - track.firstElementChild.offsetHeight;
    if (travel <= 0) return;
    const progress = Math.min(
      1,
      Math.max(0, (inset - track.getBoundingClientRect().top) / travel),
    );
    const next = Math.round(progress * (count - 1));
    if (last !== next) {
      last = next;
      select(next);
    }
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", measure);
  measure();
}
