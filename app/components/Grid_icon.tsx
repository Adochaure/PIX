import type { ReactNode } from "react";

export type IconGifGridItem = {
  id: string;
  label?: string;
  svg: ReactNode;
};

type IconGifGridProps = {
  items: IconGifGridItem[];
  className?: string;
};

export default function Grid_icon({ items, className = "" }: IconGifGridProps) {
  return (
    <div
      className={`grid grid-cols-4 border-t border-l border-[color:var(--app-border)] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 ${className}`}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="flex aspect-square items-center justify-center border-r border-b border-[color:var(--app-border)] bg-transparent p-2"
          aria-label={item.label}
        >
          <div className="flex h-18 w-18 items-center justify-center sm:h-24 sm:w-24">
            {item.svg}
          </div>
        </div>
      ))}
    </div>
  );
}
