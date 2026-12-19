import { docs, home, origin, previewBanner } from "../site";

export default function PageSchema({ page }: { page: typeof home }) {
  const url = new URL(page.path, origin).href;
  const root = page.path === home.path;
  const guide = page.path === docs.path;
  const website = { "@id": `${origin}/#website` };
  const library = { "@id": `${origin}/#library` };
  const graph = [
    { ...website, "@type": "WebSite", name: "PIX", url: `${origin}/`, inLanguage: "en" },
    {
      ...library, "@type": "SoftwareSourceCode", name: "pix-icons-lib",
      programmingLanguage: "TypeScript", runtimePlatform: "React 18 or newer",
      url: "https://www.npmjs.com/package/pix-icons-lib",
      author: { "@type": "Person", name: "Aditya Chaure", alternateName: "Ado" },
    },
    {
      "@type": guide ? "TechArticle" : "CollectionPage",
      "@id": `${url}#page`, url, name: page.title, headline: page.title,
      description: page.description, inLanguage: "en", isPartOf: website,
      about: library, image: new URL(previewBanner, origin).href,
      ...(!root && { breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [home, page].map(({ name, path }, i) => ({
          "@type": "ListItem", position: i + 1, name, item: new URL(path, origin).href,
        })),
      } }),
    },
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
