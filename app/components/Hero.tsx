import { iconRegistry } from "pix-icons-lib";
import CopyButton from "./CopyButton";

export default function Hero() {
  return (
    <section className="pix-hero relative isolate flex flex-col items-center overflow-hidden px-4 text-center">
      <h1 className="relative text-hero text-[var(--ink)]">
      Pixel icon library
      </h1>
      <p className="relative mt-3 max-w-[42ch] text-balance text-lead text-black/70">
        Explore {iconRegistry.length} icons for React. Copy code or download SVG and PNG files.
      </p>
      <CopyButton iconFeedback text="npm install pix-icons-lib" label="Copy install command"
        className="mt-6 flex min-h-12 w-fit items-center justify-center gap-2 bg-[var(--ink)] px-2 font-mono text-[13px] text-white shadow-[4px_4px_0_var(--accent)] sm:px-5 sm:text-base">
        <span className="text-[var(--accent)]">$</span> npm i pix-icons-lib
      </CopyButton>
    </section>
  );
}
