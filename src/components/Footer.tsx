import { ArrowIcon, GithubIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-line">
      <div className="mx-auto max-w-[1800px] px-5 pb-10 pt-20 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">Designed & developed by</p>
            <a
              href="https://namithrn.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex items-start gap-3 font-display text-[clamp(3.4rem,10vw,9rem)] leading-[0.9] tracking-[-0.03em] transition-colors hover:text-acid"
            >
              <span>
                Namith <em>RN</em>
              </span>
              <ArrowIcon dir="ne" className="mt-[0.2em] h-[0.28em] w-[0.28em] shrink-0 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.2} />
            </a>
          </div>

          <div className="flex flex-col justify-end gap-8 lg:col-span-5">
            <div className="flex flex-wrap gap-3">
              <a
                href="https://namithrn.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[14px] transition-colors hover:border-acid hover:text-acid"
              >
                Portfolio <ArrowIcon dir="ne" width={14} height={14} />
              </a>
              <a
                href="https://github.com/NamithRN"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[14px] transition-colors hover:border-acid hover:text-acid"
              >
                <GithubIcon width={15} height={15} /> GitHub
              </a>
            </div>
            <p className="max-w-md text-[13px] leading-relaxed text-mute">
              All wallpapers are hosted by and credited to{" "}
              <a href="https://motionbgs.com" target="_blank" rel="noopener noreferrer" className="text-paper/80 underline decoration-line underline-offset-4 hover:text-acid">
                MotionBGs
              </a>
              . Motion Hub is an independent, minimal browser and is not affiliated with MotionBGs. Previews and downloads load directly from their servers. Wallpapers are fan-made and for personal use.
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-mute sm:flex-row">
          <span>© {new Date().getFullYear()} Motion Hub</span>
          <a href="#top" className="transition-colors hover:text-acid">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
