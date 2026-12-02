import { Link } from "react-router";
import Seo from "@/components/Seo";
import { breadcrumbSchema, faqSchema } from "@/lib/seo-schema";
import Layout from "@/components/Layout";
import Crumbs from "@/components/Crumbs";
import Docket from "@/components/Docket";
import { SHOP_CATEGORIES } from "@/data/listings";
import { SITE } from "@/data/site";

const SHOP_FAQS = [
  { q: "Can I view a Mac before buying?", a: "Yes. Visit 23 High Street, Whitton, to inspect available Macs and discuss the specifications. Prices are provided in store." },
  { q: "What warranty comes with a refurbished Mac?", a: "Refurbished Macs include a written 6-month warranty. Ask the team about the coverage when you visit." },
  { q: "How do I check availability?", a: "Call or message the shop, or visit during opening hours. We can discuss available models and help you find a Mac for your needs." },
];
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
  const crumbs = [{ name: "Home", path: "/" }, { name: "Mac showroom", path: "/shop/" }, ...(family ? [{ name: family.label, path }] : [])];
  return (
    <Layout>
      <Seo
        title={"Refurbished " + name + " in Whitton | " + SITE.name}
        description={"Refurbished " + name + " to view at My Gadgets, 23 High Street, Whitton. Compare models and get advice in the shop. Prices are provided in store."}
        path={path}
        schema={[breadcrumbSchema(crumbs), faqSchema(SHOP_FAQS)]}
      />
      <section className="container-12 section-pad">
        <Crumbs items={crumbs} />
        <div className="showroom-intro">
          <div className="col-span-12 lg:col-span-8">
            <h1 className="display-l" style={{ margin: 0 }}>Refurbished {name} in Whitton</h1>
            <p className="body-copy text-muted" style={{ fontSize: "1.125rem", marginTop: 24 }}>Visit the shop to compare Macs, discuss memory and storage, and inspect a machine before you buy. We’ll help you choose the right model for your work, study or everyday use.</p>
            <p className="body-copy text-muted">Prices are provided in store. Refurbished Macs include a written {SITE.refurbWarranty} warranty. Call or WhatsApp to ask about current availability.</p>
            <div className="action-row" style={{ marginTop: 24 }}>
              <Link to="/contact/" className="btn btn-signal">Visit the shop</Link>
              <a href={SITE.whatsappHref + "?text=" + encodeURIComponent("Hi, I am interested in refurbished " + name + ". What models are available to view in the Whitton shop?")} className="btn btn-ghost" target="_blank" rel="noopener">Ask about available Macs</a>
            </div>
          </div>
          <img src="/images/macbook-air-m1-silver-hero.webp" alt="Silver MacBook Air" width="1200" height="896" />
        </div>
        <div className="grid-12">
          {SHOP_CATEGORIES.map((item) => <div className="col-span-12 md:col-span-4" key={item.slug}><Docket id={item.slug.toUpperCase()} title={item.label} href={"/shop/" + item.slug + "/"} rows={[{ k: "VIEWING", v: "In the Whitton shop" }, { k: "ADVICE", v: "Choose your specifications" }, { k: "WARRANTY", v: SITE.refurbWarranty }]} /></div>)}
        </div>
        <div style={{ marginTop: 56, maxWidth: "72ch" }}>
          <h2 className="h2">Questions about buying a Mac</h2>
          {SHOP_FAQS.map((faq) => <details className="faq-item" key={faq.q}><summary>{faq.q}<span className="faq-marker">+</span></summary><div className="faq-body">{faq.a}</div></details>)}
        </div>
      </section>
    </Layout>
  );
}
