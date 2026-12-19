import type { Metadata } from "next";
import { iconRegistry } from "pix-icons-lib";

export const origin = "https://pixicons.xyz";
export const logo = "/pix-logo.jpeg";

export const home = {
  path: "/",
  name: "PIX",
  title: "PIX | Pixel Icons for React, SVG and PNG",
  description: `Explore ${iconRegistry.length} pixel art icons for React. Preview animations, customize two-color avatars, copy JSX or SVG, and download PNG files.`,
};

export const docs = {
  path: "/docs",
  name: "React icon guide",
  title: "React Pixel Icons Guide | PIX Documentation",
  description: "Install pix-icons-lib and use React pixel icons with TypeScript, CSS or Tailwind. Try live examples for colors, size, animation and two-color avatars.",
};

const categories = [
  ["Interface", "Pixel UI icons", "Build navigation, menus and toolbars with pixel art home, search and grid icons."],
  ["Media", "Pixel media icons", "Find volume controls, microphones and drawing tools for audio players and creative apps."],
  ["Work", "Pixel work and education icons", "Choose folders, files, books and presentation icons for dashboards and learning apps."],
  ["Technology", "Pixel technology icons", "Browse devices, circuit boards and AI tools for developer interfaces and chat apps."],
  ["Lifestyle", "Pixel lifestyle icons", "Find shopping, payment, weather and nature icons for storefronts and everyday apps."],
  ["Brands", "Pixel brand icons", "Browse pixel art logos for software, platforms and programming languages. Check brand guidelines before use."],
  ["Emojis", "Pixel emoji icons", "Pick pixel faces and hand gestures for chat reactions. Filter by Animated only to preview motion."],
  ["Avatars", "Pixel art avatars", "Customize profile icons with separate colors for the face and linework. Copy the React code or download the artwork."],
];

export const collections = categories.map(([group, name, intro]) => {
  const count = iconRegistry.filter(icon => icon.group === group).length;
  const slug = group.toLowerCase();
  return {
    group, slug, name, intro, count,
    path: `/icons/${slug}`,
    title: `${name} for React, SVG and PNG | PIX`,
    description: `${intro} Explore ${count} icons in PIX.`,
  };
});

export function pageMetadata(page: typeof home): Metadata {
  const { title, description, path } = page;
  const image = {
    url: "/preview_banner.png", width: 1200, height: 630, alt: "PIX pixel icon library",
  };
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, siteName: "PIX", type: "website", images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
