import type { Product } from "@/lib/catalog";

/** Colour families used for the collection Colour filter and the little colour dots on cards. */
export const COLOUR_FAMILIES = [
  { id: "black", label: "Black", hex: "#1f2024", re: /black|charcoal/ },
  { id: "white", label: "White", hex: "#f4f4f2", re: /white|ivory/ },
  { id: "grey", label: "Grey", hex: "#9aa0a8", re: /gr[ae]y|silver/ },
  { id: "wood", label: "Brown & wood", hex: "#a9774a", re: /maple|cherry|walnut|oak|\bash\b|teak|beech|wood|brown|mahogany|wenge|coffee/ },
  { id: "blue", label: "Blue", hex: "#2f5d9e", re: /blue|navy|azure|teal/ },
  { id: "green", label: "Green", hex: "#4f7d4a", re: /green|matcha|olive/ },
  { id: "red", label: "Red", hex: "#b3302b", re: /\bred\b|burgundy|maroon/ },
  { id: "yellow", label: "Yellow & orange", hex: "#e0a21f", re: /yellow|orange|pumpkin|mustard/ },
  { id: "beige", label: "Beige", hex: "#d8c7a6", re: /beige|cream|sand|khaki/ },
] as const;

const FILLER = /contact|message|kindly|other colou?r|enquire|inquire/;
const isColourOpt = (o: string) => /colou?r/i.test(o);

/** Colour families (in order of first appearance) found in a product's colour options. */
function familiesOf(p: Product): string[] {
  const cols = p.options.filter(isColourOpt);
  const out: string[] = [];
  for (const v of p.variants) {
    for (const o of cols) {
      const val = (v.opts[o] ?? "").toLowerCase();
      if (!val || FILLER.test(val)) continue;
      const fam = COLOUR_FAMILIES.find((f) => f.re.test(val));
      if (fam && !out.includes(fam.id)) out.push(fam.id);
    }
  }
  return out;
}

const DIMS = /\d{2,4}\s*(?:W|D|H|L|dia)\b(?:\s*[x×]\s*\d{2,4}\s*(?:W|D|H|L|dia)\b){0,2}\s*(?:mm|cm)?/i;
/** "1800W x 900D mm" read out of a product name, or null when the name has no size. */
export function dimsFromName(name: string): string | null {
  const m = name.match(DIMS);
  if (!m) return null;
  const s = m[0].replace(/\s+/g, " ").replace(/\s*[x×]\s*/gi, " x ").trim();
  return /(mm|cm)$/i.test(s) ? s : `${s} mm`;
}

/** Real shades for the colour names the catalogue uses. A name not listed here gets no dot, so a dot is never a guess. */
const SHADES: Record<string, string> = {
  black: "#1f2024", "black glory": "#1b1b1f", "full black": "#1f2024", white: "#f5f5f3", ivory: "#f1ead8",
  maple: "#e0c08c", ash: "#cfc3ae", "light ash": "#dcd2c0", "boras ash": "#c9bda8", "grey ash": "#bdb6a8",
  walnut: "#6b4a35", "dark walnut": "#4a3426", cherry: "#a8512f", oak: "#b88b58", "salvage oak": "#9c8a74",
  brown: "#7a4b2a", beige: "#d9c8a4", biege: "#d9c8a4", capuccino: "#a98b6c", cappuccino: "#a98b6c",
  caramel: "#c68642", cinnamon: "#a65a2e", red: "#c0302b", wine: "#6e1f2e", maroon: "#6e1f2e",
  yellow: "#f0c419", mustard: "#d4a017", lemon: "#f3e45b", maize: "#f1d56a", orange: "#f07c1f",
  pumpkin: "#e8731d", squash: "#f28c28", grey: "#8e949c", gray: "#8e949c", "light grey": "#c3c7cc",
  "dark grey": "#52575e", charcoal: "#3a3d42", "charcoal grey": "#3a3d42", silver: "#b9bec4",
  blue: "#2f5fa8", navy: "#1d2b53", "dark blue": "#1f3b78", "light blue": "#8fb8e6", "sky blue": "#7fb7e5",
  azure: "#3a8fd9", "palace blue": "#2a4d9b", "ocean blue": "#1f6f9f", green: "#3f8a4d", "apple green": "#8cc63f",
  teal: "#3f8f8f", "dusty teal": "#6aa3a3", moss: "#6b7b3a", matcha: "#9fb36a", pink: "#e58fb0", purple: "#7a4a9c",
};
const SKIP_WORDS = new Set(["tone", "top", "linoleum", "two", "colour", "color", "and", "with", "freen"]);

/** One colour name (e.g. "Maple-Dark Grey", "Red (V01)") as a CSS background, or null if any part is unknown. */
function shadeOf(raw: string): string | null {
  const words = raw.toLowerCase().replace(/[()]/g, " ").split(/[^a-z0-9]+/).filter(Boolean);
  const hexes: string[] = [];
  let i = 0;
  while (i < words.length) {
    const w = words[i];
    if (SKIP_WORDS.has(w) || /\d/.test(w)) { i++; continue; }
    let hit = 0;
    for (let n = Math.min(2, words.length - i); n >= 1; n--) {
      if (SHADES[words.slice(i, i + n).join(" ")]) { hit = n; break; }
    }
    if (!hit) return null;
    hexes.push(SHADES[words.slice(i, i + hit).join(" ")]);
    i += hit;
  }
  const uniq = hexes.filter((h, k) => hexes.indexOf(h) === k).slice(0, 3);
  if (uniq.length === 0) return null;
  if (uniq.length === 1) return uniq[0];
  const step = 100 / uniq.length;
  return `linear-gradient(90deg, ${uniq.map((h, k) => `${h} ${k * step}% ${(k + 1) * step}%`).join(", ")})`;
}

/** Dots for a card: only when the product offers 2+ colours and every colour name is one we know exactly. */
function dotsOf(p: Product): string[] {
  const opt = p.options.find(isColourOpt);
  if (!opt) return [];
  const names = [...new Set(p.variants.map((v) => (v.opts[opt] ?? "").trim()).filter((v) => v && !FILLER.test(v.toLowerCase())))];
  const dots: string[] = [];
  for (const n of names) {
    const d = shadeOf(n);
    if (!d) return [];
    if (!dots.includes(d)) dots.push(d);
  }
  return dots.length >= 2 ? dots.slice(0, 4) : [];
}

export type CardExtras = {
  image2: string | null;
  dims: string | null;
  /** up to 4 CSS backgrounds (a hex, or a two-tone gradient) */
  dots: string[];
  /** colour family ids, for the Colour filter */
  colours: string[];
};

export function cardExtras(p: Product): CardExtras {
  const sw = p.swatches ? Object.values(p.swatches).filter((h) => /^#[0-9a-f]{3,8}$/i.test(h)) : [];
  return {
    image2: p.images[1] ?? null,
    dims: dimsFromName(p.name),
    dots: sw.length >= 2 ? sw.slice(0, 4) : dotsOf(p),
    colours: familiesOf(p),
  };
}
