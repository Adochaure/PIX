"use client";

import { useMemo, useState } from "react";
import Grid_icon from "./Grid_icon";
import Hero from "./Hero";
import iconItems from "./iconItems";

const categories = ["All", ...new Set(iconItems.map((item) => item.category).filter((category): category is string => Boolean(category)))];

export default function IconLibrary() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return iconItems.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        `${item.id} ${item.label ?? ""} ${item.category ?? ""}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <>
      <Hero query={query} onQueryChange={setQuery} />
      <section className="px-4 pb-8 md:px-6" aria-label="Browse icons">
        <div className="mb-4 flex flex-wrap gap-2" aria-label="Icon categories">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`border border-[color:var(--app-border)] px-4 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-[#2d2d2d] text-white"
                    : "bg-transparent text-black hover:bg-black/5"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <p className="mb-3 text-sm text-black/60" aria-live="polite">
          {filteredItems.length} {filteredItems.length === 1 ? "icon" : "icons"}
        </p>
        {filteredItems.length > 0 ? (
          <Grid_icon items={filteredItems} />
        ) : (
          <p className="border border-[color:var(--app-border)] p-8 text-center text-black/60">
            No icons match your search. Try another name or category.
          </p>
        )}
      </section>
    </>
  );
}
