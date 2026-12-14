const words = ["Anime", "Cyberpunk", "Nature", "Space", "Cars", "Fantasy", "Games", "Sunset", "Rain", "Superhero", "Japan", "Dark"];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="marquee overflow-hidden border-y border-line py-6 md:py-8" aria-hidden>
      <div className="marquee-track flex items-center">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span
                  className={`px-6 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight md:px-10 ${
                    i % 2 ? "italic text-transparent [-webkit-text-stroke:1px_rgba(237,237,235,0.5)]" : "text-paper"
                  }`}
                >
                  {w}
                </span>
                <span className="h-2 w-2 rounded-full bg-acid" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
