import { Html, Head, Main, NextScript } from "next/document";
export default function Document(props) {
  const route = props.__NEXT_DATA__.page;
  return (
    <Html lang="en-IN">
      <Head>
        <link rel="icon" href="/assets/teera.jpg" />
      </Head>
      <body className={route.slice(1) || "index"}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
