import type { Metadata } from "next";
import { iconRegistry } from "pix-icons-lib";

export const origin = "https://www.pixicons.xyz";
export const logo = "/pix-logo.jpeg";
export const previewBanner = "/preview_banner.webp";

export const tagline = "Pixel Icon Library";

export const home = {
  path: "/",
  name: "PIX",
  title: `${tagline} | PIX`,
  description: `PIX is a library of ${iconRegistry.length} pixel art icons for React, including animated icons and customizable avatars. Copy React code or download SVG, PNG and transparent GIF files.`,
};

export const docs = {
  path: "/docs",
  name: "React icon guide",
  title: "React icon guide · PIX",
  description: "Learn how to use PIX icons in React. Try live examples for sizing, colors, animation and two-color avatars, with tips for TypeScript and Tailwind CSS.",
};

const categories = [
  ["Interface", "Pixel UI icons", "Build navigation, menus and toolbars with pixel art home, search and grid icons."],
  ["Media", "Pixel media icons", "Find volume controls, microphones and drawing tools for audio players and creative apps."],
  ["Work", "Pixel work and education icons", "Choose folders, files, books and presentation icons for dashboards and learning apps."],
  ["Technology", "Pixel technology icons", "Browse devices, circuit boards and AI tools for developer interfaces and chat apps."],
  ["Lifestyle", "Pixel lifestyle icons", "Find shopping, payment, weather and nature icons for storefronts and everyday apps."],
  ["Brands", "Pixel brand icons", "Browse pixel art logos for software, platforms and programming languages. Check brand guidelines before use."],
  ["Emojis", "Pixel emojis", "Choose faces and hand gestures for chat reactions. Use the “Animated only” filter to find emojis with motion."],
  ["Avatars", "Pixel art avatars", "Customize profile icons with separate colors for the face and linework. Copy the React code or download the artwork."],
];

export const collections = categories.map(([group, name, intro]) => {
  const count = iconRegistry.filter(icon => icon.group === group).length;
  const slug = group.toLowerCase();
  return {
    group, slug, name, intro, count,
    path: `/icons/${slug}`,
    title: `${name} · PIX`,
    description: intro,
  };
});

export function markdownPath(page: typeof home) {
  return page.path === "/" ? "/index.md" : `${page.path}/index.md`;
}

export function pageMetadata(page: typeof home): Metadata {
  const { title, description, path } = page;
  const image = {
    url: previewBanner, type: "image/webp", width: 1200, height: 630, alt: "PIX icon library",
  };
  return {
    title, description,
    alternates: { canonical: path, types: { "text/markdown": markdownPath(page) } },
    openGraph: {
      title, description, url: path, siteName: "PIX", type: "website", images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
