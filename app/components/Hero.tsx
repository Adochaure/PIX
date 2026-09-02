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
       <div className="w-full border border-[color:var(--app-border)] bg-white p-1">
  <div className="relative px-1">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className="pointer-events-none absolute left-4 top-1/2 h-8 w-8 -translate-y-1/2"
      aria-hidden="true"
    >
      <rect x="6" y="3" width="1" height="1" fill="#000000" />
      <rect x="7" y="3" width="1" height="1" fill="#000000" />
      <rect x="8" y="3" width="1" height="1" fill="#000000" />
      <rect x="4" y="4" width="1" height="1" fill="#808080" />
      <rect x="5" y="4" width="1" height="1" fill="#000000" />
      <rect x="6" y="4" width="1" height="1" fill="#808080" />
      <rect x="8" y="4" width="1" height="1" fill="#808080" />
      <rect x="9" y="4" width="1" height="1" fill="#000000" />
      <rect x="10" y="4" width="1" height="1" fill="#808080" />

      <rect x="4" y="5" width="1" height="1" fill="#000000" />
      <rect x="10" y="5" width="1" height="1" fill="#000000" />

      <rect x="3" y="6" width="1" height="1" fill="#000000" />
      <rect x="4" y="6" width="1" height="1" fill="#808080" />
      <rect x="10" y="6" width="1" height="1" fill="#808080" />
      <rect x="11" y="6" width="1" height="1" fill="#000000" />

      <rect x="3" y="7" width="1" height="1" fill="#000000" />
      <rect x="11" y="7" width="1" height="1" fill="#000000" />

      <rect x="3" y="8" width="1" height="1" fill="#000000" />
      <rect x="4" y="8" width="1" height="1" fill="#808080" />
      <rect x="10" y="8" width="1" height="1" fill="#808080" />
      <rect x="11" y="8" width="1" height="1" fill="#000000" />

      <rect x="4" y="9" width="1" height="1" fill="#000000" />
      <rect x="10" y="9" width="1" height="1" fill="#000000" />

      <rect x="4" y="10" width="1" height="1" fill="#808080" />
      <rect x="5" y="10" width="1" height="1" fill="#000000" />
      <rect x="6" y="10" width="1" height="1" fill="#808080" />
      <rect x="8" y="10" width="1" height="1" fill="#808080" />
      <rect x="9" y="10" width="1" height="1" fill="#000000" />
      <rect x="10" y="10" width="1" height="1" fill="#808080" />
      <rect x="11" y="10" width="1" height="1" fill="#000000" />

      <rect x="6" y="11" width="1" height="1" fill="#000000" />
      <rect x="7" y="11" width="1" height="1" fill="#000000" />
      <rect x="8" y="11" width="1" height="1" fill="#000000" />
      <rect x="10" y="11" width="1" height="1" fill="#000000" />
      <rect x="11" y="11" width="1" height="1" fill="#808080" />
      <rect x="12" y="11" width="1" height="1" fill="#000000" />

      <rect x="11" y="12" width="1" height="1" fill="#000000" />
      <rect x="12" y="12" width="1" height="1" fill="#808080" />
      <rect x="13" y="12" width="1" height="1" fill="#000000" />

      <rect x="12" y="13" width="1" height="1" fill="#000000" />
      <rect x="13" y="13" width="1" height="1" fill="#808080" />
    </svg>

    <input
      type="search"
      placeholder="Search pixelated icons..."
      className="min-h-14 w-full border border-[color:var(--app-border)] bg-white py-3 pl-12 pr-4 text-left text-base text-black outline-none placeholder:text-black/40 focus:border-black sm:min-h-12 sm:py-2.5"
    />
  </div>
</div>
        <button
          type="submit"
          className="min-h-14  border border-[color:var(--app-border)] bg-[#333333] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-black/90 sm:min-h-12 sm:py-2.5"
        >
          Search
        </button>
      </form>
    </div>
  );
}
