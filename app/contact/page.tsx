import InfoPage from "../components/InfoPage";

export const metadata = {
  title: "Contact | PIX",
  description: "Reach Aditya Chaure with questions about PIX, requests for new icons or concerns about privacy and rights.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <InfoPage title="Contact" description={metadata.description} path="/contact">
      <h2>Email</h2>
      <p><a href="mailto:adityachaure6868@gmail.com">adityachaure6868@gmail.com</a></p>
      <p>For privacy or rights requests, include the relevant page or icon and describe what you want reviewed. Please leave out passwords and other sensitive details.</p>
      <h2>Bug reports and icon requests</h2>
      <p>Email me or <a href="https://github.com/Adochaure/PIX/issues">open a public GitHub issue</a>. For bugs, include your browser or package version, the icon name and steps to reproduce the problem. For new icons, describe the shape and any motion you have in mind.</p>
    </InfoPage>
  );
}
