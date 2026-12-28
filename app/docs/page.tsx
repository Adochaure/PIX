import { readFileSync } from "node:fs";
import { join } from "node:path";
import { animatedGallery, docs, pageMetadata } from "../site";
import PageSchema from "../components/PageSchema";
import Link from "next/link";
import { Icon } from "pix-icons-lib";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropExamples from "./PropExamples";
import Snippet from "./Snippet";

export const metadata = pageMetadata(docs);

const license = readFileSync(join(process.cwd(), "LICENSE"), "utf8");

const topics = {
  start: "Quick start",
  api: "Props by example",
  gallery: "Find & export icons",
  variants: "Icon styles",
  avatars: "Two-color avatars",
  themes: "Size & themes",
  motion: "Animation",
  types: "Advanced TypeScript",
  help: "Troubleshooting",
  rights: "Brand rights & usage",
  license: "License",
};

const firstIcon = `import { Icon } from "pix-icons-lib";

export default function Example() {
  return <Icon name="heart" />;
}`;

const theme = `.toolbar {
  color: #25351b;
}
.toolbar-icon {
  width: 1.5rem;
  height: 1.5rem;
}
@media (prefers-color-scheme: dark) {
  .toolbar { color: #c0fa76; }
}`;

const examples = [
  { name: "npm-square", variant: "mono" },
  { name: "crown", variant: "outline" },
  { name: "crown", variant: "solid" },
  { name: "npm-square", variant: "color" },
] as const;

function Topic({ id, children }: { id: keyof typeof topics; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-36 space-y-4 border-t border-[var(--app-border)] py-8 lg:scroll-mt-20">
      <h2>{topics[id]}</h2>
      {children}
    </section>
  );
}

