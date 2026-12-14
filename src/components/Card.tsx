import { memo, useState } from "react";
import { previewVideo, thumb, type Wallpaper } from "../lib/wallpapers";
import { HeartIcon } from "./Icons";
import { cn } from "../utils/cn";

interface Props {
  w: Wallpaper;
  fav: boolean;
  onFav: (id: number) => void;
  onOpen: (w: Wallpaper) => void;
  delay?: number;
}

function Card({ w, fav, onFav, onOpen, delay = 0 }: Props) {
  const [hover, setHover] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <article
      className="group rise relative"
      style={{ animationDelay: `${delay}ms`, animationDuration: "0.7s" }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setPlaying(false);
      }}
    >
      <button
        onClick={() => onOpen(w)}
        className="relative block aspect-video w-full overflow-hidden rounded-[10px] bg-[#141414] text-left"
        aria-label={`Open ${w.title}`}
      >
        <img
          src={thumb(w, "364x205")}
          srcSet={`${thumb(w, "364x205")} 364w, ${thumb(w, "546x308")} 546w`}
          sizes="(min-width:1536px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          alt={`${w.title} live wallpaper`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04]",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
        {hover && (
          <video
            src={previewVideo(w)}
            autoPlay
            muted
            loop
            playsInline
            onPlaying={() => setPlaying(true)}
            className={cn(
              "absolute inset-0 h-full w-full scale-[1.04] object-cover transition-opacity duration-500",
              playing ? "opacity-100" : "opacity-0",
            )}
          />
        )}
        <span className="pointer-events-none absolute inset-0 rounded-[10px] ring-1 ring-inset ring-white/5 transition-shadow group-hover:ring-acid/60" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span
          className={cn(
            "pointer-events-none absolute left-3 top-3 rounded-full px-2 py-[3px] font-mono text-[10px] font-medium tracking-wider backdrop-blur-md",
            w.has4k ? "bg-acid text-black" : "bg-black/50 text-paper/80",
          )}
        >
          {w.has4k ? "4K" : "HD"}
        </span>
      </button>

      <button
        onClick={() => onFav(w.id)}
        aria-label={fav ? "Remove from saved" : "Save wallpaper"}
        aria-pressed={fav}
        className={cn(
          "absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-black/40 backdrop-blur-md transition-all hover:scale-110",
          fav ? "text-acid opacity-100" : "text-paper opacity-0 focus-visible:opacity-100 group-hover:opacity-100 max-md:opacity-100",
        )}
      >
        <HeartIcon width={15} height={15} filled={fav} />
      </button>

      <div className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
        <h3 className="truncate text-[15px] font-normal tracking-tight text-paper/90 transition-colors group-hover:text-acid">{w.title}</h3>
        <span className="shrink-0 font-mono text-[10px] tracking-widest text-mute">№{String(w.id).padStart(5, "0")}</span>
      </div>
    </article>
  );
}

export default memo(Card);
