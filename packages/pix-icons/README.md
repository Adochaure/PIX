<p align="center">
  <a href="https://pixicons.xyz"><img src="https://ik.imagekit.io/adochaure/1.png" width="96" height="96" alt="PIX logo"></a>
</p>

<h1 align="center">PIX · Pixel icons for React</h1>

<p align="center">
  <a href="https://pixicons.xyz">Website</a> ·
  <a href="https://pixicons.xyz/#gallery">Icon gallery</a> ·
  <a href="https://pixicons.xyz/docs">Documentation</a> ·
  <a href="https://www.npmjs.com/package/pix-icons-lib">npm</a> ·
  <a href="https://github.com/Adochaure/PIX">GitHub</a>
</p>

**`pix-icons-lib`** is a React pixel icon library with **592 pixel art icons**. Use static and animated SVG icons in a Next.js app, a retro game menu, or an 8-bit dashboard. Each icon renders as inline SVG and supports TypeScript, plain CSS, and Tailwind CSS.

[Quick start](#quick-start) · [Collections](#pixel-icon-collections) · [Props](#props) · [Styles](#choose-a-style) · [Avatars](#two-color-avatars) · [Motion](#control-motion) · [TypeScript](#typescript) · [Troubleshooting](#troubleshooting)

## Quick start

Requires **React 18 or newer**. Install with your package manager.

```sh
npm install pix-icons-lib
```

```sh
pnpm add pix-icons-lib
```

```sh
yarn add pix-icons-lib
```

Import the named `Icon` component. Give it a name from the [gallery](https://pixicons.xyz/#gallery) and a CSS class for its size.

```jsx
import { Icon } from "pix-icons-lib";

export default function App() {
  return <Icon name="heart" className="my-icon" animated={false} />;
}
```

Add this rule to your app’s stylesheet.

```css
.my-icon {
  width: 24px;
  height: 24px;
  vertical-align: middle;
}
```

Using Tailwind CSS? Replace `my-icon` with `size-6 align-middle` and skip the CSS rule. The examples below use Tailwind sizing. You can substitute your own square CSS classes.

## Pixel icon collections

Browse the [pixel art gallery](https://pixicons.xyz/#gallery) to preview animations and compare monochrome, outline, solid, and full-color icons. Copy a React component or SVG markup, or download a static PNG or transparent GIF.

| Collection | What you’ll find |
| --- | --- |
| [Pixel UI icons](https://pixicons.xyz/icons/interface) | Navigation arrows, menus, buttons, form controls, loaders, and status indicators |
| [Media icons](https://pixicons.xyz/icons/media) | Audio and video controls, microphones, brushes, and drawing tools |
| [Work and education icons](https://pixicons.xyz/icons/work) | Files, folders, calendars, charts, books, and text editing tools |
| [Technology icons](https://pixicons.xyz/icons/technology) | Devices, Wi-Fi, Git commands, chatbots, and AI tools |
| [Lifestyle icons](https://pixicons.xyz/icons/lifestyle) | Shopping, payments, travel, maps, weather, and nature |
| [Pixel logos](https://pixicons.xyz/icons/brands) | Social media icons, developer tools, programming languages, and brand logos |
| [Pixel emoji](https://pixicons.xyz/icons/emojis) | Animated smileys, hand gestures, and chat reactions |
| [Pixel avatars](https://pixicons.xyz/icons/avatars) | Customizable profile pictures, pixel portraits, anime characters, skulls, animals, and rotating planets |

## Props

Only `name` is required. [Try the interactive examples](https://pixicons.xyz/docs#api) to compare each change.

| Prop | Type | Default | Example |
| --- | --- | --- | --- |
| `name` | `IconName` | Required | `name="crown"` selects a drawing |
| `variant` | `IconVariant` | Automatic | `variant="solid"` fills a paired icon |
| `className` | `string` | `"size-6"` | `className="size-12"` sets the wrapper size |
| `color` | `string` | Unset | `color="#dc3654"` changes the ink |
| `faceColor` | `string` | Artwork default | `faceColor="#ffcd82"` fills an avatar’s face |
| `animated` | `boolean` | `true` | `animated={false}` shows a still icon |
| `speed` | `number` | `1` | `speed={0.5}` plays at half speed. `speed={2}` doubles the speed. |
| `occurrence` | `number` | `0` | Leave at `0`. Other values render nothing |

The component renders a `span` with an image role and the icon ID as its accessible label. Its inline SVG fills that wrapper. A custom `className` replaces the default size class.

## Choose a style

```jsx
import { Icon } from "pix-icons-lib";

export function Styles() {
  return (
    <>
      <Icon name="crown" variant="outline" animated={false} />
      <Icon name="crown" variant="solid" animated={false} />
      <Icon name="emoji-joy" variant="color" />
      <Icon name="emoji-joy" variant="mono" color="#6435ba" />
    </>
  );
}
```

- **Mono** uses the base drawing with customizable ink.
- **Outline** uses the base drawing for icons with a filled alternative.
- **Solid** selects the filled drawing when available.
- **Color** selects the original palette when available.

Omit `variant` to use color artwork where available. Passing `color` or `faceColor` switches automatic selection to mono. An explicit `variant="color"` keeps the original palette. Unsupported variants fall back to the base drawing.

The aliases `heart-filled`, `star-filled`, and `bookmark-filled` always select solid. Together with the 592 registry entries, they give you 595 valid names.

## Two-color avatars

Use `color` for the linework and details, and `faceColor` for the face. These two examples keep the ink the same and change the face from peach to mint.

```jsx
import { Icon } from "pix-icons-lib";

export function Avatars() {
  return (
    <>
      <Icon name="avatar-ember" variant="mono" className="size-16"
        color="#47288c" faceColor="#ffcd82" animated={false} />
      <Icon name="avatar-ember" variant="mono" className="size-16"
        color="#47288c" faceColor="#8ce6be" animated={false} />
    </>
  );
}
```

Select a portrait in the [avatar gallery](https://pixicons.xyz/icons/avatars), choose Mono, then adjust the ink and face colors and copy the JSX.

### Pet avatars

Search for `pets` in [Avatars](https://pixicons.xyz/icons/avatars) to find the 12 full-body animals. Each pet has its own action. Use `animated={false}` for a still pose.

```jsx
<Icon name="avatar-pet-startled-cat" speed={0.75} className="size-12" />
<Icon name="avatar-pet-axolotl" variant="mono" color="#51294a" faceColor="#ffd7ea" className="size-12" />
```

### Planet avatars

Search for `planet` in [Avatars](https://pixicons.xyz/icons/avatars) to see all 17 worlds. Each one rotates on its axis in both color and mono. In mono, `faceColor` sets the surface color and `color` sets the markings and outline.

```jsx
<Icon name="planet-earth" className="size-12" />
<Icon name="planet-aurora" variant="mono" color="#6fffd9" faceColor="#171143" className="size-12" />
```

## Match your theme

For an icon that follows the surrounding text, choose mono and leave `color` unset. To use a design token, pass a CSS variable directly.

```jsx
<Icon name="star" variant="mono" className="size-5 text-black dark:text-white" />
```

```jsx
<Icon name="heart" variant="solid" color="var(--favorite, #dc3654)" />
```

## Control motion

Supported icons loop automatically and respect the device’s reduced motion preference. Static designs stay still. Use a boolean to control motion with React state.

Set `speed` to a positive, finite number to adjust the playback rate of one icon. Invalid values fall back to normal speed. Use `animated={false}` to stop the animation.

```jsx
"use client";

import { useState } from "react";
import { Icon } from "pix-icons-lib";

export function Reaction() {
  const [playing, setPlaying] = useState(false);

  return (
    <button type="button" onClick={() => setPlaying(value => !value)}>
      <span aria-hidden="true">
        <Icon name="emoji-joy" animated={playing} className="size-8" />
      </span>
      {playing ? "Stop animation" : "Play animation"}
    </button>
  );
}
```

In the Next.js App Router, the example uses `"use client"` for the stateful button. A plain icon needs no state.

## TypeScript

Type a prop with `IconName` for autocomplete and `IconVariant` for the four supported style names.

```tsx
import { Icon, type IconName, type IconVariant } from "pix-icons-lib";

type BadgeProps = {
  name: IconName;
  variant?: IconVariant;
};

export function Badge({ name, variant }: BadgeProps) {
  return <Icon name={name} variant={variant} className="size-5" />;
}
```

## Build a custom icon picker

Each `iconRegistry` entry contains an ID, optional label, group and category, and the available SVG artwork. This example shows the first eight avatars with color artwork.

```tsx
import { iconRegistry, selectArtwork } from "pix-icons-lib";

const portraits = iconRegistry
  .filter(item => item.group === "Avatars" && item.colorSvg)
  .slice(0, 8);

export function Portraits() {
  return (
    <div className="flex flex-wrap gap-2">
      {portraits.map(item => (
        <span key={item.id} role="img" aria-label={item.label ?? item.id}
          className="size-12">
          {selectArtwork(item, "color", false)}
        </span>
      ))}
    </div>
  );
}
```

| Export | Purpose |
| --- | --- |
| `Icon` | Render a single icon by name |
| `iconRegistry` | Browse metadata and artwork for each base entry |
| `filledAliases` | Map filled aliases to their base IDs |
| `selectArtwork(item, variant, animated, speed?)` | Choose a React node for a registry item with an optional playback multiplier |
| `IconName`, `IconVariant`, `IconGifGridItem` | TypeScript types for names, styles, and registry entries |

## Troubleshooting

**An icon is missing.** Check the ID in the [gallery](https://pixicons.xyz/#gallery), the installed package version, and both CSS dimensions. For example, use `cpp` for C++ and `csharp` for C#. Omit `occurrence`.

**The avatar ignores my colors.** Switch from `variant="color"` to `variant="mono"`. Only avatars have a separate face layer.

**The animation looks still.** Check whether the chosen artwork supports motion. Look for **Animated only** in the gallery and check your device’s reduced motion setting.

**I need a file for a design tool.** Open the gallery preview to copy SVG markup or download an SVG, PNG or transparent GIF. PNG exports are static. Select Animated to make a GIF that loops at the chosen speed.

## License

The original PIX code and icon artwork are licensed under the [MIT License](LICENSE). Third-party artwork remains subject to its own terms. See the [third-party notices](THIRD_PARTY_NOTICES.txt).

## Artwork and support

Third-party names and marks belong to their respective owners. Check [brand rights and usage](https://pixicons.xyz/docs#rights) and the `THIRD_PARTY_NOTICES.txt` file included in the package before reusing brand assets.

[Documentation](https://pixicons.xyz/docs) · [Source on GitHub](https://github.com/Adochaure/PIX/tree/main/packages/pix-icons) · [Report an issue](https://github.com/Adochaure/PIX/issues) · [Email Aditya](mailto:adityachaure6868@gmail.com)
