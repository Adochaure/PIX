import type { Metadata } from "next";


import "./globals.css";
import { GeistPixelSquare } from "geist/font/pixel";

export const metadata: Metadata = {
  title: "PIX",
  description: "A clean Next.js application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={GeistPixelSquare.className}>
      <body>
        <main className="mx-auto flex min-h-screen max-w-6xl flex-col bg-[#fafaf0] text-black md:border-x border-[color:var(--app-border)]">
          {children}
        </main>
      </body>
    </html>
  );
}
