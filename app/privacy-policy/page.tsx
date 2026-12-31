import Link from "next/link";
import InfoPage from "../components/InfoPage";

export const metadata = {
  title: "Privacy Policy | PIX",
  description: "This policy explains how PIX and its service providers handle information when you browse the library or contact us.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return (
    <InfoPage title="Privacy Policy" description={metadata.description} path="/privacy-policy">
      <h2>Site traffic and analytics</h2>
      <p>When you visit PIX, our hosting provider receives your IP address, requested URL and browser information to deliver the site. We use <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> to understand traffic, including page views, referring sites and device types.</p>
      <h2>Advertising and cookies</h2>
      <p>PIX uses Google AdSense. Google and other advertising networks may place or read cookies and use web beacons, IP addresses and device identifiers to deliver and measure ads. Advertising cookies let Google and its partners personalize ads based on your previous visits to PIX and other websites.</p>
      <p>Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from partner sites</a> or review <a href="https://support.google.com/adsense/answer/94149">Google’s certified ad networks</a> for information about other vendors that may serve ads.</p>
      <h2>Your choices</h2>
      <p>Turn off personalized Google ads in <a href="https://myadcenter.google.com/">My Ad Center</a>. For other vendors, check their websites or use <a href="https://optout.aboutads.info/">AdChoices</a> to opt out where available. You can also block or delete cookies in your browser. You may still see ads after opting out.</p>
      <h2>External badges and messages</h2>
      <p>Badges loaded from UsefulShelf, MarketingDB and Product Hunt send those services your IP address and browser details when displayed. If you email PIX, we use your address and message to respond. <Link href="/contact">Contact Aditya Chaure</Link> with privacy questions or to request access to or deletion of your correspondence.</p>
    </InfoPage>
  );
}
