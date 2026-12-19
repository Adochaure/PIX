import type { Metadata } from "next";
import { getImageProps } from "next/image";
import { GeistPixelSquare } from "geist/font/pixel";
import { GeistSans } from "geist/font/sans";
import InteractiveMain from "./components/InteractiveMain";
import "./globals.css";

const { props: favicon } = getImageProps({
  src: "/favicon.png",
  alt: "",
  width: 32,
  height: 32,
});

const previewImage = {
  url: "/preview_banner.png",
  width: 1200,
  height: 630,
  alt: "PIX pixel icon library",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pixicons.xyz"),
  icons: { icon: favicon.src },
  openGraph: {
    siteName: "PIX",
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [previewImage],
  },
  title: "PIX | Pixel icon library",
  description: "Browse pixel icons, preview motion and color variants, and copy React code or download SVG and PNG files.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistPixelSquare.variable}`}>
      <body id="top" className="font-sans text-base leading-relaxed">
        <InteractiveMain>{children}</InteractiveMain>
      </body>
    </html>
  );
}
