import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { collectionProducts, getCollection, subCount, toCard } from "@/lib/catalog";
import { taxonomy } from "@/lib/taxonomy";
import { CollectionBrowser } from "@/components/collection-browser";
import { site, waLink } from "@/lib/site";
import { IconArrow, IconWhatsApp } from "@/components/icons";
import { collectionSeo } from "@/data/collection-seo";
import { breadcrumbLd, jsonLdString } from "@/lib/seo";
import { cleanName } from "@/components/product-card";


function seoFor(slug: string, c: NonNullable<ReturnType<typeof getCollection>>) {
  const make = collectionSeo[slug];
  if (!make) return null;
  const prices = collectionProducts(c).map((p) => p.price).filter((n): n is number => n != null);
  if (!prices.length) return null;
  return make({ min: Math.min(...prices), max: Math.max(...prices), count: collectionProducts(c).length });
}

export function generateStaticParams() {
  const slugs = ["all", ...taxonomy.flatMap((d) => [d.slug, ...d.subs.map(([s]) => s)])];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  const seo = seoFor(slug, c);
  return {
    title: c.kind === "all" ? "All Office Furniture" : `${c.name} Malaysia`,
    description: seo
      ? seo.meta
      : `${c.name} from Supreme Office Furniture, Klang. ${c.blurb} Prices shown, delivery in Klang Valley.`,
    alternates: { canonical: `/collections/${slug}` },
  };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) notFound();

  const products = collectionProducts(c);
  const items = products.map(toCard);

  const facetKey = c.kind === "all" ? "dept" : "subs";
  const facets =
    c.kind === "all"
      ? taxonomy.map((d) => ({ slug: d.slug, name: d.short }))
      : c.kind === "dept"
        ? c.dept.subs.map(([s, n]) => ({ slug: s, name: n }))
        : [];

  const seo = seoFor(slug, c);
  const crumbs = [
    { name: "Home", path: "/" },
    ...(c.kind === "sub" ? [{ name: c.dept.name, path: `/collections/${c.dept.slug}` }] : []),
    { name: c.name, path: `/collections/${slug}` },
  ];
  const jsonLd: object[] = [
    breadcrumbLd(crumbs),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: c.name,
      url: `${site.url}/collections/${slug}`,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: products.length,
        itemListElement: products.slice(0, 50).map((p, i) => ({
          "@type": "ListItem", position: i + 1, url: `${site.url}/products/${p.slug}`, name: cleanName(p.name),
        })),
      },
    },
    ...(seo?.faqs.length
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seo.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }]
      : []),
  ];

  const isWorkstation = c.kind !== "all" && c.dept.slug === "office-workstations";

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-5 md:px-6 md:pt-7">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-ink">Home</Link></li>
          {c.kind === "sub" && (
            <>
              <li aria-hidden>/</li>
              <li><Link href={`/collections/${c.dept.slug}`} className="hover:text-ink">{c.dept.name}</Link></li>
            </>
          )}
          <li aria-hidden>/</li>
          <li className="text-ink">{c.name}</li>
        </ol>
      </nav>

      <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.03em] md:text-4xl">{c.name}</h1>
          {seo ? (
            <div className="mt-2 max-w-3xl space-y-3 text-ink-2">
              {seo.intro.slice(0, 1).map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          ) : (
            <p className="mt-3 max-w-2xl text-ink-2">{c.blurb}</p>
          )}
        </div>
      </div>

      {c.kind === "sub" && c.dept.subs.length > 1 && (
        <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {c.dept.subs.map(([s, n]) => (
            <Link
              key={s}
              href={`/collections/${s}`}
              aria-current={s === slug ? "page" : undefined}
              className={`tabular flex h-10 shrink-0 items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3.5 text-[13.5px] font-semibold transition ${
                s === slug ? "bg-brand text-white" : "bg-surface text-ink hover:bg-ink/5"
              }`}
            >
              <span className="truncate">{n}</span>
              <span className={`text-xs font-medium ${s === slug ? "text-white/70" : "text-muted"}`}>{subCount(s)}</span>
            </Link>
          ))}
        </div>
      )}

      {isWorkstation && (
        <Link
          href="/workstations/build"
          className="group mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-[18px] bg-brand p-5 text-white md:px-7 md:py-6"
        >
          <span aria-hidden className="flex h-[150px] w-[260px] max-w-full shrink-0 items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://supreme-media.nicholas-495.workers.dev/site/configurator/banner.svg"
              alt=""
              width={260}
              height={150}
              className="h-[150px] w-[260px] [transform:perspective(760px)_rotateX(26deg)] [transform-origin:50%_60%]"
            />
          </span>
          <span className="flex min-w-0 flex-[999_1_340px] flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#c9c6ef]">New · Workstation builder</span>
            <span className="text-2xl font-semibold leading-tight tracking-[-0.01em]">Customise your workstation now</span>
            <span className="text-sm text-[#e3e2f5]">
              Pick seaters, top size, colours and partitions, see it take shape, then send it to us for a quote.
            </span>
            <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-[#e3e2f5]">
              <span>1 · Seaters</span><span>2 · Top size</span><span>3 · Colours</span><span>4 · Partition</span><span>5 · Legs &amp; add-ons</span>
            </span>
          </span>
          <span className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 font-semibold text-brand-ink transition group-hover:bg-brand-soft">
            Start building <IconArrow className="h-[18px] w-[18px]" />
          </span>
        </Link>
      )}

      {isWorkstation && (
        <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-brand-soft p-5 text-sm text-brand-ink md:flex-row md:items-center md:justify-between">
          <p>
            <strong className="font-semibold">Prices are negotiable.</strong> Seater count, table size, partition height and
            colours can all be customised to your floor plan.
          </p>
          <a
            href={waLink("Hi Supreme, I'd like to customise a workstation layout.")}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-ink px-5 py-2.5 font-semibold text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsApp className="h-4 w-4" /> Customise on WhatsApp
          </a>
        </div>
      )}

      <div className="mt-5">
        <CollectionBrowser items={items} facets={facets} facetKey={facetKey} aceFirst={c.kind !== "all" && items.some((i) => i.slug.startsWith("ace-"))} sizeGroups={c.kind !== "all" && c.dept.slug === "meeting-conference-table"} seatChips={c.kind === "dept" && c.dept.slug === "office-phone-booth-open-pods"} />
      </div>

      {seo && (
        <section className="mt-16 border-t border-line pt-12">
          {seo.intro.length > 1 && (
            <div className="mb-10 max-w-3xl space-y-3 text-ink-2">
              {seo.intro.slice(1).map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          )}
          <h2 className="text-2xl font-semibold tracking-tight">{seo.guideTitle}</h2>
          <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {seo.guide.map((g) => (
              <div key={g.h}>
                <h3 className="font-semibold">{g.h}</h3>
                <p className="mt-1.5 text-ink-2">{g.p}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-14 text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
          <div className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
            {seo.faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold">{f.q}</summary>
                <p className="mt-2 text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
