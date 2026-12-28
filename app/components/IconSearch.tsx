import { useEffect, useRef } from "react";
import { Icon } from "pix-icons-lib";

type IconSearchProps = {
  query: string;
  onQueryChange: (query: string) => void;
  placeholder?: string;
};

export default function IconSearch({ query, onQueryChange, placeholder = "Search icons or brands" }: IconSearchProps) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey ||
          document.querySelector("dialog[open]") ||
          (event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]"))) return;
      event.preventDefault();
      input.current?.focus();
      input.current?.select();
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <div role="search" className="order-first col-span-2 flex w-full min-w-0 justify-self-center sm:order-none sm:col-span-1 sm:max-w-xl">
      <div className="flex w-full min-w-0 items-center gap-3 border-2 border-[var(--ink)] bg-white px-3 shadow-[4px_4px_0_var(--ink)] focus-within:shadow-[4px_4px_0_#78ae40] sm:px-4">
      <Icon name="search" animated={false} className="size-6" />
      <input id="icon-search" ref={input} type="search" value={query} aria-label="Search icons"
        aria-keyshortcuts="/" autoComplete="off" enterKeyHint="search" placeholder={placeholder}
        onChange={event => onQueryChange(event.target.value)}
        onKeyDown={event => {
          if (event.key === "Escape") onQueryChange("");
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            const gallery = document.getElementById("gallery");
            gallery?.focus({ preventScroll: true });
            gallery?.scrollIntoView();
          }
        }}
        className="peer h-10 min-w-0 flex-1 scroll-mt-28 text-base outline-none placeholder:text-black/55 [&::-webkit-search-cancel-button]:hidden" />
      {query ? (
        <button type="button" className="grid size-10 place-items-center hover:bg-black/5" aria-label="Clear search"
          onClick={() => { onQueryChange(""); input.current?.focus(); }}>
          <Icon name="close" animated={false} className="size-5" />
        </button>
      ) : (
        <kbd aria-hidden="true"
          className="hidden size-6 select-none place-items-center border border-[var(--app-border)] bg-[var(--app-bg)] font-mono text-sm font-medium leading-none text-black/60 shadow-[0_2px_0_var(--app-border)] peer-focus:hidden sm:grid">
          /
        </kbd>
      )}
      </div>
    </div>
  );
}
