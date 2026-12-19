import Link from "next/link";
import { notFound } from "next/navigation";
import CollectionLinks from "../../components/CollectionLinks";
import Footer from "../../components/Footer";
import IconLibrary from "../../components/IconLibrary";
import Navbar from "../../components/Navbar";
import PageSchema from "../../components/PageSchema";
import { collections, pageMetadata } from "../../site";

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
  const topic = page.group === "Brands" ? "rights" : page.group === "Avatars" ? "avatars" : "gallery";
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
        <p className="mt-3 text-sm">{page.count} icons · React, SVG and PNG ·{" "}
          <Link href={`/docs#${topic}`} className="underline underline-offset-4">
            {topic === "rights" ? "Brand usage guide" : topic === "avatars" ? "Try two-color avatars" : "How to export icons"}
          </Link>
        </p>
      </header>
      <IconLibrary collection={page.group} />
      <CollectionLinks current={page.group} />
      <Footer />
    </div>
  );
}
