import Navbar from "./components/Navbar";
import IconLibrary from "./components/IconLibrary";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <IconLibrary />
      <Footer />
    </div>
  );
}
