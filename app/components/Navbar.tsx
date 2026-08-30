const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--app-border)] bg-[#fafaf0] pt-2">
      <div className="grid grid-cols-[auto_1fr_auto] items-stretch border-t border-[color:var(--app-border)] bg-transparent pl-2 pr-2 md:pl-6 md:pr-6">
        <img
          src="https://ik.imagekit.io/adochaure/1.png"
          alt="PIX"
          className="h-auto w-16 border-r border-l border-[color:var(--app-border)] object-contain"
        />

        <h4 className="flex items-center justify-center text-3xl font-bold text-black">
          PIX.
        </h4>

        <nav className="flex min-w-0 items-center justify-end gap-6">
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-black/70 transition-colors hover:text-black"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="/contact"
            className="inline-flex h-10 items-center justify-center border-l border-r border-[color:var(--app-border)] bg-[#333333] px-4 text-md font-bold text-white transition-colors hover:bg-black hover:text-white"
          >
            Menu
          </a>
        </nav>
      </div>
    </header>
  );
}
