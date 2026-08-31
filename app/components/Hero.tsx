export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center text-[#333333] md:py-16">
      <img
        src="https://ik.imagekit.io/adochaure/2.png"
        alt="PIX"
        className="pixel-rotate mb-6 h-48 w-48 rounded-full border-l border-r border-[color:var(--app-border)] object-contain md:h-56 md:w-56"
      />
      <h1 className="text-4xl font-bold md:text-6xl">
        PIX - pixel icons library
      </h1>
      <p className="mt-4 w-full text-balance text-lg leading-8 text-[#333333] sm:max-w-2xl sm:px-0 md:max-w-3xl">
        A pixel-perfect library of 16x16 and 24x24 icons, built for your next
        web, app, or product. Customize, animate, and export as GIFs.
      </p>

      <form className="mt-8 flex w-full max-w-xl flex-col gap-3 px-2 sm:flex-row sm:px-0">
        <input
          type="search"
          placeholder="Search pixelated icons..."
          className="min-h-14 flex-1 border border-[color:var(--app-border)] bg-white px-4 py-3 text-left text-base text-black outline-none placeholder:text-black/40 focus:border-black sm:min-h-12 sm:py-2.5"
        />
        <button
          type="submit"
          className="min-h-14 border border-[color:var(--app-border)] bg-[#333333] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-black/90 sm:min-h-12 sm:py-2.5"
        >
          Search
        </button>
      </form>
    </div>
  );
}
