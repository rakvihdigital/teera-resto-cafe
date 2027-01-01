import { directions } from "../lib/location";
import { BookingLink } from "./Reservation";
import { useState } from "react";
export const routes = {
  "/": "Home",
  "/our-cafe": "Our Cafe",
  "/menu": "Menu",
  "/gallery": "Gallery",
  "/events": "Events",
  "/contact": "Contact",
};
function Links({ route }) {
  return Object.entries(routes).map(([path, label]) => (
    <a
      key={path}
      aria-current={path === route ? "page" : undefined}
      href={path === "/" ? path : path + "/"}
    >
      {label}
    </a>
  ));
}
export function Header({ route }) {
  const [open, setOpen] = useState(false);
  return (
    <nav>
      <a className="identity" aria-label="Teera Resto Cafe, home" href="/">
        <svg
          className="brand-mark"
          viewBox="178 158 660 386"
          aria-hidden="true"
        >
          <use href="/brand.svg#sun" fill="#f0e5c6" data-part="sun"></use>
          <use href="/brand.svg#gold" fill="#d0a252" data-part="gold"></use>
          <use href="/brand.svg#lake" fill="#a2c1be" data-part="lake"></use>
          <use href="/brand.svg#ink" fill="#fff4dc" data-part="ink"></use>
        </svg>
        <svg
          className="brand-words"
          viewBox="232 574 546 234"
          aria-hidden="true"
        >
          <use href="/brand.svg#teera" fill="#ecd238" data-part="teera"></use>
          <use href="/brand.svg#resto" fill="#ecd238" data-part="resto"></use>
        </svg>
      </a>
      <div
        id="links"
        className={open ? "open" : ""}
        onClick={() => setOpen(false)}
      >
        <Links route={route} />
      </div>
      <div>
        <BookingLink
          className="gold"
          subject="reserving a table"
          target="_blank"
        >
          Book a Table
        </BookingLink>
        <button
          id="toggle"
          aria-label="Navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>
    </nav>
  );
}
export function Footer({ route }) {
  return (
    <footer>
      <h2>
        Let’s meet
        <br />
        <em>by the lake.</em>
      </h2>
      <a className="foot-logo" aria-label="Teera Resto Cafe, home" href="/">
        <svg viewBox="178 158 660 708" aria-hidden="true">
          <use href="/brand.svg#sun" fill="#f0e5c6" data-part="sun"></use>
          <use href="/brand.svg#gold" fill="#d0a252" data-part="gold"></use>
          <use href="/brand.svg#lake" fill="#a2c1be" data-part="lake"></use>
          <use href="/brand.svg#ink" fill="#fff4dc" data-part="ink"></use>
          <use href="/brand.svg#teera" fill="#ecd238" data-part="teera"></use>
          <use href="/brand.svg#resto" fill="#ecd238" data-part="resto"></use>
          <use href="/brand.svg#tag" fill="#f0b45a" data-part="tag"></use>
        </svg>
      </a>
      <div>
        <h3>Useful links</h3>
        <Links route={route} />
      </div>
      <div>
        <h3>Visit</h3>
        4th Floor, MTS Lake View Building, 15th A Cross Rd, Sector A, Ambedkar
        Colony, Yelahanka New Town, Bengaluru 560064
        <a href={directions}>
          Get Directions
        </a>
      </div>
      <div>
        <h3>Talk to us</h3>
        <a href="tel:+917353535757">+91 73535 35757</a>
        <a href="https://www.instagram.com/teera_resto_cafe/">
          @teera_resto_cafe
        </a>
        <BookingLink subject="reserving a table">Reserve a Table</BookingLink>
      </div>
      <aside>
        © 2026 Teera Resto Cafe
        <a className="developerCredit" href="https://rakvih.in">
          Developed by:- <span>rakvih</span>
        </a>
      </aside>
    </footer>
  );
}
