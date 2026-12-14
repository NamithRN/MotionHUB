import { useCallback, useEffect, useRef, useState } from "react";
import {
  download4k,
  downloadHd,
  hdVideo,
  prettyTag,
  previewVideo,
  sourcePage,
  thumb,
  type Wallpaper,
} from "../lib/wallpapers";
import { ArrowIcon, CloseIcon, DownloadIcon, ExpandIcon, HeartIcon, LinkIcon } from "./Icons";
import { cn } from "../utils/cn";

interface Props {
  w: Wallpaper;
  fav: boolean;
  onFav: (id: number) => void;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onTag: (tag: string) => void;
  position?: string;
}

export default function Modal({ w, fav, onFav, onClose, onPrev, onNext, onTag, position }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [started, setStarted] = useState<"4k" | "hd" | null>(null);

  useEffect(() => {
    setFallback(false);
    setReady(false);
    setPaused(false);
    setStarted(null);
  }, [w.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev?.();
      else if (e.key === "ArrowRight") onNext?.();
      else if (e.key === " " && (e.target as HTMLElement).tagName !== "BUTTON") {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, onPrev, onNext]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }, []);

  const fullscreen = () => {
    const v = videoRef.current;
    if (v?.requestFullscreen) v.requestFullscreen();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(w.has4k ? download4k(w) : downloadHd(w));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  };

  const start = (k: "4k" | "hd") => {
    setStarted(k);
    setTimeout(() => setStarted(null), 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto" role="dialog" aria-modal="true" aria-label={w.title}>
      <div className="fade fixed inset-0 bg-black/85 backdrop-blur-2xl" onClick={onClose} />

      <div className="pop relative z-10 my-0 w-full max-w-[1500px] px-4 pb-10 pt-4 md:px-8 md:pt-6">
        {/* top controls */}
        <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          <span>{position}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onPrev}
              disabled={!onPrev}
              aria-label="Previous wallpaper"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-paper transition-colors hover:border-paper/40 disabled:opacity-25"
            >
              <ArrowIcon dir="left" width={16} height={16} />
            </button>
            <button
              onClick={onNext}
              disabled={!onNext}
              aria-label="Next wallpaper"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-paper transition-colors hover:border-paper/40 disabled:opacity-25"
            >
              <ArrowIcon dir="right" width={16} height={16} />
            </button>
            <button
              onClick={onClose}
              aria-label="Close"
              className="ml-1 grid h-10 w-10 place-items-center rounded-full bg-paper text-black transition-transform hover:scale-105"
            >
              <CloseIcon width={16} height={16} />
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
          {/* player */}
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#111] ring-1 ring-white/10">
            <img src={thumb(w, "960x540")} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <video
              key={`${w.id}-${fallback}`}
              ref={videoRef}
              src={fallback ? previewVideo(w) : hdVideo(w)}
              poster={thumb(w, "960x540")}
              autoPlay
              muted
              loop
              playsInline
              onPlaying={() => setReady(true)}
              onError={() => !fallback && setFallback(true)}
              onClick={togglePlay}
              className={cn("absolute inset-0 h-full w-full cursor-pointer object-cover transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
            />
            {!ready && (
              <div className="absolute inset-0 grid place-items-center">
                <span className="h-8 w-8 animate-spin rounded-full border border-paper/20 border-t-acid" />
              </div>
            )}
            <div className="absolute bottom-3 right-3 flex gap-2">
              <button
                onClick={togglePlay}
                className="rounded-full bg-black/55 px-3.5 py-2 font-mono text-[11px] uppercase tracking-widest text-paper backdrop-blur-md transition-colors hover:bg-black/75"
              >
                {paused ? "Play" : "Pause"}
              </button>
              <button
                onClick={fullscreen}
                aria-label="Fullscreen preview"
                className="grid h-9 w-9 place-items-center rounded-full bg-black/55 text-paper backdrop-blur-md transition-colors hover:bg-black/75"
              >
                <ExpandIcon width={15} height={15} />
              </button>
            </div>
          </div>

          {/* info */}
          <aside className="flex flex-col">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">№{String(w.id).padStart(5, "0")} · Live wallpaper</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.95] tracking-tight">{w.title}</h2>

            {w.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {w.tags.slice(0, 8).map((t) => (
                  <button
                    key={t}
                    onClick={() => onTag(t)}
                    className="rounded-full border border-line px-3 py-1 text-[12px] text-paper/70 transition-colors hover:border-acid hover:text-acid"
                  >
                    {prettyTag(t)}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-col gap-2.5">
              {w.has4k && (
                <a
                  href={download4k(w)}
                  download
                  rel="noopener"
                  onClick={() => start("4k")}
                  className="group flex items-center justify-between rounded-xl bg-acid px-5 py-4 text-black transition-transform hover:-translate-y-0.5"
                >
                  <span>
                    <span className="block text-[17px] font-medium leading-tight">{started === "4k" ? "Download started…" : "Download 4K"}</span>
                    <span className="block font-mono text-[11px] opacity-60">3840×2160 · MP4</span>
                  </span>
                  <DownloadIcon width={22} height={22} className="transition-transform group-hover:translate-y-0.5" />
                </a>
              )}
              <a
                href={downloadHd(w)}
                download
                rel="noopener"
                onClick={() => start("hd")}
                className={cn(
                  "group flex items-center justify-between rounded-xl px-5 py-4 transition-transform hover:-translate-y-0.5",
                  w.has4k ? "border border-line text-paper hover:border-paper/40" : "bg-acid text-black",
                )}
              >
                <span>
                  <span className="block text-[17px] font-medium leading-tight">{started === "hd" ? "Download started…" : "Download HD"}</span>
                  <span className="block font-mono text-[11px] opacity-60">1920×1080 · MP4</span>
                </span>
                <DownloadIcon width={22} height={22} className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-[13px]">
              <button
                onClick={() => onFav(w.id)}
                aria-pressed={fav}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-xl border px-3 py-3 transition-colors",
                  fav ? "border-acid text-acid" : "border-line text-paper/80 hover:border-paper/40",
                )}
              >
                <HeartIcon width={15} height={15} filled={fav} />
                {fav ? "Saved" : "Save"}
              </button>
              <button
                onClick={copy}
                className="flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-3 text-paper/80 transition-colors hover:border-paper/40"
              >
                <LinkIcon width={15} height={15} />
                {copied ? "Copied" : "Copy link"}
              </button>
              <a
                href={sourcePage(w)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-3 text-paper/80 transition-colors hover:border-paper/40"
              >
                Source
                <ArrowIcon dir="ne" width={14} height={14} />
              </a>
            </div>

            <div className="mt-8 border-t border-line pt-5 text-[13px] leading-relaxed text-mute">
              <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/60">Apply it</p>
              Windows — <a className="text-paper/80 underline decoration-line underline-offset-4 hover:text-acid" href="https://rocksdanister.github.io/lively/" target="_blank" rel="noopener noreferrer">Lively Wallpaper</a>
              <br />
              macOS — <a className="text-paper/80 underline decoration-line underline-offset-4 hover:text-acid" href="https://wallper.app/" target="_blank" rel="noopener noreferrer">Wallper</a> or any video-wallpaper app.
              <p className="mt-4 hidden font-mono text-[10px] uppercase tracking-widest text-mute/70 md:block">← → navigate · Space pause · Esc close</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
