export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-10 text-center text-[#333333]">
      <h1 className="text-4xl font-bold md:text-6xl">
        PIX - pixel icons library
      </h1>
      <p className="mt-4 w-full   text-balance text-lg leading-8 text-[#333333] sm:max-w-2xl sm:px-0 md:max-w-3xl">
        A pixel-perfect library of 16×16 and 24×24 icons, built for your next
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
