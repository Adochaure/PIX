import { Icon } from "./icon-library";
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
    icon: "github" as const,
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    icon: "Pintrest" as const,
  },
  {
    label: "NPM",
    href: "https://www.npmjs.com",
    icon: "npm" as const,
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
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[color:var(--app-border)] text-black/80 transition-colors rounded-full hover:border-black hover:text-black"
                  >
                    <Icon
                      name={link.icon}
                      className="flex h-9 w-9 items-center justify-center [&_svg]:h-full [&_svg]:w-full"
                    />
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
