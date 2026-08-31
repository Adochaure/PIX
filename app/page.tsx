import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Grid_icon from "./components/Grid_icon";
import iconItems from "./components/iconItems";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <Hero />
      <section className="px-4 pb-8 md:px-6">
        <Grid_icon items={iconItems} />
      </section>
      <Footer />
    </div>
  );
}
