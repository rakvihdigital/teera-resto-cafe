import { useState } from "react";
import { highlights, money, wa } from "../lib/menu";
function Plate({ i }) {
  return (
    <i
      className="plate"
      style={{
        backgroundPosition: (i % 3) * 50 + "% " + Math.floor(i / 3) * 100 + "%",
      }}
    />
  );
}
export default function Table() {
  const [selected, setSelected] = useState([1, 2, 3]);
  function toggle(i) {
    setSelected((prev) =>
      prev.includes(i) ? prev.filter((k) => k !== i) : [...prev, i],
    );
  }
  const list = selected.map((i) => highlights[i]);
  const subject =
    "a table by the lake" +
    (list.length
      ? " and these dishes — " + list.map((item) => item.name).join(", ")
      : "");
  return (
    <section
      className="feature text-center scroll-mt-[75px] py-[30px] min-[760px]:py-[3.5vw]"
      id="tables"
    >
      <small>01　/　Share your favourites</small>
      <h2>Set your own table</h2>
      <div className="setting grid items-center text-left gap-[26px] min-[760px]:grid-cols-2 min-[981px]:grid-cols-[1.3fr_1fr_0.85fr] min-[981px]:gap-[3%]">
        <div id="tray">
          {selected.map((i, n) => (
            <button
              key={i}
              style={{ "--angle": (n * 360) / list.length + "deg" }}
              aria-label={"Remove " + highlights[i].name}
              onClick={() => toggle(i)}
            >
              <Plate i={i} />
            </button>
          ))}
        </div>
        <div id="choices">
          {highlights.map((d, i) => (
            <button
              key={d.name}
              aria-pressed={selected.includes(i)}
              onClick={() => toggle(i)}
            >
              <Plate i={i} />
              {d.name}
              <b>{money(d.price)}</b>
              <span>{selected.includes(i) ? "−" : "+"}</span>
            </button>
          ))}
        </div>
        <div className="slip">
          <h3>Your table</h3>
          <div id="selection" aria-live="polite">
            {list.map((d) => (
              <p key={d.name}>
                {d.name}
                <b>{money(d.price)}</b>
              </p>
            ))}
            {list.length ? (
              <>
                <p>
                  Subtotal{" "}
                  <b>{money(list.reduce((total, d) => total + d.price, 0))}</b>
                </p>
                <p>Taxes extra</p>
              </>
            ) : (
              <p>Choose a dish to add it here.</p>
            )}
          </div>
          <a
            id="tableAsk"
            href={wa(subject)}
            className="gold"
            target="_blank"
            rel="noopener"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
