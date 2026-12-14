import { categories } from "../lib/wallpapers";
import { SearchIcon } from "./Icons";
import { cn } from "../utils/cn";

export type Sort = "new" | "az" | "shuffle";

interface Props {
  query: string;
  setQuery: (q: string) => void;
  cat: string;
  setCat: (c: string) => void;
  only4k: boolean;
  setOnly4k: (b: boolean) => void;
  sort: Sort;
  setSort: (s: Sort) => void;
  hasQuery: boolean;
}

export default function FilterBar({ query, setQuery, cat, setCat, only4k, setOnly4k, sort, setSort, hasQuery }: Props) {
  return (
    <div className="sticky top-16 z-30 border-b border-line bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1800px] flex-col gap-3 px-5 py-3 md:px-10 lg:flex-row lg:items-center lg:gap-6">
        <label className="group flex items-center gap-2.5 rounded-full border border-line px-4 py-2 transition-colors focus-within:border-acid lg:w-72 lg:shrink-0">
          <SearchIcon width={15} height={15} className="text-mute group-focus-within:text-acid" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search…"
            aria-label="Filter wallpapers"
            className="w-full bg-transparent text-[14px] outline-none placeholder:text-mute focus-visible:outline-none"
          />
        </label>

        <div className="scrollbar-none -mx-5 flex min-w-0 flex-1 gap-1.5 overflow-x-auto px-5 lg:mx-0 lg:px-0" role="tablist" aria-label="Categories">
          {categories.map((c) => (
            <button
              key={c.key}
              role="tab"
              aria-selected={cat === c.key}
              onClick={() => setCat(c.key)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] transition-colors",
                cat === c.key ? "bg-paper text-black" : "text-mute hover:text-paper",
              )}
            >
              {c.label}
              <span className={cn("font-mono text-[10px]", cat === c.key ? "text-black/50" : "text-mute/60")}>{c.count}</span>
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2 text-[13px]">
          <button
            onClick={() => setOnly4k(!only4k)}
            aria-pressed={only4k}
            className={cn(
              "rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors",
              only4k ? "border-acid bg-acid text-black" : "border-line text-mute hover:text-paper",
            )}
          >
            4K ONLY
          </button>
          <div className="flex rounded-full border border-line p-0.5" role="group" aria-label="Sort">
            {(
              [
                ["new", hasQuery ? "Best" : "New"],
                ["az", "A–Z"],
                ["shuffle", "Shuffle"],
              ] as [Sort, string][]
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setSort(k)}
                aria-pressed={sort === k}
                className={cn("rounded-full px-3 py-1 transition-colors", sort === k ? "bg-paper/10 text-paper" : "text-mute hover:text-paper")}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
