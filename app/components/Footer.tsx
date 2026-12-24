import Image from "next/image";
import { logo } from "../site";
import { Icon } from "pix-icons-lib";
import Link from "next/link";

const socialLinks = [
  { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/adochaure1", icon: "buy-me-a-coffee" as const },
  { label: "npm", href: "https://www.npmjs.com/package/pix-icons-lib", icon: "npm-square" as const },
  { label: "Star repo on GitHub", href: "https://github.com/Adochaure/PIX", icon: "github" as const },
];

const boxClass = "grid size-16 shrink-0 place-items-center border-r border-[var(--app-border)] transition-colors hover:bg-[var(--accent)] focus-visible:bg-[var(--accent)] lg:size-20";

export function UsefulShelfBadge() {
  return (
    <a
      href="https://usefulshelf.co/?utm_source=pixicons.xyz&utm_medium=referral&utm_campaign=badge&utm_content=lime"
      target="_blank"
      rel="nofollow noopener"
    >
      <Image
        unoptimized
        src="https://usefulshelf.co/badge/usefulshelf.svg?theme=lime"
        alt="Featured on UsefulShelf"
        width={248}
        height={66}
      />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="mt-auto border-t-1 border-[var(--app-border)] bg-[var(--app-bg)] font-display text-black">
      <div className="flex justify-center border-b border-[var(--app-border)] py-3">
        <UsefulShelfBadge />
      </div>
      <div className="flex flex-wrap items-stretch justify-center border-b border-[var(--app-border)] lg:flex-nowrap lg:justify-start">
        <Link href="/" aria-label="PIX home" className={`${boxClass} relative footer-logo`}>
          <Image unoptimized src={logo} alt="" fill className="object-cover" />
        </Link>
        {socialLinks.map(({ label, href, icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className={boxClass}>
            <Icon name={icon} animated={false} className="size-11 lg:size-10" />
          </a>
        ))}
        <div className="order-2 flex basis-full justify-center border-t border-[var(--app-border)] lg:order-none lg:mx-0 lg:min-w-0 lg:flex-1 lg:basis-auto lg:border-0">
          <div className="flex w-full flex-col border-x border-[var(--app-border)] bg-[var(--accent)] text-center">
            <a href="mailto:adityachaure6868@gmail.com" className="flex min-h-12 items-center justify-center gap-2 border-b border-[var(--app-border)] bg-[#e8f8d2] px-3 text-sm hover:underline lg:min-h-10 lg:text-base">
              Have a query or want more icons? Email me
              <span className="inline-flex animate-bounce"><Icon name="arrow-up-right" animated={false} className="size-4" /></span>
            </a>
            <p className="flex min-h-12 items-center justify-center gap-2 px-3 py-2 text-xs lg:text-sm">
              Made by Aditya Chaure aka Ado <Icon name="planet-earth" animated={false} className="size-4 shrink-0" />
            </p>
          </div>
        </div>
        <nav aria-label="Footer links" className="order-1 flex max-w-full shrink-0 justify-center max-lg:basis-full max-lg:[&>*]:w-[min(4rem,16.666vw)] lg:order-none">
          <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center border border-r-0 border-[var(--app-border)] lg:hidden"><Icon name="planet-neptune" animated={false} className="size-6" /></span>
          <Link href="/docs#license" className={`${boxClass} border-l text-xs max-[360px]:text-[11px] lg:text-sm`}>License</Link>
          <Link href="/docs" className={`${boxClass} border-l-0 border-t lg:border-t-0 text-xs lg:text-sm`}>Docs</Link>
          <Link href="/docs#rights" className={`${boxClass} border-l-0 border-t lg:border-t-0 text-xs lg:text-sm`}>Rights</Link>
          <a href="#top" aria-label="Back to top" title="Back to top" className="grid size-16 shrink-0 place-items-center border border-l-0 border-[var(--app-border)] bg-[var(--accent)] transition-colors hover:bg-[var(--accent)] focus-visible:bg-[var(--accent)] lg:size-20">
          <Icon name="arrow-up" animated={false} className="size-6" />
          </a>
          <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center border border-l-0 border-[var(--app-border)] lg:hidden"><Icon name="planet-mars" animated={false} className="size-6" /></span>
        </nav>
      </div>
      
    </footer>
  );
}
