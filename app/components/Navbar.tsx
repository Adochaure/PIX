import Image from "next/image";
import { logo } from "../site";
import Link from "next/link";
import { Icon } from "pix-icons-lib";

const socialLinks = [
  { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/adochaure1", icon: "buy-me-a-coffee" as const },
];

// Verified via GitHub CLI while PIX was private. Anonymous requests return 404.
const lastVerifiedStars = 1;

async function getStarCount(): Promise<number> {
  const token = process.env.PIX_GITHUB_TOKEN;
  try {
    const response = await fetch("https://api.github.com/repos/Adochaure/PIX", {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return lastVerifiedStars;
    const { stargazers_count } = await response.json();
    return Number.isSafeInteger(stargazers_count) ? stargazers_count : lastVerifiedStars;
  } catch {
    return lastVerifiedStars;
  }
}

export default async function Navbar({ path = "/" }: { path?: string }) {
  const stars = await getStarCount();
  const label = `Star PIX on GitHub (${stars} ${stars === 1 ? "star" : "stars"})`;
  const count = new Intl.NumberFormat("en", { notation: "compact" }).format(stars);
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--app-border)] bg-[var(--app-bg)]/85 backdrop-blur-md sm:bg-[var(--app-bg)] sm:backdrop-blur-none">
      <nav className="grid min-h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 px-2 sm:px-4 md:px-7" aria-label="Main">
        <Link href="/" className="flex w-fit items-center gap-1 font-display sm:gap-2 text-3xl leading-none" aria-label="PIX home">
          <Image unoptimized
            src={logo}
            alt=""
            width={48}
            height={48}
            className="size-10 border border-[var(--app-border)] object-contain sm:size-12"
          />
          <span className="hidden min-[375px]:inline">PIX</span>
        </Link>
        <div className="flex gap-2 text-control font-medium sm:gap-6">
          {[["/", "Icons"], ["/docs", "Docs"], ["/docs#license", "License"]].map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className={`border-b-2 border-transparent py-1 text-black/65 hover:text-black aria-[current=page]:border-black aria-[current=page]:text-black ${href === "/docs#license" ? "hidden lg:block" : ""}`}>
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center justify-self-end gap-0.5 sm:gap-1">
          {socialLinks.map(({ label, href, icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
              aria-label={label} title={label}
              className="hidden size-8 items-center justify-center hover:bg-[var(--accent)] focus-visible:bg-[var(--accent)] lg:flex">
              <Icon name={icon} animated={false} className="size-6 sm:size-5" />
            </a>
          ))}
          <a href="https://www.npmjs.com/package/pix-icons-lib" target="_blank" rel="noreferrer"
            aria-label="npm"
            className="flex size-9 items-center justify-center hover:bg-[var(--accent)] focus-visible:bg-[var(--accent)] sm:size-8">
            <Icon name="npm-square" animated={false} className="size-6 sm:size-5" />
          </a>
          <a href="https://github.com/Adochaure/PIX" target="_blank" rel="noreferrer"
            aria-label={label} title={label}
            className="group grid h-9 grid-flow-col items-center gap-1 border-2 border-[var(--ink)] bg-white px-1 font-display text-sm leading-none shadow-[3px_3px_0_var(--ink)] sm:ml-1 sm:gap-2 sm:px-3 sm:text-base">
            <Icon name="github" animated={false} className="size-5" />
            <span aria-hidden="true" className="h-4 w-px bg-black/25" />
            <span aria-hidden="true" className="grid size-4 motion-safe:transition-transform motion-safe:group-hover:rotate-12 motion-safe:group-hover:scale-110">
              <Icon name="star" variant="outline" animated={false} className="col-start-1 row-start-1 size-4 motion-safe:transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0" />
              <Icon name="star" variant="solid" animated={false} className="col-start-1 row-start-1 size-4 text-[#F5B800] opacity-0 motion-safe:transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
            </span>
            {count}
          </a>
        </div>
      </nav>
    </header>
  );
}
