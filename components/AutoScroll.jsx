import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Pause } from "lucide-react";
import s from "./AutoScroll.module.css";

export default function AutoScroll() {
  const group = useRef(null);
  const [direction, setDirection] = useState(0);
  useEffect(() => {
    if (!direction) return;
    const stop = () => setDirection(0);
    const interrupt = (event) => {
      if (!group.current?.contains(event.target)) stop();
    };
    const onKey = (event) => {
      if (event.key === "Escape") stop();
      else interrupt(event);
    };
    // Keep fractional pixels between frames, including on high refresh rate screens.
    let position = window.scrollY;
    let previous = performance.now();
    let frame;
    function advance(now) {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      const speed = Math.min(169, window.innerHeight * 0.18);
      position += (direction * speed * Math.min(64, now - previous)) / 1000;
      previous = now;
      window.scrollTo({ top: position, behavior: "instant" });
      if (position <= 0 || position >= limit) stop();
      else frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    window.addEventListener("wheel", stop, { passive: true });
    document.addEventListener("pointerdown", interrupt, true);
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", stop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", stop);
      document.removeEventListener("pointerdown", interrupt, true);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", stop);
    };
  }, [direction]);

  return (
    <div
      ref={group}
      role="group"
      aria-label="Page scrolling"
      className={s.controls}
    >
      {[-1, 1].map((value) => {
        const active = direction === value;
        const Icon = active ? Pause : value === 1 ? ChevronDown : ChevronUp;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            onClick={() => setDirection(active ? 0 : value)}
          >
            <Icon size={16} aria-hidden="true" />
            {active ? "Stop" : value === 1 ? "Auto scroll" : "Scroll up"}
          </button>
        );
      })}
    </div>
  );
}
