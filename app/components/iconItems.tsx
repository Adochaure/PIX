import type { IconGifGridItem } from "./Grid_icon";

const iconItems: IconGifGridItem[] = [
  {
    id: "spark",
    label: "Spark",
    svg: (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
        <path
          d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    id: "heart",
    label: "Heart",
    svg: (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
        <path
          d="M12 21s-7-4.4-9.3-8.5C.7 9 2.5 5.5 6.1 4.8c2-.4 3.7.4 4.9 2 1.2-1.6 2.9-2.4 4.9-2 3.6.7 5.4 4.2 3.4 7.7C19 16.6 12 21 12 21z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    id: "camera",
    label: "Camera",
    svg: (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
        <path
          d="M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm8 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    id: "music",
    label: "Music",
    svg: (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
        <path
          d="M14 3v11.2a3.5 3.5 0 1 1-2-3.2V7.2l8-2V13h-2V4.8L14 6v-3z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export default iconItems;
