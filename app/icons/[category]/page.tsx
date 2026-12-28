import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import CollectionLinks from "../../components/CollectionLinks";
import Footer from "../../components/Footer";
import IconLibrary from "../../components/IconLibrary";
import Navbar from "../../components/Navbar";
import PageSchema from "../../components/PageSchema";
import { animatedGallery, collections, pageMetadata } from "../../site";

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ category: slug }));
}

async function getCollection({ params }: PageProps<"/icons/[category]">) {
  const { category } = await params;
  return collections.find(item => item.slug === category) ?? notFound();
}

export async function generateMetadata(props: PageProps<"/icons/[category]">) {
  return pageMetadata(await getCollection(props));
}

export default async function CollectionPage(props: PageProps<"/icons/[category]">) {
  const page = await getCollection(props);
  const topic = page.group === "Brands" ? "rights" : page.group === "Avatars" ? "avatars" : page.group === "Emojis" ? "motion" : "gallery";
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <PageSchema page={page} />
      <Navbar />
      <header className="border-b border-[var(--app-border)] bg-[#e8f8d2] px-4 py-7 md:px-7">
        <nav aria-label="Breadcrumb" className="mb-3 text-sm">
          <Link href="/#gallery" className="underline underline-offset-4">All icons</Link> / {page.group}
        </nav>
        <h1 className="text-4xl sm:text-5xl">{page.name}</h1>
        <p className="mt-3 max-w-prose">{page.intro}</p>
        <p className="mt-3 text-sm">{page.count} icons ·{" "}
          <Link href={`/docs#${topic}`} className="underline underline-offset-4">
            {topic === "rights" ? "Brand usage guide" : topic === "avatars" ? "Two-color avatar guide" : topic === "motion" ? "Animation guide" : "How to export icons"}
          </Link>
          {page.slug === "emojis" && <> · <Link className="underline" href="/collections/pixel-animals#reactions">Animal reactions</Link></>}
          {page.slug === "interface" && <> · <Link className="underline" href="/collections/pixel-arrows">Pixel arrows</Link> · <Link className="underline" href={animatedGallery.path}>Animated icons</Link></>}
        </p>
      </header>
      {page.slug === "avatars" && (
          <nav aria-label="Avatar collections" className="grid grid-cols-2 gap-2 border-b border-[var(--app-border)] px-4 py-4 sm:grid-cols-4 md:px-7">
            {[
              { label: "Skull Crew", path: "/collections/pixel-skulls", preview: "avatar-skull-rift" },
              { label: "Pets", path: "/collections/pixel-animals#pets", preview: "avatar-pet-cat" },
              { label: "Animals", path: "/collections/pixel-animals#reactions", preview: "avatar-animal-rabbit" },
              { label: "Planets", path: "/collections/pixel-planets", preview: "planet-earth" },
            ].map(link => (
              <Link key={link.path} href={link.path} prefetch={false} className="pix-action">
                <Image unoptimized src={`/examples/${link.preview}.png`} width={32} height={32} alt="" className="[image-rendering:pixelated]" />
                {link.label}
              </Link>
            ))}
          </nav>
      )}
      <IconLibrary collection={page.group} />
      <CollectionLinks current={page.group} />
      {page.slug === "emojis" && <EmojiSamples />}
      <Footer />
    </div>
  );
}

function EmojiSamples() {
  return (
    <section className="grid items-center gap-4 border-t border-[var(--app-border)] px-4 py-5 md:grid-cols-2 md:px-7">
      <div>
        <h2>Try a reaction at chat size</h2>
        <p className="my-2 text-sm">32 px preview · 128 × 128 px downloads</p>
        <div className="flex flex-wrap gap-2">
          {[
            { file: "emoji-joy.gif", label: "Joy GIF", bytes: "23,634" },
            { file: "hand-peace.png", label: "Peace PNG", bytes: "848" },
          ].map(({ file, label, bytes }) => (
            <a key={file} className="pix-action" href={`/examples/${file}`} download>
              <picture>
                {file.endsWith("gif") && <source media="(prefers-reduced-motion: reduce)" srcSet="/examples/emoji-joy.png" />}
                <Image unoptimized src={`/examples/${file}`} width={32} height={32} alt="" className="[image-rendering:pixelated]" />
              </picture>
              <span>Download {label}<small className="block font-normal text-black/65">{bytes} bytes</small></span>
            </a>
          ))}
        </div>
      </div>
      <div className="text-sm">
        <h2>How to add a Discord emoji</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Choose a face or hand from the <a className="underline" href="#gallery">gallery</a> and check <strong>128 × 128 px for Discord</strong>.</li>
          <li>Download PNG or choose Animated and save a GIF. Keep the file under 256 KB.</li>
          <li>In Server Settings, open Emoji and upload your file. Check <a className="underline" href="https://support.discord.com/hc/en-us/articles/360041139231-How-to-Add-Emojis-on-Discord">Discord’s permissions</a> if upload is unavailable.</li>
        </ol>
      </div>
    </section>
  );
}
