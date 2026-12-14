import { GithubIcon, HeartIcon } from "./Icons";
import { cn } from "../utils/cn";

interface Props {
  favCount: number;
  showFavs: boolean;
  onToggleFavs: () => void;
  scrolled: boolean;
}

export default function Header({ favCount, showFavs, onToggleFavs, scrolled }: Props) {
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled ? "bg-ink/70 backdrop-blur-xl border-b border-line" : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Motion Hub — home">
          <span className="relative grid h-6 w-6 place-items-center rounded-full bg-acid">
            <span className="ml-[2px] h-0 w-0 border-y-[4.5px] border-l-[7px] border-y-transparent border-l-black" />
          </span>
          <span className="font-display text-[22px] leading-none tracking-tight">
            Motion<span className="italic text-mute transition-colors group-hover:text-acid"> Hub</span>
          </span>
        </a>

        <nav className="flex items-center gap-1 text-[13px] sm:gap-2">
          <a href="#library" className="hidden rounded-full px-3 py-2 text-mute transition-colors hover:text-paper sm:block">
            Library
          </a>
          <button
            onClick={onToggleFavs}
            className={cn(
              "flex items-center gap-2 rounded-full border px-3.5 py-2 transition-colors",
              showFavs ? "border-acid bg-acid text-black" : "border-line text-paper hover:border-paper/40",
            )}
            aria-pressed={showFavs}
          >
            <HeartIcon width={15} height={15} filled={favCount > 0} />
            <span>Saved</span>
            <span className={cn("font-mono text-[11px]", showFavs ? "text-black/70" : "text-mute")}>{favCount}</span>
          </button>
          <a
            href="https://github.com/NamithRN"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Developer GitHub"
            className="grid h-9 w-9 place-items-center rounded-full text-mute transition-colors hover:text-paper"
          >
            <GithubIcon width={17} height={17} />
          </a>
        </nav>
      </div>
    </header>
  );
}
