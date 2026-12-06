import { MapPin, ShieldCheck, Wrench } from "lucide-react";
import Seo from "@/components/Seo";
import Layout from "@/components/Layout";
import Crumbs from "@/components/Crumbs";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import {
  REFURB_CATEGORIES,
  STOCK_MESSAGE,
  WHOLESALE_MESSAGE,
  visibleRefurbishedProducts,
  whatsappHref,
  type RefurbishedProduct,
} from "@/data/refurbished";
import { SITE } from "@/data/site";
import { breadcrumbSchema, faqSchema, refurbishedProductSchema } from "@/lib/seo-schema";

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Buy refurbished", path: "/buy-refurbished/" },
];

const STOCK_HREF = whatsappHref(STOCK_MESSAGE);
const WHOLESALE_HREF = whatsappHref(WHOLESALE_MESSAGE);

const FAQS = [
  {
    q: "What warranty comes with a refurbished device?",
    a: `Every device comes with a written warranty of ${SITE.refurbWarranty}.`,
  },
  {
    q: "Do MacBooks include Microsoft Office?",
    a: "Yes. MacBooks come with Microsoft Office 2021 pre-installed.",
  },
  {
    q: "Where do I collect a device?",
    a: `Collection is in store at ${SITE.name}, ${SITE.street}, ${SITE.locality}, ${SITE.region} ${SITE.postcode}.`,
  },
  {
    q: "Can I make an offer on the price?",
    a: "No. Prices are fixed and no offers are taken.",
  },
  {
    q: "How do I find out what is in stock?",
    a: `WhatsApp ${SITE.whatsappDisplay} and ask what's in stock today. The shop will tell you which devices are in the workshop.`,
  },
  {
    q: "Do you sell MacBooks wholesale?",
    a: `Yes. MacBook wholesale is available for trade buyers. Message the shop on WhatsApp ${SITE.whatsappDisplay}. Collection is in store, and prices are fixed.`,
  },
];

const HOURS = SITE.hours
  .map((slot) =>
    slot.opens === "Closed"
      ? `${slot.days} closed`
      : `${slot.days} ${slot.opens}–${slot.closes}`,
  )
  .join(". ");

function ProductList({ products }: { products: RefurbishedProduct[] }) {
  if (products.length === 0) return null;
  return (
    <ul className="buy-products">
      {products.map((product) => (
        <li key={product.slug} id={product.slug}>
          {product.image ? (
            <img src={product.image} alt="" width={400} height={300} />
          ) : null}
          <h4>{product.name}</h4>
          <p>{product.summary}</p>
          {product.specs && product.specs.length > 0 ? (
            <dl>
              {product.specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export default function BuyRefurbished() {
  const products = visibleRefurbishedProducts();
  return (
    <Layout>
      <Seo
        title={`Buy refurbished MacBooks in Whitton and Twickenham | ${SITE.name}`}
        description={`Refurbished MacBooks in Whitton and Twickenham. ${SITE.refurbWarranty} warranty, Microsoft Office 2021 on MacBooks, collect at 23 High Street. Ask what's in stock on WhatsApp.`}
        path="/buy-refurbished/"
        schema={[
          breadcrumbSchema(CRUMBS),
          faqSchema(FAQS),
          ...products.map((product) => refurbishedProductSchema(product)),
        ]}
      />
      <section className="container-12 section-pad buy-page">
        <Crumbs items={CRUMBS} />
        <div className="showroom-intro">
          <div>
            <p className="buy-kicker">Whitton · Twickenham</p>
            <h1 className="display-l" style={{ margin: 0 }}>
              Buy refurbished devices in Whitton
            </h1>
            <p className="body-copy text-muted" style={{ fontSize: "1.125rem", marginTop: 24 }}>
              Used and refurbished devices from {SITE.name}, mainly MacBooks,
              plus Windows laptops, phones and consoles. Collection is in
              store at {SITE.street}, {SITE.locality}, {SITE.region}{" "}
              {SITE.postcode}.
            </p>
            <p className="body-copy text-muted">
              Every device comes with a written warranty of {SITE.refurbWarranty}.
              MacBooks come with Microsoft Office 2021 pre-installed. Prices
              are fixed and no offers are taken.
            </p>
            <div className="action-row" style={{ marginTop: 24 }}>
              <a className="btn btn-signal" href={STOCK_HREF} target="_blank" rel="noopener">
                <WhatsAppIcon size={18} /> Ask what's in stock today
              </a>
              <a className="btn btn-ghost" href="#trade">
                Wholesale enquiry
              </a>
            </div>
          </div>
          <img
            src="/images/macbook-air-m1-silver-hero.webp"
            srcSet="/images/macbook-air-m1-silver-hero-640.webp 640w, /images/macbook-air-m1-silver-hero.webp 1200w"
            sizes="(max-width: 767px) 100vw, 520px"
            alt="MacBook Air on a desk"
            width={1200}
            height={896}
          />
        </div>

        <ul className="buy-trust">
          <li>
            <ShieldCheck size={22} aria-hidden="true" />
            <strong>{SITE.refurbWarranty} warranty</strong>
            <span>On every device you buy.</span>
          </li>
          <li>
            <Wrench size={22} aria-hidden="true" />
            <strong>Tested in our workshop</strong>
            <span>Before you collect it from the shop.</span>
          </li>
          <li>
            <MapPin size={22} aria-hidden="true" />
            <strong>Collect in Whitton</strong>
            <span>
              {SITE.street}, {SITE.postcode}.
            </span>
          </li>
        </ul>
        <p className="small text-muted" style={{ marginTop: -8 }}>
          {HOURS}.
        </p>

        <h2 className="h2" style={{ marginTop: 56 }}>
          What you can buy
        </h2>
        <p className="body-copy text-muted">
          Ask what's in the workshop today. We'll confirm which devices are in
          the shop.
        </p>
        <div className="buy-cats">
          {REFURB_CATEGORIES.map((category) => (
            <article className="buy-cat" key={category.id}>
              <img
                src={`/images/devices/${category.image}.webp`}
                srcSet={`/images/devices/${category.image}-200.webp 200w, /images/devices/${category.image}.webp 400w`}
                sizes="(max-width: 700px) 46vw, 260px"
                alt={category.imageAlt}
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3>{category.label}</h3>
                <p>{category.detail}</p>
                <ProductList products={visibleRefurbishedProducts(category.id)} />
              </div>
            </article>
          ))}
        </div>

        <div className="buy-trade" id="trade">
          <div>
            <h2 className="h2">MacBook wholesale for trade buyers</h2>
            <p className="body-copy text-muted">
              MacBook wholesale is available for trade buyers. Tell us what you
              need and we will confirm what we can supply. Collection is in
              store at {SITE.name}. Prices are fixed and no offers are taken.
            </p>
            <p className="body-copy text-muted">
              WhatsApp {SITE.whatsappDisplay}.
            </p>
            <a className="btn btn-ghost" href={WHOLESALE_HREF} target="_blank" rel="noopener">
              <WhatsAppIcon size={18} /> Ask about wholesale
            </a>
          </div>
        </div>

        <div style={{ marginTop: 56, maxWidth: "72ch" }}>
          <h2 className="h2">Questions before you buy</h2>
          {FAQS.map((faq) => (
            <details className="faq-item" key={faq.q}>
              <summary>
                {faq.q}
                <span className="faq-marker">+</span>
              </summary>
              <div className="faq-body">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>
    </Layout>
  );
}
