import Link from "next/link";
import InfoPage from "../components/InfoPage";

export const metadata = {
  title: "Terms of Use | PIX",
  description: "These terms cover the PIX website and explain how to use the library and third-party artwork.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <InfoPage title="Terms of Use" description={metadata.description} path="/terms">
      <h2>Original code and icons</h2>
      <p>You can use, modify and distribute original PIX code and artwork in personal and commercial projects under the <Link href="/docs#license">MIT License</Link>. Include the copyright and permission notices in copies or substantial portions of the licensed material.</p>
      <h2>Brand icons</h2>
      <p>Third-party logos and trademarks belong to their respective owners. Check the <Link href="/docs#rights">brand guidelines and rights information</Link> and obtain any necessary permission before use. Inclusion in PIX does not imply endorsement.</p>
      <h2>Availability and support</h2>
      <p>PIX is provided as is. Features and downloads may change. Test exported files in your intended environment and <Link href="/contact">contact us</Link> if you find an issue or have a rights concern.</p>
    </InfoPage>
  );
}
