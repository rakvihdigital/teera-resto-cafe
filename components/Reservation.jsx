import { createContext, useContext, useState, useRef } from "react";
import { wa } from "../lib/menu";

const BookingContext = createContext(null);
const seats = {
  "Any seating": "table-spread",
  Lakeside: "deck",
  Indoor: "lounge",
  Courtyard: "lanterns",
};

export function BookingLink({ subject, children, ...props }) {
  const request = useContext(BookingContext);
  function handleClick(e) {
    e.preventDefault();
    const label = e.currentTarget.textContent.trim();
    const occasion =
      subject === "reserving a table"
        ? "A table"
        : subject.includes("celebration")
          ? "Celebration"
          : label;
    const seat =
      Object.keys(seats).find((s) => subject.includes(s.toLowerCase())) ||
      "Any seating";
    request({ occasion, seat });
  }
  return (
    <a
      {...props}
      href={wa(subject)}
      onClick={handleClick}
      rel="noopener"
      target="_blank"
    >
      {children}
    </a>
  );
}

export function BookingProvider({ children }) {
  const dialog = useRef(null);
  const [booking, setBooking] = useState(null);
  function request(options) {
    setBooking(options);
    dialog.current.showModal();
  }
  return (
    <BookingContext.Provider value={request}>
      {children}
      <dialog
        ref={dialog}
        aria-label="Table enquiry"
        onClose={() => setBooking(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          aria-label="Close enquiry"
          className="absolute right-3 top-3 z-10 px-3 py-1 text-xl text-black"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        {booking && <Reservation {...booking} />}
      </dialog>
    </BookingContext.Provider>
  );
}

function Reservation({ occasion, seat }) {
  const [party, setParty] = useState(2);
  const [other, setOther] = useState("");
  const today = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Asia/Kolkata",
  });
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (new Date(d.day + "T" + d.hour + ":00+05:30") <= new Date()) {
      form.elements.hour.setCustomValidity(
        "Please choose a future time in Bengaluru.",
      );
      form.reportValidity();
      return;
    }
    window.open(
      wa(
        `${d.occasion || "a table"} for ${d.other || d.party} on ${d.day} at ${d.hour} IST. Seating preference — ${d.seat}. Please confirm availability for ${d.guest}`,
      ),
      "_blank",
      "noopener",
    );
  }
  return (
    <form
      className="reservation grid gap-[15px]"
      onSubmit={submit}
      onInput={(e) => e.currentTarget.elements.hour.setCustomValidity("")}
    >
      <div>
        <small>Teera · Yelahanka</small>
        <h2>Book a table.</h2>
        <p>
          Tell us your preferences. Our team will confirm availability on
          WhatsApp.
        </p>
      </div>
      <fieldset>
        <legend>Guests</legend>
        {[1, 2, 3, 4, 5, 6, 8].map((n) => (
          <label key={n}>
            <input
              type="radio"
              name="party"
              value={n}
              checked={party === n}
              onChange={() => {
                setParty(n);
                setOther("");
              }}
            />
            <span>{n}</span>
          </label>
        ))}
        <input
          type="number"
          name="other"
          min="1"
          placeholder="Other"
          aria-label="Other guest count"
          value={other}
          required={!party}
          onChange={(e) => {
            setParty(null);
            setOther(e.target.value);
          }}
        />
      </fieldset>
      <div className="pair flex gap-3">
        <label>
          Date
          <input
            type="date"
            name="day"
            min={today}
            defaultValue={today}
            required
          />
        </label>
        <label>
          Preferred time
          <input name="hour" type="time" required />
        </label>
      </div>
      <fieldset>
        <legend>Seating</legend>
        {Object.entries(seats).map(([name, photo]) => (
          <label key={name}>
            <input
              type="radio"
              name="seat"
              value={name}
              defaultChecked={name === seat}
            />
            <span
              style={{
                backgroundImage:
                  "linear-gradient(transparent,#150d09ed),url(/media/" +
                  photo +
                  ".jpg)",
              }}
            >
              {name}
            </span>
          </label>
        ))}
      </fieldset>
      <div className="pair flex gap-3">
        <label>
          Your name
          <input
            name="guest"
            autoComplete="given-name"
            required
            maxLength={55}
          />
        </label>
        <label>
          Occasion
          <input name="occasion" defaultValue={occasion} maxLength={80} />
        </label>
      </div>
      <button className="gold">Continue on WhatsApp</button>
    </form>
  );
}
