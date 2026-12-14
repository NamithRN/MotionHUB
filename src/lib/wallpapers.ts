import raw from "../data/wallpapers.json";

const ORIGIN = "https://motionbgs.com";

type Raw = { i: number; s: string; t: string; h: number; g: string[]; f?: string };

export interface Wallpaper {
  id: number;
  slug: string;
  title: string;
  has4k: boolean;
  tags: string[];
  file: string;
  base: string;
  haystack: string;
  words: string[];
}

const humanize = (s: string) => s.replace(/-/g, " ");

export const wallpapers: Wallpaper[] = (raw as Raw[]).map((r) => {
  const file = r.f ?? `${r.s}.3840x2160`;
  const base = file.replace(/\.\d+x\d+$/, "");
  const tagText = r.g.map(humanize);
  const haystack = `${r.t} ${tagText.join(" ")} ${humanize(r.s)}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ");
  return {
    id: r.i,
    slug: r.s,
    title: r.t,
    has4k: r.h === 1,
    tags: r.g,
    file,
    base,
    haystack,
    words: Array.from(new Set(haystack.split(/\s+/).filter(Boolean))),
  };
});

export const bySlug = new Map(wallpapers.map((w) => [w.slug, w]));

/* ---------- URL builders (all point straight at motionbgs.com) ---------- */
export const thumb = (w: Wallpaper, size: "364x205" | "546x308" | "960x540" = "546x308") =>
  `${ORIGIN}/i/c/${size}/media/${w.id}/${w.file}.jpg`;
export const previewVideo = (w: Wallpaper) => `${ORIGIN}/media/${w.id}/${w.base}.960x540.mp4`;
export const hdVideo = (w: Wallpaper) => `${ORIGIN}/media/${w.id}/${w.base}.1920x1080.mp4`;
export const download4k = (w: Wallpaper) => `${ORIGIN}/dl/4k/${w.id}/`;
export const downloadHd = (w: Wallpaper) => `${ORIGIN}/dl/hd/${w.id}/`;
export const sourcePage = (w: Wallpaper) => `${ORIGIN}/${w.slug}`;

/* ---------- categories ---------- */
export const prettyTag = (t: string) =>
  t
    .split("-")
    .map((p) => (p.length <= 3 && /^(gta|rdr|jdm|lotr|hxh|csgo|pubg)$/.test(p) ? p.toUpperCase() : p[0].toUpperCase() + p.slice(1)))
    .join(" ");

const CATS: [string, string][] = [
  ["anime", "Anime"],
  ["games", "Games"],
  ["nature", "Nature"],
  ["car", "Cars"],
  ["space", "Space"],
  ["cyberpunk", "Cyberpunk"],
  ["fantasy", "Fantasy"],
  ["superhero", "Superhero"],
  ["dark", "Dark"],
  ["sunset", "Sunset"],
  ["animal", "Animals"],
  ["japan", "Japan"],
  ["rain", "Rain"],
  ["horror", "Horror"],
  ["winter", "Winter"],
];

export const categories = [
  { key: "all", label: "All", count: wallpapers.length },
  ...CATS.map(([key, label]) => ({
    key,
    label,
    count: wallpapers.filter((w) => w.tags.includes(key)).length,
  })),
];

export const suggestions = [
  "Cyberpunk",
  "Genshin",
  "Rain",
  "Samurai",
  "Black hole",
  "Porsche",
  "Spider-Man",
  "Forest",
  "Dragon",
  "Zelda",
  "Night city",
  "Ghibli",
];

/* ---------- search ---------- */
function lev1(a: string, b: string): boolean {
  // true if edit distance <= 1
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function score(w: Wallpaper, tokens: string[], fuzzy: boolean): number {
  const title = w.title.toLowerCase();
  let total = 0;
  for (const tk of tokens) {
    let s = 0;
    if (w.words.includes(tk)) s = 4;
    else if (w.words.some((x) => x.startsWith(tk))) s = 3;
    else if (w.haystack.includes(tk)) s = 1.5;
    else if (fuzzy && tk.length >= 4 && w.words.some((x) => lev1(tk, x) || (x.length > 4 && lev1(tk, x.slice(0, tk.length))))) s = 1;
    if (!s) return 0;
    if (title.includes(tk)) s += 2;
    if (w.tags.some((t) => humanize(t) === tk)) s += 1;
    total += s;
  }
  return total;
}

export function search(list: Wallpaper[], query: string): Wallpaper[] {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (!tokens.length) return list;
  for (const fuzzy of [false, true]) {
    const scored: [Wallpaper, number][] = [];
    for (const w of list) {
      const s = score(w, tokens, fuzzy);
      if (s > 0) scored.push([w, s]);
    }
    if (scored.length) {
      scored.sort((a, b) => b[1] - a[1] || b[0].id - a[0].id);
      return scored.map((x) => x[0]);
    }
  }
  return [];
}

export function shuffled<T>(arr: T[], seed: number): T[] {
  const a = arr.slice();
  let s = seed || 1;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
