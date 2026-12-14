import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import FilterBar, { type Sort } from "./components/FilterBar";
import Card from "./components/Card";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import { bySlug, categories, prettyTag, search, shuffled, suggestions, wallpapers, type Wallpaper } from "./lib/wallpapers";

const PAGE = 24;
const FAV_KEY = "motionhub:favs";

function loadFavs(): Set<number> {
  try {
    return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

const slugFromHash = () => {
  const m = window.location.hash.match(/^#w=([a-z0-9-]+)/i);
  return m ? m[1] : null;
};

// a varied set of fresh 4K picks for the hero
const featured: Wallpaper[] = (() => {
  const picks = ["nature", "cyberpunk", "space", "car", "fantasy", "anime"];
  const out: Wallpaper[] = [];
  for (const p of picks) {
    const w = wallpapers.find((x) => x.has4k && x.tags.includes(p) && !out.includes(x));
    if (w) out.push(w);
  }
  return out.length ? out : wallpapers.slice(0, 6);
})();

export default function App() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [only4k, setOnly4k] = useState(false);
  const [sort, setSort] = useState<Sort>("new");
  const [seed, setSeed] = useState(1);
  const [showFavs, setShowFavs] = useState(false);
  const [favs, setFavs] = useState<Set<number>>(loadFavs);
  const [openSlug, setOpenSlug] = useState<string | null>(() => slugFromHash());
  const [visible, setVisible] = useState(PAGE);
  const [scrolled, setScrolled] = useState(false);

  const heroInput = useRef<HTMLInputElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);

  /* ---------- derived list ---------- */
  const hasQuery = query.trim().length > 0;
  const filtered = useMemo(() => {
    let list = wallpapers;
    if (cat !== "all") list = list.filter((w) => w.tags.includes(cat));
    if (only4k) list = list.filter((w) => w.has4k);
    if (showFavs) list = list.filter((w) => favs.has(w.id));
    if (hasQuery) list = search(list, query);
    if (sort === "az") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "shuffle") list = shuffled(list, seed);
    return list;
  }, [cat, only4k, showFavs, favs, query, hasQuery, sort, seed]);

  useEffect(() => setVisible(PAGE), [cat, only4k, showFavs, query, sort, seed]);

  /* ---------- favourites ---------- */
  const toggleFav = useCallback((id: number) => {
    setFavs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem(FAV_KEY, JSON.stringify([...next]));
      return next;
    });
  }, []);

  /* ---------- modal ---------- */
  const open = useCallback((w: Wallpaper) => {
    setOpenSlug(w.slug);
    history.replaceState(null, "", `#w=${w.slug}`);
  }, []);
  const close = useCallback(() => {
    setOpenSlug(null);
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }, []);
  const current = openSlug ? bySlug.get(openSlug) ?? null : null;
  const curIdx = current ? filtered.findIndex((w) => w.id === current.id) : -1;
  const step = (d: number) => {
    const n = filtered[curIdx + d];
    if (n) open(n);
  };
  const onPrev = curIdx > 0 ? () => step(-1) : undefined;
  const onNext = curIdx >= 0 && curIdx < filtered.length - 1 ? () => step(1) : undefined;
  // make sure the next items are rendered
  useEffect(() => {
    if (curIdx >= visible - 4) setVisible((v) => v + PAGE);
  }, [curIdx, visible]);

  /* ---------- misc behaviours ---------- */
  const scrollToLibrary = useCallback(() => {
    document.getElementById("library")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(t.tagName) && !openSlug) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => heroInput.current?.focus(), 250);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSlug]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es[0].isIntersecting && setVisible((v) => v + PAGE), { rootMargin: "900px" });
    io.observe(el);
    return () => io.disconnect();
  }, [filtered.length, visible]);

  const onTag = (tag: string) => {
    close();
    setCat("all");
    setShowFavs(false);
    setOnly4k(false);
    setQuery(prettyTag(tag));
    setTimeout(scrollToLibrary, 50);
  };

  const reset = () => {
    setQuery("");
    setCat("all");
    setOnly4k(false);
    setShowFavs(false);
  };

  const shown = filtered.slice(0, visible);
  const title = showFavs ? "Saved" : hasQuery ? `“${query.trim()}”` : cat === "all" ? "The library" : categories.find((c) => c.key === cat)?.label;

  return (
    <div className="grain relative min-h-screen bg-ink text-paper">
      <Header
        favCount={favs.size}
        showFavs={showFavs}
        scrolled={scrolled}
        onToggleFavs={() => {
          setShowFavs((s) => !s);
          setTimeout(scrollToLibrary, 30);
        }}
      />

      <Hero
        featured={featured}
        total={wallpapers.length}
        query={query}
        setQuery={setQuery}
        onSubmit={scrollToLibrary}
        onOpen={open}
        inputRef={heroInput}
      />

      <Marquee />

      <main id="library" className="scroll-mt-0">
        <div className="mx-auto max-w-[1800px] px-5 pb-10 pt-20 md:px-10 md:pt-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
                {showFavs ? "Your collection" : hasQuery ? "Search results" : "Browse"}
              </p>
              <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.03em] break-words">{title}</h2>
            </div>
            <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-mute">
              <span className="text-paper">{filtered.length.toLocaleString()}</span> {filtered.length === 1 ? "wallpaper" : "wallpapers"}
              {sort === "shuffle" && (
                <button onClick={() => setSeed((s) => s + 1)} className="ml-4 text-acid underline underline-offset-4">
                  Reshuffle
                </button>
              )}
            </p>
          </div>
        </div>

        <FilterBar
          query={query}
          setQuery={setQuery}
          cat={cat}
          setCat={setCat}
          only4k={only4k}
          setOnly4k={setOnly4k}
          sort={sort}
          setSort={setSort}
          hasQuery={hasQuery}
        />

        <div className="mx-auto max-w-[1800px] px-5 pt-10 md:px-10">
          {shown.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {shown.map((w, i) => (
                  <Card key={w.id} w={w} fav={favs.has(w.id)} onFav={toggleFav} onOpen={open} delay={(i % PAGE % 6) * 60} />
                ))}
              </div>
              <div ref={sentinel} className="mt-16 flex justify-center">
                {visible < filtered.length ? (
                  <button
                    onClick={() => setVisible((v) => v + PAGE * 2)}
                    className="rounded-full border border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute transition-colors hover:border-acid hover:text-acid"
                  >
                    Load more · {(filtered.length - visible).toLocaleString()} left
                  </button>
                ) : (
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">— End of the reel —</p>
                )}
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-xl py-28 text-center">
              <p className="font-display text-5xl tracking-tight md:text-6xl">
                {showFavs && !hasQuery ? "Nothing saved yet." : "No frames found."}
              </p>
              <p className="mt-4 text-mute">
                {showFavs && !hasQuery ? "Tap the heart on any wallpaper to keep it here." : "Try a different word, or loosen the filters."}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {suggestions.slice(0, 6).map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      reset();
                      setQuery(s);
                    }}
                    className="rounded-full border border-line px-4 py-2 text-[13px] text-paper/75 transition-colors hover:border-acid hover:text-acid"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button onClick={reset} className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-acid underline underline-offset-4">
                Reset filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {current && (
        <Modal
          key="modal"
          w={current}
          fav={favs.has(current.id)}
          onFav={toggleFav}
          onClose={close}
          onPrev={onPrev}
          onNext={onNext}
          onTag={onTag}
          position={curIdx >= 0 ? `${String(curIdx + 1).padStart(2, "0")} / ${filtered.length.toLocaleString()}` : undefined}
        />
      )}
    </div>
  );
}
