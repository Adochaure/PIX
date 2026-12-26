"use client";

import { useState, type ComponentProps } from "react";
import { Icon } from "pix-icons-lib";
import Snippet from "./Snippet";

type Props = ComponentProps<typeof Icon>;
type Lesson = {
  prop: keyof Props;
  title: string;
  hint: string;
  type: string;
  before: Props;
  after: Props;
};

const lessons: Lesson[] = [
  {
    prop: "name", title: "Choose an icon", type: "IconName · required",
    hint: "Change heart to crown to swap the drawing. Copy the exact name from the gallery.",
    before: { name: "heart", animated: false },
    after: { name: "crown", animated: false },
  },
  {
    prop: "variant", title: "Fill the shape", type: "IconVariant · automatic",
    hint: "Use outline for an empty heart and solid for a favorite. The gallery shows which styles each icon supports.",
    before: { name: "heart", variant: "outline", animated: false },
    after: { name: "heart", variant: "solid", animated: false },
  },
  {
    prop: "className", title: "Change the size", type: "string · defaults to size-6",
    hint: "With standard Tailwind sizing, size-6 is 24px and size-12 is 48px. Your class replaces size-6, so set both width and height if you write your own CSS.",
    before: { name: "star", className: "size-6", animated: false },
    after: { name: "star", className: "size-12", animated: false },
  },
  {
    prop: "color", title: "Set the ink color", type: "string · optional",
    hint: "Pass a CSS color to turn this heart red. Without a color, the heart inherits the surrounding text color.",
    before: { name: "heart", variant: "solid", animated: false },
    after: { name: "heart", variant: "solid", color: "#dc3654", animated: false },
  },
  {
    prop: "faceColor", title: "Change just the face", type: "string · avatars only",
    hint: "Both avatars use purple ink. Change faceColor to switch the face from peach to mint. Use Mono in the gallery to edit both colors.",
    before: { name: "avatar-ember", color: "#47288c", faceColor: "#ffcd82", className: "size-12", animated: false },
    after: { name: "avatar-ember", color: "#47288c", faceColor: "#8ce6be", className: "size-12", animated: false },
  },
  {
    prop: "animated", title: "Pause an animation", type: "boolean · defaults to true",
    hint: "Set animated to false for a still icon. If your device requests reduced motion, both previews stay still.",
    before: { name: "emoji-joy", animated: true },
    after: { name: "emoji-joy", animated: false },
  },
  {
    prop: "speed", title: "Adjust animation speed", type: "number · defaults to 1",
    hint: "Use a positive multiplier. The cat on the left moves at half speed and the one on the right moves at double speed.",
    before: { name: "avatar-pet-startled-cat", speed: 0.5, className: "size-12" },
    after: { name: "avatar-pet-startled-cat", speed: 2, className: "size-12" },
  },
  {
    prop: "occurrence", title: "Show the icon", type: "number · defaults to 0",
    hint: "You can skip this prop. Only 0 displays an icon. To show two stars, render two Icon components.",
    before: { name: "star", occurrence: 1, animated: false },
    after: { name: "star", occurrence: 0, animated: false },
  },
];

function jsx(props: Props) {
  const attributes = Object.entries(props).map(([key, value]) =>
    `${key}=${typeof value === "string" ? JSON.stringify(value) : `{${value}}`}`
  );
  return `<Icon\n  ${attributes.join("\n  ")}\n/>`;
}

export default function PropExamples() {
  const [lesson, setLesson] = useState(lessons[0]);
  return (
    <div className="border border-[var(--app-border)] bg-white">
      <div role="group" aria-label="Choose a prop" className="flex flex-wrap gap-1 border-b border-[var(--app-border)] p-2">
        {lessons.map(item => (
          <button key={item.prop} type="button" aria-pressed={item === lesson}
            className="pix-tab font-mono" onClick={() => setLesson(item)}>
            {item.prop}
          </button>
        ))}
      </div>
      <div className="space-y-2 p-4" aria-live="polite">
        <h3 className="font-display text-xl">{lesson.title}</h3>
        <code className="text-xs text-black/65">{lesson.type}</code>
        <p>{lesson.hint}</p>
      </div>
      <div className="pix-preview grid grid-cols-2 divide-x divide-[var(--app-border)] border-t border-[var(--app-border)]">
        {[lesson.before, lesson.after].map((props, index) => (
          <div key={index} className="grid min-w-0 justify-items-center gap-2 py-4">
            <div className="grid h-14 place-items-center">
              {props.occurrence === 1 ? <span className="text-xs text-black/60">No icon</span> : <Icon {...props} />}
            </div>
            <code className="bg-white px-1 text-xs">{String(props[lesson.prop])}</code>
          </div>
        ))}
      </div>
      <Snippet label={`${lesson.prop} example on the right`} code={jsx(lesson.after)} />
    </div>
  );
}
