import factsJson from "@/data/safe-facts.json";

type Feature = { k: string; t: string; d: string };
export type SafeFacts = {
  ext?: [number, number, number]; // H, W, D in mm
  int?: [number, number, number];
  kg?: number;
  fire?: string;
  lock?: string;
  filing?: number;
  features: Feature[];
};

const facts = factsJson as unknown as Record<string, SafeFacts>;
export const safeFactsOf = (slug: string) => facts[slug];

const ICONS: Record<string, React.ReactNode> = {
  fire: <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z" />,
  door: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  body: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  bolts: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
      <circle cx="4" cy="7" r="1" />
      <circle cx="4" cy="12" r="1" />
      <circle cx="4" cy="17" r="1" />
    </>
  ),
  relock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  lock: (
    <>
      <circle cx="5" cy="12" r="3" />
      <circle cx="12" cy="12" r="3" />
      <circle cx="19" cy="12" r="3" />
    </>
  ),
  storage: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M4 12h16M10 16h4" />
    </>
  ),
  floor: <path d="M12 4v10m0 0l-4-4m4 4l4-4M5 19h14" />,
  warranty: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5L8 21l4-2 4 2-1-7.5" />
    </>
  ),
};

function Icon({ k }: { k: string }) {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[k] ?? ICONS.door}
    </svg>
  );
}

/** Front view drawn to scale from the real H x W (mm). Illustrative: it shows size, not the exact look. */
function SizeDiagram({ ext, filing, name }: { ext: [number, number, number]; filing?: number; name: string }) {
  const [h, w, d] = ext;
  const maxW = 260;
  const maxH = 300;
  const s = Math.min(maxW / w, maxH / h);
  const bw = Math.round(w * s);
  const bh = Math.round(h * s);
  const padL = 48;
  const padT = 40;
  const vw = padL + bw + 24;
  const vh = padT + bh + 56;
  const inset = Math.max(5, Math.round(Math.min(bw, bh) * 0.07));
  const dx = padL + inset;
  const dy = padT + inset;
  const dw = bw - inset * 2;
  const dh = bh - inset * 2;
  const rows = filing && filing > 0 ? filing : 0;
  const text = "fill-[#16181d] font-semibold";
  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} role="img" aria-label={`${name}: ${w} mm wide, ${h} mm high, ${d} mm deep`} className="h-auto w-full max-w-[360px]">
      <rect x={padL} y={padT} width={bw} height={bh} rx="6" fill="#4a4d52" stroke="#2b2d30" strokeWidth="2" />
      {rows ? (
        Array.from({ length: rows }).map((_, i) => {
          const gap = 4;
          const rh = (dh - gap * (rows - 1)) / rows;
          const y = dy + i * (rh + gap);
          return (
            <g key={i}>
              <rect x={dx} y={y} width={dw} height={rh} rx="3" fill="#5c6066" stroke="#2b2d30" strokeWidth="1.5" />
              <rect x={dx + dw / 2 - 14} y={y + rh / 2 - 2} width="28" height="4" rx="2" fill="#b9bec4" />
            </g>
          );
        })
      ) : (
        <>
          <rect x={dx} y={dy} width={dw} height={dh} rx="4" fill="#5c6066" stroke="#2b2d30" strokeWidth="1.5" />
          <circle cx={dx + dw * 0.5} cy={dy + dh * 0.5} r={Math.max(8, Math.min(dw, dh) * 0.16)} fill="#b9bec4" stroke="#2b2d30" strokeWidth="1.5" />
          <circle cx={dx + dw * 0.5} cy={dy + dh * 0.5} r={Math.max(3, Math.min(dw, dh) * 0.05)} fill="#3a3d41" />
        </>
      )}
      <g stroke="#16181d" strokeWidth="1.5" fill="none">
        <line x1={padL} y1="22" x2={padL + bw} y2="22" />
        <line x1={padL} y1="16" x2={padL} y2="28" />
        <line x1={padL + bw} y1="16" x2={padL + bw} y2="28" />
        <line x1="24" y1={padT} x2="24" y2={padT + bh} />
        <line x1="18" y1={padT} x2="30" y2={padT} />
        <line x1="18" y1={padT + bh} x2="30" y2={padT + bh} />
      </g>
      <text x={padL + bw / 2} y="14" textAnchor="middle" fontSize="13" className={text}>{w} mm wide</text>
      <text x="10" y={padT + bh / 2} textAnchor="middle" fontSize="13" className={text} transform={`rotate(-90 10 ${padT + bh / 2})`}>{h} mm high</text>
      <text x={padL + bw / 2} y={padT + bh + 28} textAnchor="middle" fontSize="13" className={text}>{d} mm deep</text>
    </svg>
  );
}