export default function DocsPage() {
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <PageSchema page={docs} />
      <Navbar path="/docs" />
      <div className="grid min-w-0 flex-1 items-start lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="Documentation sections" className="sticky top-16 z-20 flex gap-1 overflow-x-auto border-b border-[var(--app-border)] bg-[var(--app-bg)] p-2 lg:max-h-[calc(100dvh-4rem)] lg:flex-col lg:border-b-0 lg:p-4">
          <p className="hidden px-3 py-4 font-display text-xl lg:block">On this page</p>
          {Object.entries(topics).map(([id, label], index) => (
            <a key={id} href={`#${id}`} className="flex shrink-0 items-center gap-2 whitespace-nowrap px-3 py-2.5 text-sm font-medium hover:bg-[var(--accent)] focus-visible:bg-[var(--accent)]">
              <span aria-hidden="true" className="font-mono text-xs text-black/55">{String(index + 1).padStart(2, "0")}</span>
              {label}
            </a>
          ))}
        </nav>
        <article className="min-w-0 text-[0.975rem] leading-relaxed lg:border-l lg:border-[var(--app-border)]">
          <header className="flex items-center justify-between gap-4 bg-[#e8f8d2] px-5 py-8 sm:px-10 sm:py-10">
            <div>
              <p className="mb-2 font-mono text-sm">pix-icons-lib / React</p>
              <h1 className="text-4xl sm:text-5xl">React icon guide</h1>
              <p className="mt-3 max-w-[46ch]">Build your first React icon below. If you just need an image, <a className="underline underline-offset-4" href="#gallery">jump to SVG, PNG and GIF downloads</a>.</p>
              <Link className="pix-action primary mt-5" href="/#gallery">Browse icons <Icon name="arrow-right" animated={false} className="size-5" /></Link>
            </div>
            <div aria-hidden="true" className="hidden grid-cols-2 gap-3 sm:grid">
              {(["crown", "avatar-ember", "emoji-joy", "planet-earth"] as const).map(name => (
                <Icon key={name} name={name} animated={false} className="size-14" />
              ))}
            </div>
          </header>
          <div className="mx-auto max-w-3xl px-4 sm:px-8">
            <Topic id="start">
              <h3 className="font-semibold">1. Install the package</h3>
              <p>Open a terminal in your React project and run this command. PIX supports React 18 and newer.</p>
              <Snippet label="installation command" code="npm install pix-icons-lib" />
              <h3 className="font-semibold">2. Show a heart</h3>
              <p>Try this in a new React component. The preview uses Tailwind. If you use plain CSS, <a className="underline" href="#themes">set the icon’s width and height</a>.</p>
              <div>
                <div className="pix-preview grid h-24 place-items-center border border-[var(--app-border)]">
                  <Icon name="heart" />
                </div>
                <Snippet label="first React component" code={firstIcon} />
              </div>
            </Topic>
            <Topic id="api">
              <p>Props are settings you pass to <code>{'<Icon />'}</code>. Only <code>name</code> is required. Choose a prop below to see what it changes. The code matches the preview on the right.</p>
              <PropExamples />
              <p className="text-sm">Already imported <code>Icon</code>? Paste the example inside your component’s return statement. You only need the import once per file.</p>
            </Topic>
            <Topic id="gallery">
              <p>Try exporting <Link className="underline" href="/icons/emojis">pixel emojis for Discord</Link>, <Link className="underline" href="/collections/pixel-arrows">navigation arrows</Link> or <Link className="underline" href="/collections/pixel-skulls">skull avatars</Link>.</p>
              <ol className="list-decimal space-y-2 pl-5 marker:font-bold">
                <li>Open the <Link href="/#gallery" className="underline">gallery</Link> and press <kbd className="border bg-white px-1.5">/</kbd> to search. Pick a category or use <strong>All styles</strong> to narrow the results.</li>
                <li>Select a tile to open its preview. Choose an available style, adjust the colors, and preview it on a light or dark background.</li>
                <li>Choose <strong>Static</strong> or <strong>Animated</strong> when available, then pick the output you need.</li>
              </ol>
              <dl className="divide-y divide-[var(--app-border)] border border-[var(--app-border)] bg-white">
                {[
                  ["React", "Copy the JSX beside the preview. Import Icon once in your component file."],
                  ["SVG", "Copy the markup for inline use or download the vector file. Animated SVG includes its motion styles."],
                  ["PNG", "Download a still image for slides, mockups, or tools that require a bitmap."],
                  ["GIF", "Download a transparent GIF. Choose Animated for a loop at the selected speed or Static for a single frame. The preview background stays out of the file."],
                ].map(([format, note]) => (
                  <div key={format} className="grid grid-cols-[4rem_1fr] gap-2 p-4">
                    <dt className="font-display text-lg">{format}</dt><dd>{note}</dd>
                  </div>
                ))}
              </dl>
            </Topic>
            <Topic id="variants">
              <p>PIX picks the full-color drawing when available. Otherwise, it uses mono. To choose a style yourself, set <code>variant</code>.</p>
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Mono</strong> uses the base drawing with customizable ink.</li>
                <li><strong>Outline</strong> and <strong>Solid</strong> give you the hollow and filled versions of a paired icon.</li>
                <li><strong>Color</strong> uses the original palette, even if you pass a custom ink color.</li>
              </ul>
              <div>
                <div className="pix-preview grid grid-cols-2 border border-[var(--app-border)] sm:grid-cols-4">
                  {examples.map(sample => (
                    <div className="flex flex-col items-center gap-2 py-4" key={sample.variant}>
                      <Icon {...sample} animated={false} className="size-12" />
                      <code>{sample.variant}</code>
                    </div>
                  ))}
                </div>
                <Snippet label="style examples" code={['<>', ...examples.map(({ name, variant }) =>
                  `  <Icon name="${name}" variant="${variant}" animated={false} />`), '</>'].join("\n")} />
              </div>
              <p>Unavailable styles fall back to the base drawing. The aliases <code>heart-filled</code>, <code>star-filled</code>, and <code>bookmark-filled</code> always select solid.</p>
            </Topic>
            <Topic id="avatars">
              <p>Browse <Link className="underline" href="/icons/avatars">pixel avatars</Link>, <Link className="underline" href="/collections/pixel-animals">animals</Link> and <Link className="underline" href="/collections/pixel-planets">planets</Link>.</p>
              <p>Choose <strong>Mono</strong> for a custom avatar. <code>color</code> controls the outlines and details. <code>faceColor</code> fills the face.</p>
              <Snippet label="two-color avatar" code={'<Icon name="avatar-ember" variant="mono" color="#47288c" faceColor="#ffcd82" className="size-12" />'} />
              <p>To restore the artist’s full palette, select Color in the gallery or leave both color props and the variant unset.</p>
              <Snippet label="original avatar" code={'<Icon name="avatar-ember" className="size-12" />'} />
            </Topic>
            <Topic id="themes">
              <p>Set both dimensions on the wrapper. With Tailwind, pair a size with text colors for your light and dark themes. Use mono to let a multicolor icon inherit the surrounding text color.</p>
              <Snippet label="Tailwind theme example" code={'<Icon name="npm-square" variant="mono"\n  className="size-6 text-stone-900 dark:text-lime-300" />'} />
              <p>With plain CSS, define your own square class. The same icon below follows the toolbar’s text color in each theme.</p>
              <div className="grid grid-cols-2 border border-[var(--app-border)]">
                {["Light", "Dark"].map(mode => (
                  <div key={mode} className={`flex items-center justify-center gap-3 py-5 ${mode === "Dark" ? "bg-[var(--ink)] text-[#c0fa76]" : "bg-white text-[#25351b]"}`}>
                    <Icon name="npm-square" variant="mono" className="size-6" />{mode}
                  </div>
                ))}
              </div>
              <Snippet label="toolbar JSX" code={'<div className="toolbar">\n  <Icon name="npm-square" variant="mono" className="toolbar-icon" />\n</div>'} />
              <Snippet label="theme CSS" code={theme} />
              <p>For a fixed color, pass a CSS value like <code>{'color="#6241c8"'}</code> or <code>{'color="var(--brand)"'}</code>. An explicit <code>{'variant="color"'}</code> keeps the original palette.</p>
            </Topic>
            <Topic id="motion">
              <p>Supported icons loop by default in React. Pass <code>{'animated={false}'}</code> to freeze one, or connect the prop to state. The preview respects reduced motion settings.</p>
              <p>Use <code>{'speed={0.5}'}</code> for half speed or <code>{'speed={2}'}</code> for double speed. The gallery applies that speed to React code, animated SVGs and GIFs.</p>
              <div>
                <div className="pix-preview flex justify-evenly border border-[var(--app-border)] py-5">
                  {[false, true].map(animated => (
                    <div key={String(animated)} className="flex flex-col items-center gap-2">
                      <Icon name="emoji-joy" animated={animated} className="size-12" />
                      <span>{animated ? "Animated" : "Static"}</span>
                    </div>
                  ))}
                </div>
                <Snippet label="motion examples" code={'<>\n  <Icon name="emoji-joy" animated={false} />\n  <Icon name="emoji-joy" animated />\n</>'} />
              </div>
              <p>Browse <Link className="underline" href={animatedGallery.path}>animated pixel icons</Link> or choose <strong>Animated only</strong> in the main gallery’s style menu. Hover or focus a tile to preview its motion.</p>
            </Topic>
            <Topic id="types">
              <p>Building your own component? Use <code>IconName</code> to catch misspelled icon names and <code>IconVariant</code> to suggest valid styles as you type.</p>
              <Snippet label="typed component" code={`import { Icon, type IconName, type IconVariant } from "pix-icons-lib";

type BadgeProps = {
  name: IconName;
  variant?: IconVariant;
};

export function Badge({ name, variant }: BadgeProps) {
  return <Icon name={name} variant={variant} className="size-5" />;
}`} />
              <h3 className="font-semibold">Build a picker for solid icons</h3>
              <p><code>iconRegistry</code> lists the icons. Keep the ones with a <code>solidSvg</code> drawing, then call <code>selectArtwork</code> to display each one. The final <code>false</code> turns off animation.</p>
              <Snippet label="registry example" code={`import { iconRegistry, selectArtwork } from "pix-icons-lib";

export function SolidIcons() {
  return (
    <div className="flex flex-wrap gap-2">
      {iconRegistry.filter(item => item.solidSvg).map(item => (
        <span key={item.id} className="size-6"
          role="img" aria-label={item.label ?? item.id}>
          {selectArtwork(item, "solid", false)}
        </span>
      ))}
    </div>
  );
}`} />
            </Topic>
            <Topic id="help">
              {[
                ["Why is my icon missing?", "Copy the exact name from the gallery and leave occurrence at 0. Check that your installed package includes the icon and that its wrapper has width and height."],
                ["Why did my icon lose its original colors?", "Passing color or faceColor selects mono by default. Remove those props to restore automatic color selection."],
                ["Why does the Face control do nothing?", "Choose an avatar and switch to Mono. The full-color drawing uses its own palette, and regular interface icons have no face layer."],
                ["Why is my downloaded image static?", "PNG always captures a still frame. Select Animated and download a GIF or SVG, or copy the animated React snippet. Check your device’s reduced motion setting too."],
              ].map(([question, answer]) => (
                <details key={question} className="pix-faq border border-[var(--app-border)] bg-white px-4">
                  <summary className="cursor-pointer py-3 font-medium">{question}</summary>
                  <div className="overflow-hidden">
                    <p className="pb-4 text-black/75">{answer}</p>
                  </div>
                </details>
              ))}
            </Topic>
            <Topic id="rights">
              <p>
                All third-party names, logos, and trademarks belong to their respective owners.
                PIX makes pixel versions to help you identify brands and products. We claim no
                ownership of the original artwork or marks. Inclusion in PIX does not imply
                affiliation, sponsorship, or endorsement.
              </p>
              <div className="space-y-2 border-l-4 border-[var(--accent)] bg-[#e8f8d2] p-4">
                <h3 className="font-semibold">Before you use a brand icon</h3>
                <p>
                  Copying or downloading an icon from PIX does not grant permission to use the brand.
                  Check the owner’s guidelines for your intended use, especially before changing
                  colors, redistributing artwork, or using a logo commercially. Follow any credit
                  or license requirements and obtain permission where required.
                </p>
              </div>
              <p>
                Rules vary by brand. For example, <a className="underline underline-offset-4" href="https://brand.github.com/foundations/logo">GitHub restricts logo changes</a>,
                while the <a className="underline underline-offset-4" href="https://www.php.net/download-logos.php">PHP logo license</a> requires
                attribution and sharing adaptations under compatible terms.
              </p>
              <p>
                Some icons adapt artwork from <a className="underline underline-offset-4" href="https://github.com/devicons/devicon/tree/v2.17.0">Devicon</a>.
                See <code className="wrap-anywhere">THIRD_PARTY_NOTICES.txt</code> in the npm package for those credits.
              </p>
              <p>
                If you own a mark and want to request a correction or removal, <a
                  className="underline underline-offset-4" href="mailto:adityachaure6868@gmail.com?subject=PIX%20brand%20icon%20request">contact PIX</a> with
                the icon name and a link to your brand guidelines.
              </p>
            </Topic>
            <Topic id="license">
              <p>
                The MIT License covers the original PIX code and icon artwork. You can use,
                modify, and redistribute them, including in commercial projects. Include the
                copyright and permission notices below with all copies or substantial portions.
              </p>
              <p>
                For third-party logos and artwork, see{" "}
                <a className="underline underline-offset-4" href="#rights">Brand rights &amp; usage</a>.
              </p>
              <div className="space-y-4 border border-[var(--app-border)] bg-white p-4 text-sm leading-relaxed">
                {license.trim().split(/\r?\n\r?\n/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Topic>
          </div>
        </article>
      </div>
      <Footer />
    </div>
  );
}
