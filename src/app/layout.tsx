import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ViewTransition } from "react";
import "./globals.css";
import { ButtonWave } from "@/components/ButtonWave";
import { CardLight } from "@/components/CardLight";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE } from "@/lib/site";

// Font files are committed: next/font/google fetches from Google during the build, and a bad response there failed a deploy.
// One neutral sans for reading; a mono for small labels.
const sans = localFont({ src: "./fonts/Geist.woff2", variable: "--font-geist", display: "swap", weight: "400 600" });
const mono = localFont({ src: "./fonts/GeistMono.woff2", variable: "--font-geist-mono", display: "swap", weight: "400 500" });
// Everything large. Its width axis lets each name fill the same wall at the same height (RoomName.tsx).
const display = localFont({ src: "./fonts/Archivo.woff2", variable: "--font-archivo", display: "swap", weight: "100 900", declarations: [{ prop: "font-stretch", value: "62% 125%" }] });
// One italic serif, for the initial inside a seal.
const serif = localFont({ src: "./fonts/InstrumentSerif-Italic.woff2", variable: "--font-serif-face", display: "swap", weight: "400", style: "italic", adjustFontFallback: "Times New Roman" });

const description =
  "Ved S. Chauhan, software engineer and founder of SNOWBROS in Gujarat, India. Research pipelines, native media software, static analysis and the applications real businesses run on, with the thinking left in.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Ved Chauhan · Software engineer", template: "%s · Ved Chauhan" },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: SITE.person, url: SITE.url }],
  creator: SITE.person,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ved Chauhan",
    title: "Ved Chauhan · Software engineer",
    description,
    images: [{ url: "/api/og", width: 1200, height: 630, alt: "Ved Chauhan, software engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Ved Chauhan · Software engineer", description, images: ["/api/og"] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fcfcfa",
};

// Runs before first paint, so a chosen theme and the notes switch never flash.
const boot = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")d.setAttribute("data-theme",t);if(localStorage.getItem("notes")==="on")d.setAttribute("data-notes","on")}catch(e){}var dark=d.getAttribute("data-theme")==="dark"||(!d.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme: dark)").matches);var m=document.querySelector('meta[name="theme-color"]');if(m&&dark)m.setAttribute("content","#0a0a0a")})()`;

// If the image host fails, the picture loads from this domain instead. Pictures further down load right after the page does.
const imageFallback = `addEventListener("error",function(e){var i=e.target,h="https://snowbros-img.pages.dev/ved.snowbros.me";if(i.tagName!=="IMG"||(i.currentSrc||i.src).indexOf(h))return;[...((i.closest("picture")||i).children),i].forEach(function(n){["srcset","src"].forEach(function(a){var v=n.getAttribute(a);if(v)n.setAttribute(a,v.replaceAll(h,""))})})},true);addEventListener("load",function(){document.querySelectorAll("img[loading=lazy]").forEach(function(i){i.loading="eager"})})`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${display.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script dangerouslySetInnerHTML={{ __html: imageFallback }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <ViewTransition default="page">
          <div>
            {children}
            <Footer />
          </div>
        </ViewTransition>
        <ButtonWave />
        <CardLight />
      </body>
    </html>
  );
}
