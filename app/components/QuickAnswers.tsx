import Link from "next/link";

export const answers = [
  {
    question: "What is PIX?",
    answer: "PIX is a pixel art icon library for React and a gallery of downloadable SVG and PNG files. Install pix-icons-lib in a React 18 or newer project to use the Icon component.",
    topic: "start", link: "React quick start",
  },
  {
    question: "Can I use PIX icons without React?",
    answer: "Yes. Select an icon, choose its style and colors, then copy the SVG into your HTML or download a PNG for a static image. No npm installation is needed for either format.",
    topic: "gallery", link: "SVG and PNG instructions",
  },
  {
    question: "Which formats support animation?",
    answer: "React and SVG support motion for animated icons. PNG captures a still image. Choose Animated only in the style menu to find icons with motion.",
    topic: "motion", link: "Animation settings",
  },
  {
    question: "How do I change an avatar’s colors?",
    answer: "Choose Mono and set the ink and face colors separately. In React, use color for the linework and faceColor for the face.",
    topic: "avatars", link: "Try the avatar editor",
  },
];

export default function QuickAnswers() {
  return (
    <section aria-labelledby="questions" className="border-t border-[var(--app-border)] px-4 py-7 md:px-7">
      <h2 id="questions" className="mb-4 text-2xl">Frequently asked questions about PIX icons</h2>
      {answers.map(({ question, answer, topic, link }) => (
        <details key={topic} className="pix-faq border-t border-[var(--app-border)] py-3">
          <summary className="cursor-pointer font-medium"><h3 className="inline">{question}</h3></summary>
          <div className="overflow-hidden">
            <p className="mt-2 max-w-prose leading-relaxed">{answer}{" "}
              <Link className="underline underline-offset-4" href={`/docs#${topic}`}>{link}</Link>
            </p>
          </div>
        </details>
      ))}
    </section>
  );
}
