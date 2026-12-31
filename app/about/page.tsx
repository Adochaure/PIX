import Link from "next/link";
import InfoPage from "../components/InfoPage";

export const metadata = {
  title: "About PIX | PIX",
  description: "Aditya Chaure created PIX, an open-source pixel art icon library for designers and developers.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <InfoPage title="About PIX" description={metadata.description} path="/about">
      <h2>Choose an icon</h2>
      <p>Browse the <Link href="/">icon library</Link> for interface controls, expressive emojis and customizable avatars. Try an animated arrow at different speeds or preview a loading indicator before you export it.</p>
      <h2>Use it in your project</h2>
      <p>Copy a React component for an app, download an SVG for a website or export a transparent GIF for a presentation. The <Link href="/docs">React guide</Link> covers installation, examples and licensing.</p>
      <h2>Help shape the library</h2>
      <p>Missing an icon? <Link href="/contact">Send a request</Link> with a short description of where you would use it.</p>
    </InfoPage>
  );
}
