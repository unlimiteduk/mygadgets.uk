import { useState } from "react";
import { Link } from "react-router";
import {
  CircleCheck,
  ChevronDown,
  Gamepad2,
  Laptop,
  Smartphone,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import DeviceDirectory from "@/components/DeviceDirectory";
import RepairFinder from "@/components/RepairFinder";
import SwipeHero from "@/components/home/SwipeHero";
import SmoothScroll from "@/components/SmoothScroll";
import Seo from "@/components/Seo";
import { faqSchema } from "@/lib/seo-schema";
import Layout from "@/components/Layout";
import { SITE, AREAS_COVERED, canonical, warrantyHyphen } from "@/data/site";
import { repairQuoteMessage, whatsappHref } from "@/lib/whatsapp";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { useGoogleRating } from "@/components/useGoogleRating";
import { servicesByDevice } from "@/data/services";

const DEVICES = [
  { slug: "macbook", label: "MacBook" },
  { slug: "laptop", label: "Windows laptop" },
  { slug: "pc", label: "Desktop PC" },
  { slug: "playstation", label: "PlayStation" },
];

const FAQS = [
  {
    q: "Can I just walk into the shop?",
    a: `Yes. Visit us at ${SITE.street}, Whitton, during opening hours. For a specific repair, call or WhatsApp first so we can check the part and expected turnaround.`,
  },
  {
    q: "How long will my repair take?",
    a: "Many phone repairs depend on the model and fault. MacBook screens are usually 2–4 hours. Board repairs and liquid damage take longer. We confirm the timing after checking your device and parts availability.",
  },
  {
    q: "Will I know the price before you start?",
    a: "Yes. Diagnosis is free. We inspect your device and provide the price in store before starting work.",
  },
  {
    q: "Does my repair come with a warranty?",
    a: `Every repair comes with a written ${SITE.repairsWarranty} warranty. Refurbished devices come with ${SITE.refurbWarranty}. Ask us about the coverage for your repair before going ahead.`,
  },
  {
    q: "Do you repair Samsung phones, iPads and other devices?",
    a: "Yes. Alongside MacBooks, Windows laptops and iPhones, we repair Samsung Galaxy phones, iPads, iMacs, desktop PCs, PlayStation and Xbox consoles. Tell us your model and what has gone wrong.",
  },
  {
    q: "Can I post a PS5 for HDMI port repair?",
    a: "Yes. Contact us to arrange PS5 HDMI port repair by post from anywhere in the UK. We diagnose the fault and confirm a quote before work starts. Return postage is free. Pack the console securely and include your name, contact details and a note of the fault. Send it to 23 High Street, Whitton, Twickenham TW2 7LB after contacting the shop. Xbox and PS4 repairs are handled in the shop.",
  },
  {
    q: "Will I lose my files or game saves during a repair?",
    a: "Screen, battery, port and HDMI repairs do not wipe your storage. For data recovery, if we cannot recover the files you asked for, you pay nothing. We still recommend keeping a backup of anything precious.",
  },
];
function Stars() {
  return (
    <span className="lg-stars" aria-label="5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={15} fill="currentColor" aria-hidden="true" />
      ))}
    </span>
  );
}
export default function Home() {
  const rating = useGoogleRating();
  const [selected, setSelected] = useState(0);
  const device = DEVICES[selected];
  const rows = servicesByDevice(device.slug).slice(0, 4);
  return (
    <Layout>
      <Seo
        title={`MacBook, laptop and console repair in Whitton, Twickenham | ${SITE.name}`}
        description="MacBook, laptop and console repairs in Whitton, Twickenham. Free diagnosis, upfront quotes and a written warranty. Visit 23 High Street, or post a PS5."
        path="/"
        schema={[
          { "@type": "WebSite", name: SITE.name, url: canonical("/") },
          faqSchema(FAQS),
        ]}
      />
      <div className="lg-home">
        <SmoothScroll />
        <SwipeHero />
        <section className="container-12 home-continue" aria-labelledby="home-title">
          <div className="home-continue-grid">
            <div className="home-continue-copy">
              <h1 id="home-title">
                Your tech, repaired.
                <br />
                Here in Whitton.
              </h1>
              <div className="stage-assurances">
                <span>
                  <CircleCheck />
                  Free diagnosis
                </span>
                <span>
                  <CircleCheck />
                  Walk-ins welcome
                </span>
                <Link to="/warranty/">
                  <CircleCheck />
                  {warrantyHyphen(SITE.repairsWarranty)} repair warranty
                </Link>
              </div>
            </div>
            <div className="home-continue-find">
              <RepairFinder />
              <a className="stage-browse" href="#repairs">
                Browse all devices <ChevronDown size={15} />
              </a>
            </div>
          </div>
          <nav className="stage-families" aria-label="Popular repair categories">
            <Link to="/repairs/macbook/">
              <Laptop /> MacBook
            </Link>
            <Link to="/repairs/iphone/">
              <Smartphone /> iPhone
            </Link>
            <Link to="/repairs/console/">
              <Gamepad2 /> Consoles
            </Link>
          </nav>
        </section>
        <section id="repairs" className="container-12 bench-categories">
          <div className="lg-section-heading">
            <h2>Choose your device</h2>
            <Link to="/repairs/" className="lg-text-link">
              All devices <ArrowRight size={17} />
            </Link>
          </div>
          <DeviceDirectory />
          <div className="bench-links">
            <Link to="/repairs/imac/">
              iMac repairs <ArrowRight size={15} />
            </Link>
            <Link to="/repairs/pc/">
              Desktop PC repairs <ArrowRight size={15} />
            </Link>
          </div>
        </section>
        <section className="container-12 lg-section lg-local-grid" id="visit">
          <div className="lg-shop-photo">
            <img
              src="/images/storefront.webp"
              srcSet="/images/storefront-640.webp 640w, /images/storefront.webp 1086w"
              sizes="(max-width: 767px) 90vw, 540px"
              alt={`${SITE.name} shop at 23 High Street`}
              width="1086"
              height="1448"
              loading="lazy"
            />
            <div className="lg-shop-photo-label">
              <MapPin size={19} />
              <span>
                Visit our shop
                <strong>23 High Street · Whitton</strong>
              </span>
              <ArrowUpRight size={20} />
            </div>
          </div>
          <div className="lg-local-copy">
            <h2>Visit our Whitton shop</h2>
            <p className="lg-body">
              Pop into our Whitton High Street shop and speak to the people
              fixing your device. From a quick battery swap to a complex board
              repair, we’ll talk you through your options.
            </p>
            <div className="lg-process">
              <div>
                <span>01</span>
                <p>
                  <strong>Tell us what’s wrong</strong> Walk in, call or send a
                  photo on WhatsApp.
                </p>
              </div>
              <div>
                <span>02</span>
                <p>
                  <strong>Get a clear quote</strong> Free diagnosis. You decide
                  before we start.
                </p>
              </div>
              <div>
                <span>03</span>
                <p>
                  <strong>Pick up. Power on.</strong> Quality checked, with your
                  warranty in writing.
                </p>
              </div>
            </div>
            <div className="lg-opening-hours">
              {SITE.hours.map((h) => (
                <div key={h.days}>
                  <span>{h.days}</span>
                  <strong>
                    {h.opens === "Closed" ? "Closed" : `${h.opens}–${h.closes}`}
                  </strong>
                </div>
              ))}
            </div>
            <div className="lg-visit-actions">
              <a
                href={SITE.directionsHref}
                target="_blank"
                rel="noopener"
                className="lg-button lg-button-dark"
              >
                <MapPin size={17} /> Get directions
              </a>
              <a href={SITE.landlineHref} className="lg-text-link">
                <Phone size={16} />
                {SITE.landlineDisplay}
              </a>
            </div>
            <p className="lg-price-note">
              {SITE.parking} {SITE.hoursNote}
            </p>
          </div>
        </section>
        <section className="lg-review-section">
          <div className="container-12 lg-section">
            <div className="lg-section-heading">
              <div>
                <h2>
                  Rated {rating.average.toFixed(1)} out of 5 by our
                  customers
                </h2>
              </div>
              <Link to="/reviews/" className="lg-rating-link">
                <Stars />
                <span>
                  <strong>{rating.count} reviews</strong> on Google{" "}
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
            <div className="lg-review-grid">
              {[GOOGLE_REVIEWS[0], GOOGLE_REVIEWS[2], GOOGLE_REVIEWS[6]].map(
                (review) => (
                  <figure key={review.name} className="lg-review">
                    <Stars />
                    <blockquote>{review.text}</blockquote>
                    <figcaption>
                      <span>{review.name.charAt(0)}</span>
                      <div>
                        <strong>{review.name}</strong>
                        <small>Google review</small>
                      </div>
                      <span className="lg-google">G</span>
                    </figcaption>
                  </figure>
                ),
              )}
            </div>
            <p className="lg-price-note">
              Google rating checked {rating.checkedOn}. Read the latest
              reviews on Google.
            </p>
          </div>
        </section>
        <section className="lg-price-section">
          <div className="container-12 lg-section lg-price-grid">
            <div>
              <h2>Plan your repair</h2>
              <p className="lg-body">
                Bring your device to the shop. We inspect the fault and provide
                the price in store before work starts.
              </p>
              <Link to="/book/" className="lg-text-link">
                Visit for a repair assessment <ArrowUpRight size={18} />
              </Link>
              <p className="lg-price-note">
                Prices are confirmed in store after inspection. Turnaround
                depends on parts and diagnosis.
              </p>
            </div>
            <div className="lg-price-card">
              <label className="lg-select-label" htmlFor="price-device">
                Choose your device
              </label>
              <select
                id="price-device"
                value={selected}
                onChange={(e) => setSelected(Number(e.target.value))}
              >
                {DEVICES.map((d, i) => (
                  <option key={d.slug} value={i}>
                    {d.label}
                  </option>
                ))}
              </select>
              <div className="lg-price-rows">
                {rows.map((service) => (
                  <Link key={service.slug} to={`/repairs/${service.slug}/`}>
                    <span>
                      <strong>{service.name}</strong>
                      <small>{service.turnaround}</small>
                    </span>
                    <span>
                      Quote in store
                      <ArrowUpRight size={16} />
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                className="lg-button lg-button-dark"
                to={`/book/?device=${device.slug}`}
              >
                Arrange my repair <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
        <section className="container-12 lg-section">
          <div className="lg-refurb-banner">
            <div>
              <h2>Meet your next MacBook.</h2>
              <p>
                Refurbished, tested and ready for a fresh start.
                <br />
                {SITE.refurbWarranty} warranty included.
              </p>
              <Link to="/shop/" className="lg-button lg-button-glass">
                Explore refurbished tech <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="lg-refurb-product">
              <img
                src="/images/macbook-air-m1-silver-hero.webp"
                srcSet="/images/macbook-air-m1-silver-hero-640.webp 640w, /images/macbook-air-m1-silver-hero.webp 1200w"
                sizes="(max-width: 767px) 90vw, 540px"
                alt="Refurbished silver MacBook Air"
                width="1200"
                height="896"
                loading="lazy"
              />
              <span>
                MacBooks, iMacs &amp; more <ArrowUpRight size={17} />
              </span>
            </div>
          </div>
        </section>
        <section className="container-12 lg-section lg-faq-section">
          <div>
            <h2>Repair questions</h2>
            <a
              href={whatsappHref(repairQuoteMessage("a repair"))}
              target="_blank"
              rel="noopener"
              className="lg-text-link"
            >
              <MessageCircle size={18} /> Ask us on WhatsApp{" "}
              <ArrowUpRight size={17} />
            </a>
          </div>
          <div>
            {FAQS.map((faq) => (
              <details className="lg-faq" key={faq.q}>
                <summary>
                  {faq.q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="container-12 lg-areas">
          <h2>Areas we serve</h2>
          <div>
            {AREAS_COVERED.map((area) => (
              <Link to={`/areas/${area.slug}/`} key={area.slug}>
                {area.name}
                <span>{area.postcode}</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="lg-final-cta">
          <div className="container-12">
            <h2>
              Good tech deserves
              <br />
              <span>another chance.</span>
            </h2>
            <div>
              <Link to="/book/" className="lg-button lg-button-lime">
                Get a repair quote <ArrowUpRight size={19} />
              </Link>
              <a
                href={whatsappHref(repairQuoteMessage("a repair"))}
                target="_blank"
                rel="noopener"
                className="lg-button lg-button-glass"
              >
                <MessageCircle size={18} /> WhatsApp us
              </a>
            </div>
            <p>Visit {SITE.street}, {SITE.locality} · {SITE.postcode}</p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
