import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

type Props = { title: string; description: string; path: string; children: ReactNode };

export default function InfoPage({ title, description, path, children }: Props) {
  return (
    <>
      <Navbar path={path} />
      <article>
        <header className="border-b border-[var(--app-border)] bg-[#e8f8d2] px-5 py-10">
          <div className="mx-auto max-w-2xl">
            <h1 className="font-display text-4xl sm:text-5xl">{title}</h1>
            <p className="mt-4">{description}</p>
          </div>
        </header>
        <div className="px-5 py-10">
          <div className="mx-auto max-w-2xl space-y-4 break-words leading-7 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2:not(:first-child)]:pt-5">
            {children}
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
