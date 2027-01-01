import { Seating } from "../components/Sections";
import { BookingLink } from "../components/Reservation";
import {
  MapPin,
  MessageCircle,
  Phone,
  Camera,
  Navigation,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";
import { wa } from "../lib/menu";
import { address, directions, mapEmbed, mapListing } from "../lib/location";
import s from "./contact.module.css";

function Directions() {
  return (
    <a
      className={"gold " + s.route}
      href={directions}
      target="_blank"
      rel="noopener"
    >
      <Navigation size={16} />
      Get directions
    </a>
  );
}
export default function Page() {
  const [status, setStatus] = useState("");
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy");
    }
    setTimeout(() => setStatus(""), 3000);
  }
  return (
    <>
      <header className={s.hero}>
        <img
          src="/media/sign.jpg"
          alt="Teera’s illuminated café sign at the entrance"
        />
        <div>
          <small>Teera Resto Café　✦　Bengaluru</small>
          <h1>
            Contact <em>us.</em>
          </h1>
          <p>
            Look for the glowing Teera sign in Yelahanka New Town. You’ll find
            us on the fourth floor overlooking the lake.
          </p>
          <div className={s.actions}>
            <Directions />
            <a href={mapListing} target="_blank" rel="noopener">
              View map
            </a>
          </div>
        </div>
      </header>
      <section id="location" className={s.location}>
        <div className={s.info}>
          <h2>
            Find us <em>by the lake.</em>
          </h2>
          <div className={s.row}>
            <MapPin />
            <div>
              <strong>Location</strong>
              <address>{address}</address>
              <button onClick={copyAddress} aria-live="polite">
                {status === "Copied" ? <Check /> : <Copy />}
                {status || "Copy address"}
              </button>
            </div>
          </div>
          <a className={s.row} href="tel:+917353535757">
            <Phone />
            <strong>Call us</strong>+91 73535 35757
          </a>
          <a
            className={s.row}
            href={wa("visiting the café")}
            target="_blank"
            rel="noopener"
          >
            <MessageCircle />
            <strong>WhatsApp</strong>Chat with us
          </a>
          <a
            className={s.row}
            href="https://www.instagram.com/teera_resto_cafe/"
            target="_blank"
            rel="noopener"
          >
            <Camera />
            <strong>Instagram</strong>@teera_resto_cafe
          </a>
          <div className={s.actions}>
            <Directions />
            <BookingLink subject="reserving a table">Book a table</BookingLink>
          </div>
        </div>
        <div className={s.map}>
          <iframe
            title="Teera Resto Café on Google Maps"
            src={mapEmbed}
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <a href={mapListing} target="_blank" rel="noopener">
            <MapPin size={20} />
            Teera Resto Café <span>Open in Google Maps</span>
          </a>
        </div>
      </section>
      <Seating />
    </>
  );
}
