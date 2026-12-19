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

PIX is a collection of **542 pixel icons** and a web gallery for trying them in different sizes, colors, and styles. Use the React package in an app, copy inline SVG for a web page, or download a PNG for a mockup.

## Choose how to use PIX

| I want to… | Start here |
| --- | --- |
| Find an icon and download a file | [Browse the gallery](https://pixicons.xyz/#gallery) |
| Add an icon to a React app | [Install the package](#use-pix-in-react) |
| Try each prop and see what changes | [Props by example](https://pixicons.xyz/docs#api) |
| Pick two colors for an avatar | [Open the avatar editor](https://pixicons.xyz/docs#avatars) |
| Build an icon picker | [Read the registry example](https://pixicons.xyz/docs#types) |
| Work on the library or website | [Run the project locally](#run-the-project-locally) |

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
          animated={false} className="saved-icon" />
      </span>
      {" "}Saved
    </span>
  );
}
```

Give the icon a square size in your stylesheet.

```css
.saved-icon {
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
| Lifestyle | 30 | Brands | 123 |
| Emojis | 48 | Avatars | 72 |

The registry includes **97 icons with solid alternatives**, **243 with color artwork**, and **401 with motion**. These counts overlap. An icon can support several styles.

### Find, customize, and export

1. Open [pixicons.xyz](https://pixicons.xyz) and press `/` to focus search. Search for a name like `crown`, `emoji-joy`, or `avatar-ember`.
2. Choose a category or open **All styles**. Turn on **Animated only** to narrow results to artwork with motion.
3. Open a tile. Pick a style, try the light and dark previews, and adjust the ink. In **Mono**, avatars also have a separate face color.
4. Copy React code or SVG markup, or download a file. SVG can include animation. PNG is always a still image.

## Run the project locally

Use Node.js 20.9 or newer and npm. If the repository is private, cloning requires GitHub access.

```sh
git clone https://github.com/Adochaure/PIX.git
cd PIX
npm ci
npm run dev
```

Open [the gallery](http://localhost:3000) or [the docs](http://localhost:3000/docs). Use the port printed by Next.js if 3000 is busy.

### Repository map

| Path | What it contains |
| --- | --- |
| [app/components](app/components) | Search, gallery, previews, downloads, navigation, and footer |
| [app/docs](app/docs) | React guide, interactive prop examples, and avatar editor |
| [packages/pix-icons](packages/pix-icons) | Source and build settings for `pix-icons-lib` |
| [Icon.tsx](packages/pix-icons/src/Icon.tsx) | React component, color selection, and defaults |
| [iconRegistry.ts](packages/pix-icons/src/iconRegistry.ts) | Gallery groups, order, and filled aliases |
| [icons_asset](packages/pix-icons/src/icons_asset) | Pixel artwork, animation definitions, and SVG rendering |
| [iconTypes.ts](packages/pix-icons/src/iconTypes.ts) | Supported icon names for TypeScript |

The website resolves `pix-icons` to workspace source through `tsconfig.json`. Applications that install the npm package import from `pix-icons-lib`.

### Build and inspect

Run these commands from the repository root.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the project with ESLint |
| `npx tsc --noEmit` | Check app types |
| `npm run build` | Build the Next.js website |
| `npm run build --workspace=packages/pix-icons` | Compile the React package and declaration files |
| `npm pack --workspace=packages/pix-icons --dry-run` | Inspect package contents before creating an archive |
| `npm pack --workspace=packages/pix-icons` | Create a local tarball for installation in another project |

### Deploy the website

Use the repository root as the Next.js project directory. Run `npm ci` and `npm run build`. For a self-hosted Node.js server, run `npm start` after the build. The website uses the local icon workspace, so it can build before the package is published.

Set `PIX_GITHUB_TOKEN` in the host's server-side environment if the repository is private and you want live star counts. The site falls back to a saved count when GitHub is unavailable. Link previews use `https://pixicons.xyz/preview_banner.png`.

### Add an icon

1. Pick a unique lowercase ID. Add an `IconDefinition` to the relevant [category](packages/pix-icons/src/icons_asset/categories) with a grid size and base paths.
2. Add solid or color layers where appropriate. Use `currentColor` for customizable ink. Follow a neighboring icon for motion and avatar layer conventions.
3. Add the ID to `IconName`. If you created a category, register it in the appropriate gallery group.
4. Check the tile, variants, copied React code, SVG, and PNG. Update the counts in both READMEs when the registry changes.
5. Record the artwork source, any changes, and required attribution. Confirm permission to distribute the artwork before submitting it.

## Artwork and brand rights

Third-party marks belong to their respective owners. Inclusion in PIX does not imply endorsement or transfer trademark rights. Check the [brand usage guide](https://pixicons.xyz/docs#rights) and [third-party notices](packages/pix-icons/THIRD_PARTY_NOTICES.txt) for source and licensing information.

## Feedback

[Report a bug or request an icon](https://github.com/Adochaure/PIX/issues) or [email Aditya](mailto:adityachaure6868@gmail.com). For a rendering issue, include the icon name, selected style, framework version, and a small example.

Made by **Aditya Chaure (Ado)** · [pixicons.xyz](https://pixicons.xyz)
