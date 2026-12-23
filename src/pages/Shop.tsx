import { Link } from "react-router";
import Seo from "@/components/Seo";
import { breadcrumbSchema, faqSchema, macStockSchema } from "@/lib/seo-schema";
import Layout from "@/components/Layout";
import Crumbs from "@/components/Crumbs";
import Docket from "@/components/Docket";
import MacStock from "@/components/MacStock";
import { SHOP_CATEGORIES } from "@/data/listings";
import { SITE } from "@/data/site";
import { MACBOOK_COLLECTION_URL } from "@/lib/macbook-stock";

const SHOP_FAQS = [
  {
    q: "Can I buy a MacBook online or do I need to visit Whitton?",
    a: "Both. Live refurbished MacBook stock is listed on this page from our online store at mygadgets.uk, with checkout for UK delivery. You can also visit 23 High Street, Whitton, to inspect a machine and collect in store.",
  },
  {
    q: "What warranty comes with a refurbished Mac?",
    a: "Refurbished Macs include a written 3-month warranty. Ask the team about the coverage when you buy online or visit the shop.",
  },
  {
    q: "How do I check availability?",
    a: "The cards on this page show live In stock or Sold out status from mygadgets.uk. You can also call or WhatsApp the Whitton shop during opening hours.",
  },
];

const PAGE_COPY: Record<
  string,
  { title: string; description: string; heading: string; intro: string }
> = {
  shop: {
    title: `Buy refurbished MacBooks in Whitton, Twickenham | ${SITE.name}`,
    description:
      "Buy refurbished and used MacBooks from My Gadgets Whitton. See live stock, GBP prices and checkout on mygadgets.uk, or collect from 23 High Street in Whitton.",
    heading: "Buy refurbished MacBooks in Whitton",
    intro:
      "My Gadgets Whitton sells refurbished and used MacBooks to buyers in Whitton, Twickenham, London and across the UK. Live stock, photos and GBP prices come from our online store, with checkout on mygadgets.uk. Prefer to collect? Visit 23 High Street, Whitton.",
  },
  "macbook-air": {
    title: `Refurbished MacBook Air for sale in Whitton | ${SITE.name}`,
    description:
      "Shop refurbished MacBook Air models from My Gadgets Whitton. Live Air stock and prices, online checkout via mygadgets.uk, and collection from our Whitton shop.",
    heading: "Refurbished MacBook Air in Whitton",
    intro:
      "Looking for a refurbished or used MacBook Air in Whitton, Twickenham or elsewhere in the UK? Live MacBook Air stock from My Gadgets is listed below, with real photos, GBP prices and In stock or Sold out status. Buy online through mygadgets.uk or collect from the Whitton shop.",
  },
  "macbook-pro": {
    title: `Refurbished MacBook Pro for sale in Whitton | ${SITE.name}`,
    description:
      "Shop refurbished MacBook Pro models from My Gadgets Whitton. Live Pro stock and prices, online checkout via mygadgets.uk, and collection from our Whitton shop.",
    heading: "Refurbished MacBook Pro in Whitton",
    intro:
      "Buy a refurbished or used MacBook Pro from My Gadgets Whitton, whether you are in Twickenham, London or ordering from elsewhere in the UK. Live Pro stock is shown below with photos, GBP prices and availability. Checkout is on mygadgets.uk, and local collection is available in Whitton.",
  },
  imac: {
    title: `Refurbished iMacs in Whitton, Twickenham | ${SITE.name}`,
    description:
      "Ask My Gadgets Whitton about refurbished iMacs. Visit 23 High Street to compare machines, or browse live Mac stock online and collect from the Whitton shop.",
    heading: "Refurbished iMacs in Whitton",
    intro:
      "Visit the Whitton shop to compare iMacs, discuss memory and storage, and inspect a machine before you buy. Live MacBook stock is listed on the Mac shop pages, with online checkout on mygadgets.uk and collection in Whitton.",
  },
};

export default function Shop() {
  return <MacShowroom />;
}
export function ShopCategory({ categorySlug }: { categorySlug: string }) {
  return <MacShowroom category={categorySlug} />;
}
function MacShowroom({ category }: { category?: string }) {
  const family = SHOP_CATEGORIES.find((item) => item.slug === category);
  const name = family?.label ?? "MacBooks";
  const path = family ? "/shop/" + family.slug + "/" : "/shop/";
  const copy = PAGE_COPY[family?.slug ?? "shop"];
  const crumbs = [{ name: "Home", path: "/" }, { name: "Mac shop", path: "/shop/" }, ...(family ? [{ name: family.label, path }] : [])];
  const showLiveMacbooks = !family || family.slug === "macbook-air" || family.slug === "macbook-pro";
  return (
    <Layout>
      <Seo
        title={copy.title}
        description={copy.description}
        path={path}
        schema={[breadcrumbSchema(crumbs), faqSchema(SHOP_FAQS), ...macStockSchema(path, family?.label)]}
      />
      <section className="container-12 section-pad">
        <Crumbs items={crumbs} />
        <div className="showroom-intro">
          <div className="col-span-12 lg:col-span-8">
            <h1 className="display-l" style={{ margin: 0 }}>{copy.heading}</h1>
            <p className="body-copy text-muted" style={{ fontSize: "1.125rem", marginTop: 24 }}>{copy.intro}</p>
            <p className="body-copy text-muted">Refurbished Macs include a written {SITE.refurbWarranty} warranty. Buy online for UK delivery, or visit the Whitton shop to collect in store. Call {SITE.landlineDisplay} if you want advice before you order.</p>
            <div className="action-row" style={{ marginTop: 24 }}>
              <a href={MACBOOK_COLLECTION_URL} className="btn btn-signal" target="_blank" rel="noopener noreferrer">Browse live MacBook stock</a>
              <Link to="/contact/" className="btn btn-ghost">Visit the Whitton shop</Link>
              <a href={SITE.whatsappHref + "?text=" + encodeURIComponent("Hi, I am interested in refurbished " + name + ". What models are available?")} className="btn btn-ghost" target="_blank" rel="noopener">Ask about available Macs</a>
            </div>
          </div>
          <img src="/images/macbook-air-m1-silver-hero.webp" alt="Silver refurbished MacBook Air available from My Gadgets Whitton" width="1200" height="896" />
        </div>
        {showLiveMacbooks && (
          <MacStock
            family={family?.slug}
            heading={family ? `Live ${family.label} stock` : "Live MacBook stock"}
          />
        )}
        {family?.slug === "imac" && (
          <MacStock family="imac" heading="Live iMac stock" />
        )}
        <div className="grid-12" style={{ marginTop: 48 }}>
          {SHOP_CATEGORIES.map((item) => <div className="col-span-12 md:col-span-4" key={item.slug}><Docket id={item.slug.toUpperCase()} title={item.label} href={"/shop/" + item.slug + "/"} rows={[{ k: "STOCK", v: "Live online and in Whitton" }, { k: "BUY", v: "Checkout or collect" }, { k: "WARRANTY", v: SITE.refurbWarranty }]} /></div>)}
        </div>
        <div style={{ marginTop: 56, maxWidth: "72ch" }}>
          <h2 className="h2">Questions about buying a Mac</h2>
          {SHOP_FAQS.map((faq) => <details className="faq-item" key={faq.q}><summary>{faq.q}<span className="faq-marker">+</span></summary><div className="faq-body">{faq.a}</div></details>)}
        </div>
      </section>
    </Layout>
  );
}
