import { BookingLink } from "./Reservation";
export function Hero() {
  return (
    <section id="home">
      <div id="heroStage">
        <div className="canopy" aria-hidden="true"></div>
        <div id="wheel">
          <div id="ring"></div>
          <div id="hub" aria-hidden="true"></div>
          <div className="glaze" aria-hidden="true"></div>
        </div>
        <div id="intro">
          <div className="brand">
            <strong>✳</strong>Teera Resto Café · Lake Side Heaven
          </div>
          <small id="count"></small>
          <h1></h1>
          <p id="desc"></p>
          <div className="row">
            <span id="price"></span>
            <button id="view">View the dish</button>
          </div>
          <div id="controls" className="row">
            <button aria-label="Previous dish">Prev</button>
            <div id="marks"></div>
            <button aria-label="Next dish">Next</button>
          </div>
          <small className="hint">
            ◯　 Drag the table · Tap a dish for details
          </small>
        </div>
        <a id="status" href="#menu">
          Full menu
        </a>
        <a className="explore" href="#brew">
          Explore the coffee studio
        </a>
      </div>
    </section>
  );
}
export function Lakeside() {
  return (
    <section className="cinema relative grid items-end overflow-hidden text-white">
      <video
        autoPlay
        disablePictureInPicture
        disableRemotePlayback
        muted
        loop
        playsInline
        preload="none"
        poster="/media/hero-lake.jpg"
      >
        <source media="(max-width:650px)" src="/media/hero-phone.mp4" />
        <source src="/media/hero-lake.mp4" />
      </video>
      <div>
        <small>Our cafe · Yelahanka</small>
        <h2>
          Where the lake
          <br />
          <em>meets your table.</em>
        </h2>
        <a className="gold" href="/our-cafe/">
          Our cafe
        </a>
      </div>
    </section>
  );
}
export function Seating() {
  return (
    <div className="diningTrack">
      {" "}
      <section className="feature px-[5%] py-[30px] min-[760px]:px-[6%] min-[760px]:py-[3.5vw] text-center scroll-mt-[75px] seats">
        <small>Choose your corner</small>
        <h2>Dining at Teera</h2>
        <div className="strips flex gap-3">
          <BookingLink
            subject="lakeside tables availability"
            style={{ backgroundImage: "url(/media/deck.jpg)" }}
          >
            <span>Lakeside tables</span>
          </BookingLink>
          <BookingLink
            subject="indoor lounge availability"
            style={{ backgroundImage: "url(/media/lounge.jpg)" }}
          >
            <span>Indoor lounge</span>
          </BookingLink>
          <BookingLink
            subject="lantern courtyard availability"
            style={{ backgroundImage: "url(/media/lanterns.jpg)" }}
          >
            <span>Lantern courtyard</span>
          </BookingLink>
          <BookingLink
            subject="booth seating availability"
            style={{ backgroundImage: "url(/media/booth.jpg)" }}
          >
            <span>Booth seating</span>
          </BookingLink>
          <BookingLink
            subject="board games availability"
            style={{ backgroundImage: "url(/media/games.jpg)" }}
          >
            <span>Board games</span>
          </BookingLink>
        </div>
      </section>
    </div>
  );
}
export function MenuBook() {
  return (
    <section id="menu" aria-label="Menu book">
      <div className="reader flex flex-col items-center justify-center">
        <small>—　The menu　—</small>
        <h2>
          Open the <em>book</em>
        </h2>
        <div className="binding">
          <div id="leaves"></div>
          <div id="hinge">
            <button id="cover">
              <svg viewBox="178 158 660 708" aria-hidden="true">
                <use href="/brand.svg#sun" fill="#f0e5c6" data-part="sun"></use>
                <use
                  href="/brand.svg#gold"
                  fill="#d0a252"
                  data-part="gold"
                ></use>
                <use
                  href="/brand.svg#lake"
                  fill="#a2c1be"
                  data-part="lake"
                ></use>
                <use href="/brand.svg#ink" fill="#fff4dc" data-part="ink"></use>
                <use
                  href="/brand.svg#teera"
                  fill="#ecd238"
                  data-part="teera"
                ></use>
                <use
                  href="/brand.svg#resto"
                  fill="#ecd238"
                  data-part="resto"
                ></use>
                <use href="/brand.svg#tag" fill="#f0b45a" data-part="tag"></use>
              </svg>
              <strong>The Menu</strong>
              <small>Scroll to open</small>
            </button>

            <div id="foreword">
              <img src="/media/table-spread.jpg" alt="A table at Teera" />
              <small>ತೀರ　 /　 Bengaluru</small>
              <h3>
                Welcome to <em>Teera</em>
              </h3>
              <p>
                Start with a plate of momos. Turn the pages for Goan favourites,
                pasta, coolers and something sweet.
              </p>
              <a href="/menu/">Search the full menu</a>
            </div>
          </div>
        </div>
        <div className="readerBar">
          <button aria-label="Previous spread">Prev</button>
          <div id="tabs"></div>
          <button aria-label="Next spread">Next</button>
        </div>
        <small id="leafCount" aria-live="polite"></small>
      </div>
    </section>
  );
}
export function Coffee() {
  return (
    <section id="brew" aria-label="Coffee studio">
      <div className="brew-stage">
        <div className="brew-theme coffee-theme" aria-hidden="true"></div>
        <div className="brew-theme hazelnut-theme" aria-hidden="true"></div>
        <div className="brew-theme chocolate-theme" aria-hidden="true"></div>
        <div className="brew-copy">
          <small className="roastLabel">Teera coffee studio</small>
          <h2>
            Morning
            <br />
            <em>ritual.</em>
          </h2>
          <div id="blend" aria-label="Choose your drink"></div>
          <p id="profile" aria-live="polite"></p>
          <a id="askCup" className="gold" target="_blank" rel="noopener">
            Ask on WhatsApp
          </a>
          <a id="toMenu" href="#menu">
            Full menu
          </a>
        </div>
        <div id="studio">
          <div className="sun-disc">
            <svg viewBox="0 0 300 300" aria-hidden="true">
              <defs>
                <path
                  id="studioCircle"
                  d="M150 150m-140 0a140 140 0 1 1 280 0a140 140 0 1 1 -280 0"
                />
              </defs>
              <text>
                <textPath href="#studioCircle" textLength="878">
                  TEERA RESTO CAFÉ　 ✦　 MORNING RITUAL　 ✦　 YELAHANKA　 ✦　
                  LAKE SIDE HEAVEN　 ✦　{" "}
                </textPath>
              </text>
            </svg>
          </div>
          <div className="cup-preview">
            <i></i>
          </div>
        </div>
        <div className="studio-nav">
          <button aria-label="Rotate left">Left</button>
          <small>Drag to turn　·　Scroll to pour</small>
          <button aria-label="Rotate right">Right</button>
        </div>
      </div>
    </section>
  );
}
export function Coolers() {
  return (
    <section id="cocktails">
      <div className="pin">
        <svg id="wave" viewBox="0 0 1600 120" preserveAspectRatio="none">
          <path id="curve" fill="none" stroke="#252224" strokeWidth="70" />
          <text dy="10">
            <textPath href="#curve" id="words"></textPath>
          </text>
        </svg>
        <h2>
          <span id="typing"></span>
          <br />
          By the lake.
        </h2>
        <div id="track"></div>
        <small id="progress"></small>
      </div>
    </section>
  );
}
export function Gallery() {
  return (
    <section className="feature px-[5%] py-[30px] min-[760px]:px-[6%] min-[760px]:py-[3.5vw] text-center scroll-mt-[75px] gallery">
      <small>Life by the lake</small>
      <h2>
        Moments <em>from Teera</em>
      </h2>
      <div className="mosaic grid grid-cols-2 min-[760px]:grid-cols-3 gap-[10px] min-[760px]:gap-[18px] mb-8"></div>
      <div className="snapTabs" />
      <a className="gold" href="/gallery/">
        See the full gallery
      </a>
    </section>
  );
}
export function Events() {
  return (
    <section className="feature px-[5%] py-[30px] min-[760px]:px-[6%] min-[760px]:py-[3.5vw] text-center scroll-mt-[75px] events">
      <small>
        Plan a gathering <i aria-hidden="true">✦</i> WhatsApp enquiries
      </small>
      <h2>
        Every night <em>has a mood.</em>
      </h2>
      <div className="cards grid grid-cols-2 min-[981px]:grid-cols-4 gap-[10px] min-[760px]:gap-[18px]">
        <BookingLink subject="birthdays at Teera">
          <img loading="lazy" src="/media/lanterns.jpg" alt="" />
          <span>Birthdays</span>
        </BookingLink>
        <BookingLink subject="anniversaries at Teera">
          <img loading="lazy" src="/media/booth.jpg" alt="" />
          <span>Anniversaries</span>
        </BookingLink>
        <BookingLink subject="team lunches at Teera">
          <img loading="lazy" src="/media/feast.jpg" alt="" />
          <span>Team lunches</span>
        </BookingLink>
        <BookingLink subject="private gatherings at Teera">
          <img loading="lazy" src="/media/lounge.jpg" alt="" />
          <span>Private gatherings</span>
        </BookingLink>
      </div>
    </section>
  );
}
export function Kitchen() {
  return (
    <section id="stations">
      <div className="ribbon">
        Teera ✦ <i>Lakeside Café</i> ✦ Teera ✦<i>Lakeside Café</i> ✦ Teera ✦
      </div>
      <div id="wipe">
        <video
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          muted
          loop
          playsInline
          preload="none"
          poster="/media/pasta-clip.jpg"
          src="/media/pasta-clip.mp4"
        ></video>
        <video
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          muted
          loop
          playsInline
          preload="none"
          poster="/media/flame.jpg"
          src="/media/hero-kitchen.mp4"
        ></video>
        <div>
          <small>Behind the scenes</small>
          <h2>The Teera kitchen.</h2>
          <small>Drag to compare</small>
        </div>
        <strong>In the pan</strong>
        <strong>On the plate</strong>
        <span>Ⅱ</span>
        <input
          aria-label="Compare cooking and plating"
          type="range"
          min="0"
          max="100"
          defaultValue="50"
        />
      </div>
      <div className="ribbon">
        Made at Teera ✦ <i>By the lake</i> ✦ Made at Teera ✦<i>By the lake</i> ✦
      </div>
    </section>
  );
}
export { default as Visit } from "./Visit";
export function CafeIntro() {
  return (
    <section className="cinema relative grid items-end overflow-hidden text-white">
      <video
        autoPlay
        disablePictureInPicture
        disableRemotePlayback
        muted
        loop
        playsInline
        preload="none"
        poster="/media/hero-lake.jpg"
      >
        <source media="(max-width:650px)" src="/media/hero-phone.mp4" />
        <source src="/media/hero-lake.mp4" />
      </video>
      <div>
        <small>Our cafe · Yelahanka</small>
        <h2>
          Where the lake
          <br />
          <em>meets your table.</em>
        </h2>
        <a className="gold" href="#tables">
          Set your table
        </a>
      </div>
    </section>
  );
}
export function KitchenFilm() {
  return (
    <section className="kitchenFilm">
      <video
        autoPlay
        disablePictureInPicture
        disableRemotePlayback
        muted
        loop
        playsInline
        preload="none"
        poster="/media/hero-kitchen.jpg"
      >
        <source src="/media/hero-kitchen.mp4" />
      </video>
      <div>
        <small>Behind the scenes　 ✦　 Teera</small>
        <h2>
          From the pan <em>to your table.</em>
        </h2>
        <p>
          The sizzle of Chicken 65, the crunch of fried momos, a glaze of honey
          and chilli on wings. Pick a few plates to share by the lake.
        </p>
        <a className="gold" href="/menu/">
          Explore the menu
        </a>
      </div>
    </section>
  );
}
export function Evening() {
  return (
    <section className="cinema relative grid items-end overflow-hidden text-white">
      <video
        autoPlay
        disablePictureInPicture
        disableRemotePlayback
        muted
        loop
        playsInline
        preload="none"
        poster="/media/hero-evening.jpg"
      >
        <source src="/media/hero-evening.mp4" />
      </video>
      <div>
        <small>Celebrations at Teera</small>
        <h2>Under the lanterns.</h2>
        <BookingLink className="gold" subject="a celebration by the lake">
          Enquire on WhatsApp
        </BookingLink>
      </div>
    </section>
  );
}
export function Stories() {
  return (
    <section className="feature px-[5%] py-[30px] min-[760px]:px-[6%] min-[760px]:py-[3.5vw] text-center scroll-mt-[75px] stories">
      <small>From the kitchen</small>
      <h2>At the pass</h2>
      <div className="clips flex gap-3">
        <video
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          muted
          playsInline
          loop
          preload="none"
          aria-label="slice"
          poster="/media/slice.jpg"
          src="/media/slice.mp4"
        ></video>
        <video
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          muted
          playsInline
          loop
          preload="none"
          aria-label="penne"
          poster="/media/penne.jpg"
          src="/media/penne.mp4"
        ></video>
        <video
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          muted
          playsInline
          loop
          preload="none"
          aria-label="cooler"
          poster="/media/cooler.jpg"
          src="/media/cooler.mp4"
        ></video>
        <video
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          muted
          playsInline
          loop
          preload="none"
          aria-label="pasta-clip"
          poster="/media/pasta-clip.jpg"
          src="/media/pasta-clip.mp4"
        ></video>
        <video
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          muted
          playsInline
          loop
          preload="none"
          aria-label="sundae-clip"
          poster="/media/sundae-clip.jpg"
          src="/media/sundae-clip.mp4"
        ></video>
      </div>
    </section>
  );
}
