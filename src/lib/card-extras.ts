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

/**
 * Which colour option a product offers, in the order we describe it on the card.
 * `label` finishes the sentence "Other ___ colours available".
 */
const COLOUR_KINDS: { re: RegExp; label: string }[] = [
  { re: /exterior/i, label: "pod exterior" },
  { re: /top colou?r|tabletop colou?r|table theme|theme colou?r/i, label: "tabletop" },
  { re: /mesh/i, label: "mesh" },
  { re: /body colou?r/i, label: "body" },
  { re: /frame colou?r|steel colou?r|metal leg/i, label: "frame" },
];
const FABRIC = /fabric|cushion/i;
const PU = /^pu\b|pu leather/i;

/** One-line note for cards: "Other sofa colours available", only when there is a real choice. */
function colourNote(p: Product): string | null {
  const cols = p.options.filter((o) => /colou?r/i.test(o) || /^pu( leather)?$/i.test(o));
  // keep only options that really offer 2+ distinct, non-filler values
  const real = cols.filter((o) => {
    const seen = new Set<string>();
    for (const v of p.variants) {
      const val = (v.opts[o] ?? "").trim().toLowerCase();
      if (val && !FILLER.test(val)) seen.add(val);
    }
    return seen.size > 1;
  });
  if (!real.length) return null;

  for (const k of COLOUR_KINDS) if (real.some((o) => k.re.test(o))) return `Other ${k.label} colours available`;

  const fabric = real.some((o) => FABRIC.test(o));
  const pu = real.some((o) => PU.test(o));
  const sofa = /sofa/i.test(p.dept ?? "");
  if (fabric && pu) return "Other fabric & PU leather colours available";
  if (pu) return "Other PU leather colours available";
  if (fabric) return "Other fabric colours available";
  if (sofa) return "Other sofa colours available";
  if (/desk|meeting/i.test(p.dept ?? "")) return "Other tabletop colours available";
  return "Other colours available";
}

/** Chair upholstery for the Material filter. Mesh-back chairs with a PU seat count as both. */
export const MATERIALS = [
  { id: "pu", label: "PU Leather" },
  { id: "fabric", label: "Fabric" },
] as const;
const PU_RE = /\bpu\b|leather/i;
const FABRIC_RE = /fabric|mesh|cushion/i;
const stripTags = (h: string) => h.replace(/<[^>]+>/g, " ");

function materialsOf(p: Product): string[] {
  if (!/chair/i.test(p.dept ?? "")) return [];
  let pu = false, fabric = false;
  for (const o of p.options) {
    if (PU_RE.test(o)) pu = true;
    if (FABRIC_RE.test(o)) fabric = true;
    for (const v of p.variants) {
      const val = v.opts[o] ?? "";
      if (!val || FILLER.test(val)) continue;
      if (PU_RE.test(val)) pu = true;
      if (FABRIC_RE.test(val)) fabric = true;
    }
  }
  if (!pu && !fabric) {
    const t = stripTags(`${p.summary ?? ""} ${p.html ?? ""}`);
    pu = PU_RE.test(t);
    fabric = FABRIC_RE.test(t);
  }
  return [...(pu ? ["pu"] : []), ...(fabric ? ["fabric"] : [])];
}

export type CardExtras = {
  /** upholstery ids ("pu", "fabric"), for the chair Material filter */
  materials: string[];
  image2: string | null;
  /** colour family ids, for the Colour filter */
  colours: string[];
  /** "Other tabletop colours available" etc., or null when there is no real colour choice */
  colourNote: string | null;
};

export function cardExtras(p: Product): CardExtras {
  return { image2: p.images[1] ?? null, colours: familiesOf(p), materials: materialsOf(p), colourNote: colourNote(p) };
}
