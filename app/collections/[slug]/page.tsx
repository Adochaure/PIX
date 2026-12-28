import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PageSchema from "../../components/PageSchema";
import CollectionLinks from "../../components/CollectionLinks";
import IconLibrary from "../../components/IconLibrary";
import { pageMetadata, sets } from "../../site";
import SetGallery from "./SetGallery";

export function generateStaticParams() {
  return sets.map(({ slug }) => ({ slug }));
}

async function getSet({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  return sets.find(set => set.slug === slug) ?? notFound();
}

export async function generateMetadata(props: PageProps<"/collections/[slug]">) {
  return pageMetadata(await getSet(props));
}

export default async function SetPage(props: PageProps<"/collections/[slug]">) {
  const set = await getSet(props);
  const avatars = set.parent === "avatars";
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <PageSchema page={set} />
      <Navbar />
      <header className="border-b border-[var(--app-border)] bg-[#e8f8d2] px-4 py-7 md:px-7">
        <nav aria-label="Breadcrumb" className="mb-3 text-sm underline-offset-4">
          <Link className="underline" href="/">All icons</Link> /{" "}
          {set.parent && <><Link className="underline" href={`/icons/${set.parent}`}>{avatars ? "Avatars" : "Interface"}</Link> / </>}
          {set.label}
        </nav>
        <h1 className="text-4xl sm:text-5xl">{set.name}</h1>
        <p className="mt-3 max-w-prose">{set.description}</p>
        <p className="mt-3 text-sm">{set.count} icons ·{" "}
          {set.parent === null ? <Link className="underline underline-offset-4" href="/docs#motion">Animation guide</Link> :
          <Link className="underline underline-offset-4" href={avatars ? "/docs#avatars" : "/docs#start"}>
            {avatars ? "Two-color avatars in React" : "Use arrows in React"}
          </Link>}
          {set.slug === "pixel-animals" && <> · <Link className="underline" href="/icons/emojis">Chat emojis</Link></>}
          {set.slug === "pixel-planets" && <> · <Link className="underline" href="/docs#motion">Animation speed</Link></>}
        </p>
      </header>
      {set.parent === null ? <IconLibrary motionOnly /> :
        <SetGallery key={set.slug} ids={set.icons.map(item => item.id)} slug={set.slug} preview={set.preview} />}
      <CollectionLinks current={set.label} />
      <Footer />
    </div>
  );
}
