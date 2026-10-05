# pix-icons-lib

A React icon library with customizable size and color.

## Install

```bash
npm install pix-icons-lib
```

React 18 or newer is required. With Next.js App Router, use the component from a client component:

```tsx
"use client";

import { Icon } from "pix-icons-lib";

export function Example() {
  return <Icon name="github" className="size-8" color="#7c3aed" />;
}
```

`className` is applied to the icon wrapper, so use your own CSS or utility classes to set any size. The optional `color` prop applies one color to all SVG artwork. If omitted, the icon's original colors are retained.

## Exports

- `Icon`: icon component
- `iconRegistry`: icon metadata and SVGs
- `IconName`: supported icon name type
- `IconGifGridItem`: registry item type

## Build

From this package directory, run `npm run build`. To create a package archive for inspection, run `npm pack`.
