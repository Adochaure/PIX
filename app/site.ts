import type { Metadata } from "next";
import { iconRegistry } from "pix-icons-lib";
import { hasAnimation } from "./search";

export const origin = "https://www.pixicons.xyz";
export const logo = "/pix-logo.jpeg";
export const previewBanner = "/preview_banner.webp";

export const tagline = "Free Pixel Art Icons";
export const iconCount = iconRegistry.length;
const emojis = iconRegistry.filter(icon => icon.group === "Emojis");
export const emojiMotionCount = emojis.filter(icon => icon.motionSvg || icon.motionColorSvg).length;

export const home = {
  path: "/",
  name: "PIX",
  title: `${tagline} for React, SVG, PNG & GIF | PIX`,
  description: `PIX is a library of ${iconRegistry.length} pixel art icons for React, including animated icons and customizable avatars. Copy React code or download SVG, PNG and transparent GIF files.`,
};

export const docs = {
  path: "/docs",
  name: "React icon guide",
  title: "React icon guide · PIX",
  description: "Learn how to use PIX icons in React. Try live examples for sizing, colors, animation and two-color avatars, with tips for TypeScript and Tailwind CSS.",
};

const categories = [
  ["Interface", "Pixel art UI icons", "Find arrows for navigation, toggles for forms and status icons for loading, success and errors. Copy React code or download SVG, PNG or GIF files."],
  ["Media", "Pixel media icons", "Find volume controls, microphones and drawing tools for audio players and creative apps."],
  ["Work", "Pixel work and education icons", "Choose folders, files, books and presentation icons for dashboards and learning apps."],
  ["Technology", "Pixel technology icons", "Browse devices, circuit boards and AI tools for developer interfaces and chat apps."],
  ["Lifestyle", "Pixel lifestyle icons", "Find shopping, payment, weather and nature icons for storefronts and everyday apps."],
  ["Brands", "Pixel brand icons", "Browse pixel art logos for software, platforms and programming languages. Check brand guidelines before use."],
  ["Emojis", "Pixel emojis for Discord and chat", `Choose a face or hand gesture and download a transparent PNG. For a looping GIF, pick one of ${emojiMotionCount} animated reactions and set its speed.`],
  ["Avatars", "Pixel art avatars", "Browse pixel portraits, pets, skulls and planets. Download a PNG or animated GIF, or copy the React code."],
];

export const collections = categories.map(([group, name, intro]) => {
  const count = iconRegistry.filter(icon => icon.group === group).length;
  const slug = group.toLowerCase();
  return {
    group, slug, name, intro, count,
    path: `/icons/${slug}`,
    title: group === "Emojis" ? "Pixel Emojis for Discord · PNG & Animated GIF | PIX"
      : group === "Interface" ? "Pixel Art UI Icons · Navigation, Controls & Status | PIX"
      : group === "Avatars" ? "Pixel Art Avatars · PNG & Animated GIF | PIX" : `${name} · PIX`,
    description: intro,
  };
});

const arrows = iconRegistry.filter(icon => /^(arrow|chevron)-/.test(icon.id));
const skulls = iconRegistry.filter(icon => icon.category === "Skull Crew");
const planets = iconRegistry.filter(icon => icon.category === "Planets");
const animals = iconRegistry.filter(icon => icon.category === "Pets" || icon.category === "Animal Reactions");

export const featuredSets = [
  {
    label: "Arrows",
    slug: "pixel-arrows", name: "Pixel arrows and chevrons", parent: "interface",
    title: "Pixel Arrow Icons · SVG, PNG & Animated GIF | PIX",
    description: "Compare pixel arrows and chevrons in a working navigation control. Change the color and speed, copy React code or download SVG, PNG and transparent GIF files.",
    icons: arrows, preview: "arrow-right",
  },
  {
    label: "Skulls",
    slug: "pixel-skulls", name: "Pixel skull icons and avatars", parent: "avatars",
    title: `${skulls.length} Pixel Skull Icons · Animated GIFs & PNGs | PIX`,
    description: `Meet the ${skulls.length} portraits in Skull Crew. Try a two-color palette, preview each skull at profile size and download a transparent PNG or animated GIF.`,
    icons: skulls, preview: "avatar-skull-rift",
  },
  {
    label: "Planets", slug: "pixel-planets", name: "Pixel art planets", parent: "avatars",
    title: "Pixel Art Planet Icons · Earth, Saturn & More | PIX",
    description: `Explore ${planets.length} animated planet icons, from Mercury to imaginary worlds. Preview their rotation and download transparent GIFs, PNGs or SVGs.`,
    icons: planets, preview: "planet-earth",
  },
  {
    label: "Animals", slug: "pixel-animals", name: "Pixel art animals", parent: "avatars",
    title: "Pixel Art Animals · Animated Pets & Reactions | PIX",
    description: `Find ${animals.length} pixel pets and animal reactions for chat or profile pictures. Preview each animation and download a transparent GIF, PNG or SVG.`,
    icons: animals, preview: "avatar-pet-cat",
  },
].map(set => ({ ...set, path: `/collections/${set.slug}`, count: set.icons.length }));

const animatedIcons = iconRegistry.filter(hasAnimation);
const animatedSlug = "animated-pixel-icons";
export const animatedGallery = {
  slug: animatedSlug, path: `/collections/${animatedSlug}`, label: "Animated icons",
  name: "Animated pixel icons", title: "Animated Pixel Icons · Transparent GIFs, SVG & React | PIX",
  description: "Preview animated arrows, loading indicators, emojis and avatars. Adjust the speed, download a transparent GIF or animated SVG, or copy the React code.",
  icons: animatedIcons, count: animatedIcons.length, parent: null, preview: null,
};

export const sets = [...featuredSets, animatedGallery];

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
