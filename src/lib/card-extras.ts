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

export type CardExtras = {
  image2: string | null;
  dims: string | null;
  /** up to 4 hex colours, only when a product really offers 2+ colours */
  dots: string[];
  /** colour family ids, for the Colour filter */
  colours: string[];
  /** has variants: the card can't add it to the quote without the shopper choosing */
  needsOptions: boolean;
};

export function cardExtras(p: Product): CardExtras {
  const fams = familiesOf(p);
  const sw = p.swatches ? Object.values(p.swatches).filter((h) => /^#[0-9a-f]{3,8}$/i.test(h)) : [];
  const dots = sw.length >= 2 ? sw.slice(0, 4) : fams.length >= 2 ? fams.slice(0, 4).map((id) => COLOUR_FAMILIES.find((f) => f.id === id)!.hex) : [];
  return {
    image2: p.images[1] ?? null,
    dims: dimsFromName(p.name),
    dots,
    colours: fams,
    needsOptions: p.variants.length > 0,
  };
}
