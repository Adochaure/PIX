"use client";

import { useState } from "react";
import { Icon } from "pix-icons-lib";
import Snippet from "./Snippet";

const defaults = { color: "#47288c", faceColor: "#ffcd82" };

export default function AvatarEditor() {
  const [palette, setPalette] = useState(defaults);
  const [animated, setAnimated] = useState(false);
  const [name, setName] = useState<"avatar-ember" | "avatar-ari">("avatar-ember");
  const code = `<Icon
  name="${name}"
  variant="mono"
  color="${palette.color}"
  faceColor="${palette.faceColor}"
  animated={${animated}}
  className="size-24"
/>`;

  return (
    <div>
      <div className="grid border border-[var(--app-border)] sm:grid-cols-[2fr_3fr]">
        <div className="pix-preview grid min-h-40 place-items-center">
          <Icon name={name} variant="mono" {...palette} animated={animated} className="size-24" />
        </div>
        <div className="grid gap-4 bg-white p-4 sm:border-l sm:border-[var(--app-border)]">
          <div role="group" aria-label="Avatar" className="flex items-center gap-1">
            {(["avatar-ember", "avatar-ari"] as const).map(id => (
              <button key={id} type="button" aria-pressed={name === id} className="pix-tab capitalize"
                onClick={() => setName(id)}>{id.slice(7)}</button>
            ))}
            <button type="button" className="ml-auto text-sm underline underline-offset-4"
              onClick={() => setPalette(defaults)}>Reset colors</button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(["color", "faceColor"] as const).map(key => (
              <label key={key} className="grid gap-1 text-sm font-medium">
                {key === "color" ? "Ink" : "Face"}
                <span className="flex items-center gap-2 border border-[var(--app-border)] p-1 font-mono text-xs uppercase">
                  <input type="color" value={palette[key]} className="size-8 cursor-pointer"
                    onChange={event => setPalette({ ...palette, [key]: event.target.value })} />
                  {palette[key]}
                </span>
              </label>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" className="size-4 accent-[var(--ink)]" checked={animated}
              onChange={event => setAnimated(event.target.checked)} />
            Animate avatar
          </label>
        </div>
      </div>
      <Snippet label="custom avatar JSX" code={code} />
    </div>
  );
}
