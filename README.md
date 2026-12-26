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

PIX is a collection of **592 pixel icons** and a web gallery for trying them in different sizes, colors, and styles. Use the React package in an app, copy inline SVG for a web page, or download a PNG for a mockup.

## Choose how to use PIX

| I want to… | Start here |
| --- | --- |
| Find an icon and download a file | [Browse the gallery](https://pixicons.xyz/#gallery) |
| Use PIX in React | [Install the package](#use-pix-in-react) |
| Try each prop and see what changes | [Props by example](https://pixicons.xyz/docs#api) |
| Pick two colors for an avatar | [Open the avatar editor](https://pixicons.xyz/docs#avatars) |
| Build an icon picker | [Read the registry example](https://pixicons.xyz/docs#types) |
| Customize colors, size, and motion | [Icon props](#icon-props) |

## Use PIX in React

Install the package in a project with React 18 or newer.

```sh
npm install pix-icons-lib
```

```jsx
import { Icon } from "pix-icons-lib";

export default function SavedLabel() {
  return (
    <span>
      <span aria-hidden="true">
        <Icon name="heart" variant="solid" color="#dc3654"
          animated={false} className="pix-icon" />
      </span>
      {" "}Saved
    </span>
  );
}
```

Give the icon a square size in your stylesheet.

```css
.pix-icon {
  width: 1.5rem;
  height: 1.5rem;
  vertical-align: middle;
}
```

With Tailwind CSS, use `className="size-6 align-middle"` instead. See the [package README](packages/pix-icons/README.md) for all props, TypeScript types, and copyable examples.

## Explore the collection

| Collection | Icons | Collection | Icons |
| --- | ---: | --- | ---: |
| Interface | 149 | Media | 30 |
| Work | 50 | Technology | 40 |
| Lifestyle | 30 | Brands | 113 |
| Emojis | 48 | Avatars | 132 |

The registry includes **97 icons with solid alternatives**, **293 with color artwork**, and **461 with motion**. These counts overlap. An icon can support several styles.

Search for `pets` in [Avatars](https://pixicons.xyz/icons/avatars) to meet 12 animated animals. Try `avatar-pet-cat` for a wave or `avatar-pet-startled-cat` for a double take.

Search for `planet` in [Avatars](https://pixicons.xyz/icons/avatars) to find 17 rotating worlds. The set includes the eight Solar System planets, Pluto, and eight original designs.

### Find, customize, and export

1. Open [pixicons.xyz](https://pixicons.xyz) and press `/` to focus search. Search for a name like `crown`, `emoji-joy`, or `avatar-ember`.
2. Choose a category or open **All styles**. Turn on **Animated only** to narrow results to artwork with motion.
3. Open a tile. Pick a style, try the light and dark previews, and adjust the ink. In **Mono**, avatars also have a separate face color.
4. Copy React code or SVG markup, or download a file. Choose **Animated** and a speed for a looping transparent GIF or animated SVG. PNG is always a still image.

## Icon props

Only `name` is required. [Try the interactive examples](https://pixicons.xyz/docs#api) to see how each prop affects the artwork.

| Prop | What it controls | Example |
| --- | --- | --- |
| `name` | Icon ID from the gallery | `name="crown"` |
| `className` | Wrapper size and CSS styles. Replaces the default `size-6` class. | `className="pix-icon"` |
| `variant` | Drawing style | `"mono"`, `"outline"`, `"solid"`, or `"color"` |
| `color` | Ink for a single-color icon or avatar details | `color="#47288c"` |
| `faceColor` | Face fill for avatars | `faceColor="#ffcd82"` |
| `animated` | Motion on supported icons. Defaults to `true`. | `animated={false}` |
| `speed` | Playback multiplier. Defaults to `1`. | `speed={0.5}` for half speed, `speed={2}` for double speed |

## Choose a style and color

Use the same icon name for both states of a favorite. The outline inherits the surrounding text color, and the filled heart uses your theme's favorite color.

```jsx
import { Icon } from "pix-icons-lib";

export function FavoriteIcon({ saved }) {
  return (
    <Icon
      name="heart"
      variant={saved ? "solid" : "outline"}
      color={saved ? "var(--favorite, #dc3654)" : undefined}
      className="pix-icon"
      animated={false}
    />
  );
}
```

For artwork with a built-in palette, omit `variant` to use the original colors. Passing `color` or `faceColor` selects mono automatically. An explicit `variant="color"` keeps the original palette. If an icon lacks the requested style, PIX uses its base drawing.

## Two-color avatars

Set `color` for the linework and `faceColor` for the face. This example pairs purple details with a peach fill. [Try other combinations in the avatar editor](https://pixicons.xyz/docs#avatars).

```jsx
<Icon
  name="avatar-ember"
  variant="mono"
  color="#47288c"
  faceColor="#ffcd82"
  className="pix-icon"
  animated={false}
/>
```

## Control animation

Icons with motion play automatically and respect reduced motion preferences. Pass a boolean to control playback. For example, animate a reaction while its message is selected.

```jsx
<Icon name="emoji-joy" className="pix-icon" animated={isSelected} />
```

## TypeScript

Use `IconName` for autocomplete and `IconVariant` to check style names when building reusable components.

```tsx
import { Icon, type IconName, type IconVariant } from "pix-icons-lib";

type MenuItemProps = {
  icon: IconName;
  label: string;
  variant?: IconVariant;
};

export function MenuItem({ icon, label, variant = "mono" }: MenuItemProps) {
  return (
    <span>
      <Icon name={icon} variant={variant} className="pix-icon" /> {label}
    </span>
  );
}
```

For a searchable picker, use [the registry example](https://pixicons.xyz/docs#types) to list icons and inspect available artwork.

## License

The original PIX code and icon artwork are licensed under the [MIT License](LICENSE). Third-party artwork remains subject to its own terms. See the [third-party notices](packages/pix-icons/THIRD_PARTY_NOTICES.txt).

## Artwork and brand rights

Third-party marks belong to their respective owners. Inclusion in PIX does not imply endorsement or transfer trademark rights. Check the [brand usage guide](https://pixicons.xyz/docs#rights) and [third-party notices](packages/pix-icons/THIRD_PARTY_NOTICES.txt) for source and licensing information.

## Feedback

[Report a bug or request an icon](https://github.com/Adochaure/PIX/issues) or [email Aditya](mailto:adityachaure6868@gmail.com). For a rendering issue, include the icon name, selected style, framework version, and a small example.

Made by **Aditya Chaure (Ado)** · [pixicons.xyz](https://pixicons.xyz)
