import { useEffect, useRef, useState } from "react";
import { hdVideo, suggestions, thumb, type Wallpaper } from "../lib/wallpapers";
import { ArrowIcon, SearchIcon } from "./Icons";
import { cn } from "../utils/cn";

interface Props {
  featured: Wallpaper[];
  total: number;
  query: string;
  setQuery: (q: string) => void;
  onSubmit: () => void;
  onOpen: (w: Wallpaper) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

const SLIDE_MS = 9000;

function Layer({ w, active }: { w: Wallpaper; active: boolean }) {
  const [ready, setReady] = useState(false);
  return (
    <div className={cn("absolute inset-0 transition-opacity duration-[1400ms] ease-out", active ? "opacity-100" : "opacity-0")}>
      <img src={thumb(w, "960x540")} alt="" className="absolute inset-0 h-full w-full scale-105 object-cover" />
      <video
        src={hdVideo(w)}
        poster={thumb(w, "960x540")}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onPlaying={() => setReady(true)}
        className={cn(
          "absolute inset-0 h-full w-full scale-105 object-cover transition-opacity duration-1000",
          ready ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}

export default function Hero({ featured, total, query, setQuery, onSubmit, onOpen, inputRef }: Props) {
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    timer.current = window.setTimeout(() => {
      setPrev(idx);
      setIdx((idx + 1) % featured.length);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer.current);
  }, [idx, featured.length]);

  useEffect(() => {
    if (prev === null) return;
    const t = window.setTimeout(() => setPrev(null), 1600);
    return () => window.clearTimeout(t);
  }, [prev]);

  const go = (i: number) => {
    if (i === idx) return;
    setPrev(idx);
    setIdx(i);
  };

  const cur = featured[idx];

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* live backdrop */}
      <div className="absolute inset-0 bg-ink">
        {featured.map((f, i) => (i === idx || i === prev ? <Layer key={f.id} w={f} active={i === idx} /> : null))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1800px] flex-1 flex-col justify-end px-5 pb-8 pt-32 md:px-10">
        <p className="rise mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-paper/70" style={{ animationDelay: "0.1s" }}>
          <span className="h-px w-8 bg-acid" />
          Free · 4K · Direct download
        </p>

        <h1 className="font-display text-[clamp(3.6rem,13.5vw,13rem)] leading-[0.86] tracking-[-0.035em]">
          <span className="rise block" style={{ animationDelay: "0.2s" }}>
            Wallpapers
          </span>
          <span className="rise block" style={{ animationDelay: "0.35s" }}>
            that <em className="pr-[0.08em] text-acid">move.</em>
          </span>
        </h1>

        <div className="rise mt-10 grid items-end gap-8 lg:grid-cols-12" style={{ animationDelay: "0.55s" }}>
          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
              }}
              className="group flex items-center gap-4 border-b border-paper/30 pb-3 transition-colors focus-within:border-acid"
              role="search"
            >
              <SearchIcon width={22} height={22} className="shrink-0 text-paper/60 transition-colors group-focus-within:text-acid" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${total.toLocaleString()} live wallpapers…`}
                aria-label="Search live wallpapers"
                className="w-full bg-transparent font-display text-[clamp(1.6rem,3.4vw,3rem)] leading-tight tracking-tight text-paper outline-none placeholder:text-paper/35 focus-visible:outline-none"
                autoComplete="off"
                spellCheck={false}
              />
              {query ? (
                <button type="button" onClick={() => setQuery("")} className="font-mono text-[11px] uppercase tracking-widest text-mute hover:text-paper">
                  Clear
                </button>
              ) : (
                <kbd className="hidden rounded border border-paper/20 px-2 py-1 font-mono text-[11px] text-paper/50 sm:block">/</kbd>
              )}
            </form>
            <div className="mt-4 flex flex-wrap gap-x-1 gap-y-1 text-[13px]">
              <span className="mr-2 py-1.5 font-mono text-[11px] uppercase tracking-widest text-mute">Try</span>
              {suggestions.slice(0, 8).map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setQuery(s);
                    onSubmit();
                  }}
                  className="rounded-full border border-paper/15 px-3 py-1.5 text-paper/75 backdrop-blur-sm transition-colors hover:border-acid hover:text-acid"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
            <button onClick={() => onOpen(cur)} className="group flex max-w-full items-center gap-4 text-left" aria-label={`Open ${cur.title}`}>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Now playing</span>
                <span className="mt-1 block truncate font-display text-2xl leading-tight transition-colors group-hover:text-acid md:text-3xl">{cur.title}</span>
              </span>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-paper/30 transition-all group-hover:border-acid group-hover:bg-acid group-hover:text-black">
                <ArrowIcon dir="ne" width={18} height={18} />
              </span>
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Featured wallpapers">
              {featured.map((f, i) => (
                <button
                  key={f.id}
                  onClick={() => go(i)}
                  role="tab"
                  aria-selected={i === idx}
                  aria-label={`Show ${f.title}`}
                  className="relative h-6 w-10 sm:w-12"
                >
                  <span className="absolute inset-x-0 top-1/2 h-px bg-paper/25" />
                  {i === idx && (
                    <span
                      key={idx}
                      className="absolute inset-x-0 top-1/2 h-px origin-left bg-acid"
                      style={{ animation: `progress ${SLIDE_MS}ms linear forwards` }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-paper/10 pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          <span>{total.toLocaleString()} wallpapers indexed</span>
          <a href="#library" className="flex items-center gap-2 transition-colors hover:text-acid">
            Browse <ArrowIcon dir="down" width={14} height={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
