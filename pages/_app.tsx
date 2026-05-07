import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/next";
export default function App({ Component, pageProps }: AppProps) {
  return <>
    <Head>
      <title>DOL THPT</title>
      <meta name="description" content="DOL THPT là nền tảng học tập THPT với giải SGK, đề thi, practice cá nhân hóa và dashboard song ngữ VI/EN." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="DOL THPT" />
      <meta name="twitter:description" content="Giải SGK, đề thi, practice và dashboard học tập cho học sinh THPT." />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="DOL THPT" />
      <meta property="og:description" content="Giải SGK, đề thi, practice và dashboard học tập cho học sinh THPT." />
    </Head>
    <Component {...pageProps} />
    <Analytics />
  </>;
}
