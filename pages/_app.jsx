import { BookingProvider } from "../components/Reservation";
import "../styles/globals.css";
import "../styles/site.css";
import "../styles/lake.css";
import "../styles/journey.css";
import Head from "next/head";
import { useEffect } from "react";
import { Header, Footer, routes } from "../components/Layout";

export default function Teera({ Component, pageProps, router }) {
  const route = router.pathname;
  // Native page links give each WebGL scene a fresh document and release its resources on navigation.
  useEffect(() => {
    import("../scenes/motion").then(() => {
      if (route === "/") return import("../scenes/home");
    });
  }, [route]);
  return (
    <BookingProvider>
      <Head>
        <title>
          {(routes[route] || "Teera") +
            " · Teera Resto Café · Lake Side Heaven"}
        </title>
      </Head>
      <Header route={route} />
      <main>
        <Component {...pageProps} />
      </main>
      <Footer route={route} />
      <dialog id="siteDialog">
        <button id="close" aria-label="Close">
          ×
        </button>
        <article />
      </dialog>
    </BookingProvider>
  );
}