const GLANCE_LABEL = { size: "Outside size", weight: "Weight", fire: "Fire protection", lock: "Lock" };

function fireValue(f?: string) {
  if (!f) return null;
  if (f === "none") return "Not fire resistant";
  if (f === "yes") return "Fire resistant";
  return f[0].toUpperCase() + f.slice(1);
}

export function SafeVisuals({ slug, name }: { slug: string; name: string }) {
  const f = safeFactsOf(slug);
  if (!f) return null;

  const tiles: { label: string; value: string; sub?: string }[] = [];
  if (f.ext) tiles.push({ label: GLANCE_LABEL.size, value: `${f.ext[0]} × ${f.ext[1]} × ${f.ext[2]} mm`, sub: "Height × width × depth" });
  if (f.kg) tiles.push({ label: GLANCE_LABEL.weight, value: `${f.kg} kg` });
  const fv = fireValue(f.fire);
  if (fv) tiles.push({ label: GLANCE_LABEL.fire, value: fv });
  if (f.lock) tiles.push({ label: GLANCE_LABEL.lock, value: f.lock.replace(/\s*\(.*?\)/, "") });

  const feats = f.features.filter((x) => !(x.k === "fire" && f.fire === "none"));
  const showFeatures = feats.length >= 3;

  return (
    <div className="mt-14 flex flex-col gap-14 border-t border-line pt-12">
      {(tiles.length > 0 || f.ext) && (
        <section aria-labelledby="safe-glance" className="flex flex-col gap-6">
          <h2 id="safe-glance" className="text-2xl font-semibold tracking-tight">At a glance</h2>
          <div className="flex flex-wrap items-center gap-8">
            {f.ext && (
              <div className="flex flex-1 basis-[320px] justify-center rounded-2xl bg-surface p-6">
                <SizeDiagram ext={f.ext} filing={f.filing} name={name} />
              </div>
            )}
            <div className="flex flex-1 basis-[320px] flex-col gap-3">
              {tiles.map((t) => (
                <div key={t.label} className="rounded-xl bg-surface px-5 py-4">
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted">{t.label}</div>
                  <div className="mt-1 text-lg font-semibold">{t.value}</div>
                  {t.sub && <div className="text-sm text-muted">{t.sub}</div>}
                </div>
              ))}
              {f.int && (
                <div className="rounded-xl bg-surface px-5 py-4">
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted">Inside size</div>
                  <div className="mt-1 text-lg font-semibold">{f.int[0]} × {f.int[1]} × {f.int[2]} mm</div>
                  <div className="text-sm text-muted">Height × width × depth</div>
                </div>
              )}
              {f.ext && <p className="text-sm text-muted">Drawing is to scale for height and width and shows size only, not the exact look of the safe.</p>}
            </div>
          </div>
        </section>
      )}

      {showFeatures && (
        <section aria-labelledby="safe-protects" className="flex flex-col gap-6">
          <h2 id="safe-protects" className="text-2xl font-semibold tracking-tight">Why this safe protects you</h2>
          <ul className="flex flex-wrap gap-4">
            {feats.map((x) => (
              <li key={x.k} className="flex flex-1 basis-[260px] flex-col gap-3 rounded-2xl bg-surface p-6">
                <span className="text-accent-ink"><Icon k={x.k} /></span>
                <div className="text-lg font-semibold leading-snug">{x.t}</div>
                <div className="text-sm leading-relaxed text-ink-2">{x.d}</div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="safe-order" className="flex flex-col gap-6">
        <h2 id="safe-order" className="text-2xl font-semibold tracking-tight">How ordering works</h2>
        <ol className="flex flex-wrap gap-4">
          {[
            ["Add to quote", "Send your request, or message us on WhatsApp."],
            ["We confirm", "We check availability and lead time for you."],
            ["Tell us about stairs", "Carrying a safe up floors is charged as handling. Tell us in advance."],
            ["Delivery", "Transport is quoted per order. Safes are not part of free delivery."],
          ].map(([t, d], i) => (
            <li key={t} className="flex flex-1 basis-[200px] flex-col gap-2.5 rounded-2xl bg-surface p-6">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ${i === 3 ? "bg-accent-ink" : "bg-ink"}`}>{i + 1}</span>
              <div className="text-base font-semibold">{t}</div>
              <div className="text-sm leading-relaxed text-ink-2">{d}</div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
