import type { Metadata } from "next";
import { getImageProps } from "next/image";
import { GeistPixelSquare } from "geist/font/pixel";
import { GeistSans } from "geist/font/sans";
import InteractiveMain from "./components/InteractiveMain";
import { Analytics } from "@vercel/analytics/next"
import { origin } from "./site";
import "./globals.css";

const { props: favicon } = getImageProps({
  src: "/favicon.png",
  alt: "",
  width: 32,
  height: 32,
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  icons: { icon: favicon.src },
  applicationName: "PIX",
  authors: [{ name: "Aditya Chaure" }],
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistPixelSquare.variable}`}>
      <head>
        <link rel="describedby" href="/llms.txt" type="text/plain" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6070313408200403"
          crossOrigin="anonymous"
        />
      </head>
      <body id="top" className="font-sans text-base leading-relaxed">
        <InteractiveMain>{children}</InteractiveMain>
        <Analytics />
      </body>
    </html>
  );
}
