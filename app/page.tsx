import Navbar from "./components/Navbar";
import IconLibrary from "./components/IconLibrary";
import Footer from "./components/Footer";
import CollectionLinks from "./components/CollectionLinks";
import Hero, { FeaturedSets } from "./components/Hero";
import PageSchema from "./components/PageSchema";
import QuickAnswers from "./components/QuickAnswers";
import { home, pageMetadata } from "./site";

export const metadata = pageMetadata(home);

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <PageSchema page={home} />
      <Navbar />
      <Hero />
      <IconLibrary featuredCollections={<FeaturedSets />} />
      <CollectionLinks />
      <QuickAnswers />
      <Footer />
    </div>
  );
}
