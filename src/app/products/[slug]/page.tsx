import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { availabilityOf, defaultPrice, getProduct, menuBooths, menuStars, related, toCard } from "@/lib/catalog";
import { deptName, subName } from "@/lib/taxonomy";
import { ProductBuy } from "@/components/product-buy";
import { PodPage } from "@/components/pod-page";
import { getPodContent, layoutsOf, defaultLayout, type ModelId } from "@/data/pods";
import { AceCompare } from "@/components/ace-compare";
import { PodSupplyGallery } from "@/components/pod-supply-gallery";
import { SafeVisuals } from "@/components/safe-visuals";
import { podSupply } from "@/data/pod-supply";
import { ACE_COLUMNS } from "@/data/ace-compare";
import { noFreeDeliveryDepts, podDept } from "@/lib/site";
import { ProductCard, cleanName } from "@/components/product-card";
import { site } from "@/lib/site";
import { brandOf, breadcrumbLd, jsonLdString, productDescription, returnPolicyLd, shippingLd, skuOf } from "@/lib/seo";


/**
 * Pre-build only the products featured in the menu (one per category, plus the
 * phone booths). Every other product page is built on its first visit and then
 * cached, so each deploy no longer stores ~400 MB of pages for all 1,700+ products.
 */
export function generateStaticParams() {
  const slugs = new Set([...Object.values(menuStars()).map((c) => c.slug), ...menuBooths().map((b) => b.slug)]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: cleanName(p.name),
    description: productDescription(p),
    alternates: { canonical: `/products/${slug}` },
    openGraph: { images: p.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const pod = getPodContent(slug);
  const sub = p.subs[0];
  const more = pod ? [] : related(p).map(toCard);
  const siblings = pod
    ? layoutsOf(pod.modelId).map((l) => ({ slug: l.slug, code: l.code, label: l.label, price: l.price, image: l.gallery[0] ?? null }))
    : [];
  const compareCols = pod
    ? ACE_COLUMNS.map((c) => {
        const ls = layoutsOf(c.id as ModelId);
        const prices = ls.map((l) => l.price);
        return { ...c, slug: defaultLayout(c.id as ModelId).slug, image: defaultLayout(c.id as ModelId).gallery[0] ?? null, price: Math.min(...prices), priceMax: Math.max(...prices) };
      })
    : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: cleanName(p.name),
    image: p.images.map((u) => (u.startsWith("http") ? u : site.url + u)),
    description: productDescription(p),
    brand: { "@type": "Brand", name: brandOf(p) },
    url: `${site.url}/products/${p.slug}`,
    sku: skuOf(p.slug),
    ...(defaultPrice(p) != null && {
      offers: {
        "@type": "Offer",
        url: `${site.url}/products/${p.slug}`,
        priceCurrency: "MYR",
        price: defaultPrice(p),
        itemCondition: "https://schema.org/NewCondition",
        availability: availabilityOf(p) === "backorder" ? "https://schema.org/BackOrder" : "https://schema.org/InStock",
        seller: { "@type": "Organization", name: site.legal },
        shippingDetails: shippingLd({ price: defaultPrice(p) ?? 0, pod: !!pod, heavy: !!pod || /safe/i.test(`${p.dept} ${p.name}`) }),
        hasMerchantReturnPolicy: returnPolicyLd,
      },
    }),
  };

  const crumbs = [
    { name: "Home", path: "/" },
    { name: deptName(p.dept), path: `/collections/${p.dept}` },
    ...(sub ? [{ name: subName(sub), path: `/collections/${sub}` }] : []),
    { name: cleanName(p.name), path: `/products/${p.slug}` },
  ];

  return (
    <div className="mx-auto max-w-[1320px] px-4 pt-6 md:px-6 md:pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString([jsonLd, breadcrumbLd(crumbs)]) }} />

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-ink">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link href={`/collections/${p.dept}`} className="hover:text-ink">{deptName(p.dept)}</Link></li>
          {sub && (
            <>
              <li aria-hidden>/</li>
              <li><Link href={`/collections/${sub}`} className="hover:text-ink">{subName(sub)}</Link></li>
            </>
          )}
        </ol>
      </nav>

      <div className="mt-6">
        {pod ? (
          <PodPage slug={p.slug} options={p.options} variants={p.variants} content={pod} siblings={siblings} />
        ) : (
          <ProductBuy
            slug={p.slug}
            name={p.name}
            images={p.images}
            options={p.options}
            variants={p.variants}
            swatches={p.swatches}
            basePrice={p.price}
            madeToOrder={p.made_to_order}
            noFreeDelivery={noFreeDeliveryDepts.includes(p.dept)}
            isPod={p.dept === podDept}
          />
        )}
      </div>


      {podSupply[p.slug] && <PodSupplyGallery photos={podSupply[p.slug].photos} portrait={podSupply[p.slug].portrait} />}

      {p.dept === "security-safe-box" && <SafeVisuals slug={p.slug} name={cleanName(p.name)} />}

      {!pod && p.html && (
        <section className="mt-16 grid gap-6 border-t border-line pt-12 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <h2 className="text-2xl font-semibold tracking-tight">Details</h2>
          <div className="prose-desc max-w-3xl" dangerouslySetInnerHTML={{ __html: p.html }} />
        </section>
      )}

      {more.length > 0 && (
        <section className="mt-20 border-t border-line pt-12">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">You may also like</h2>
            {sub && (
              <Link href={`/collections/${sub}`} className="text-sm font-semibold hover:text-brand">
                View all →
              </Link>
            )}
          </div>
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {more.map((c) => (
              <ProductCard key={c.slug} p={c} />
            ))}
          </div>
        </section>
      )}
      {pod && <AceCompare cols={compareCols} currentId={pod.modelId} />}
    </div>
  );
}
