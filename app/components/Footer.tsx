const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.4.7-4.1-1.4-4.1-1.4-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1 1.6-.7 1.9-1.1.1-.7.4-1.2.7-1.4-2.7-.3-5.5-1.3-5.5-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.2-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.5 5.8.4.3.8 1 .8 2.1v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 .1-2.9l1.5-6.4s-.4-.8-.4-1.9c0-1.8 1-3.2 2.3-3.2 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.8-1 4.4-.3 1.3.7 2.4 2 2.4 2.4 0 4.1-3.1 4.1-6.7 0-2.8-1.9-4.9-5.3-4.9-3.9 0-6.3 2.9-6.3 6.1 0 1.1.3 1.9.8 2.5.2.2.2.3.1.6l-.3 1.2c-.1.4-.4.5-.7.4-2-.8-3-3-3-5.4 0-4.1 3.5-9.1 10.5-9.1 5.6 0 9.3 4 9.3 8.3 0 5.7-3.2 9.9-7.9 9.9-1.6 0-3.1-.9-3.6-2l-1 3.7c-.4 1.3-1.2 2.9-1.8 3.8A10 10 0 1 0 12 2Z" />
      </svg>
    ),
  },
  {
    label: "NPM",
    href: "https://www.npmjs.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M2 8h20v8h-8v2h-4v-2H2V8zm4 2v4h2v-3h1v3h1v-4H6zm6 0v4h2v-2h1v2h1v-4h-4z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--app-border)] bg-[#fafaf0]">
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-row items-start justify-between gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:gap-3">
              <img
                src="https://ik.imagekit.io/adochaure/2.png"
                alt="PIX"
                className="h-28 w-28 shrink-0 border border-[color:var(--app-border)] object-cover sm:h-32 sm:w-32 md:h-44 md:w-44"
              />

              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                  PIX
                </p>
                <p className="mt-2 text-2xl font-bold leading-none text-black sm:text-4xl md:text-5xl">
                  Icon library
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-3">
              <div className="flex flex-col items-end gap-4 text-right">
                {footerLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm font-medium text-black/70 transition-colors hover:text-black"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-3 justify-end">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    className="inline-flex h-10 w-10 items-center justify-center border border-[color:var(--app-border)] text-black/80 transition-colors hover:border-black hover:text-black"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[color:var(--app-border)] pt-4 text-center text-sm text-black/60">
            Made with thought by Ado 👾
          </div>
        </div>
      </div>
    </footer>
  );
}
