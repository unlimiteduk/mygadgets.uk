import type { ReactNode } from "react";
import { Link } from "react-router";
import Seo from "@/components/Seo";
import { breadcrumbSchema } from "@/lib/seo-schema";
import Layout from "@/components/Layout";
import Crumbs from "@/components/Crumbs";
import Docket from "@/components/Docket";
import { SITE } from "@/data/site";

const UPDATED = "5 December 2026";

const [weekday, saturday, sunday] = SITE.hours;

function Block({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div style={{ borderTop: "1px solid var(--bench-rule)", paddingBlock: 24 }}>
      <h2 className="h3" style={{ margin: "0 0 8px", color: "var(--bench-ink)" }}>
        {title}
      </h2>
      <div className="body-copy blog-prose">
        {children}
      </div>
    </div>
  );
}

export default function Terms() {
  return (
    <Layout>
      <Seo
        title={`Terms and conditions | ${SITE.name}`}
        description={`Terms for repairs and refurbished devices at ${SITE.name}, ${SITE.street}, ${SITE.locality}. Quotes, your files, a written ${SITE.repairsWarranty} warranty, and payment.`}
        path="/terms/"
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms and conditions", path: "/terms/" },
        ])}
      />
      <section className="container-12 section-pad">
        <Crumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Terms and conditions" },
          ]}
        />
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-7">
            <h1 className="display-l" style={{ margin: 0, color: "var(--bench-ink)" }}>
              Terms and conditions
            </h1>
            <p style={{ color: "#4B5563", fontSize: "1.125rem", marginTop: 20, maxWidth: "58ch" }}>
              These terms cover repairs and refurbished devices from {SITE.legalName}, trading as {SITE.name}, at {SITE.street}, {SITE.locality}, {SITE.region} {SITE.postcode}. They also cover enquiries by phone, WhatsApp, email, this website, Google Business Profile and Facebook. Last updated {UPDATED}.
            </p>
            <p className="body-copy" style={{ color: "#374151" }}>
              Opening hours are {weekday.days} {weekday.opens}–{weekday.closes}, {saturday.days} {saturday.opens}–{saturday.closes}, and {sunday.days} {sunday.opens.toLowerCase()}. Phone <a href={SITE.landlineHref}>{SITE.landlineDisplay}</a> or <a href={SITE.mobileHref}>{SITE.mobileDisplay}</a> (mobile and WhatsApp). Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>

            <Block title="Quotes and diagnostics">
              <p>
                Diagnosis is free. We inspect the device and give you a written quote before paid work starts. Nothing is charged until you approve that quote. This website does not publish repair prices. The quote for your device is the price that applies. If we cannot fix it, you pay nothing.
              </p>
              <p>
                You can walk in during opening hours. A request for collection is not agreed until we confirm it. We only accept a device by post where that repair’s page on this website says so, and that page states the return postage for the job.
              </p>
            </Block>

            <Block title="Your files">
              <p>
                Before you leave a device with us, or post one where a page says we accept it, back up photos, files, accounts and game saves if you can. Tell us if the data matters more than the repair.
              </p>
              <p>
                Screen, battery, port and HDMI repairs do not wipe your storage. We only open what we need to test or repair the device. If storage has failed and something would have to be erased, we tell you first. For data recovery, if we cannot recover the files you asked for, you pay nothing. Recovery is not promised before diagnosis.
              </p>
            </Block>

            <Block title="Parts">
              <p>
                Ask us which part grade is included in your quote, whether any features are affected, and what the written repair warranty covers, before you approve the work.
              </p>
            </Block>

            <Block title="Warranty">
              <p>
                Repairs carry a written warranty of {SITE.repairsWarranty} on the part we fitted and the work we did. Refurbished devices carry a written warranty of {SITE.refurbWarranty}. Your docket is the record for that job. The warranty does not cover new physical damage, liquid damage after the repair, or a fault we did not work on. Liquid-damage repairs are covered for the specific circuits we repaired, for the same {SITE.repairsWarranty}.
              </p>
              <p>
                How a claim works is set out on the <Link to="/warranty/">warranty page</Link>. Your statutory rights under the Consumer Rights Act 2015 sit alongside this warranty and are not affected by it.
              </p>
            </Block>

            <Block title="Uncollected devices">
              <p>
                When a device is ready, we contact you using the details you gave us. Please collect it. This page does not set a fixed number of days we will store an uncollected device. We will tell you at the time how long we can keep it. We do not sell or dispose of a device without trying to reach you first.
              </p>
            </Block>

            <Block title="Refurbished devices">
              <p>
                Refurbished devices include a written {SITE.refurbWarranty} warranty. It covers hardware failure in normal use, including the battery holding within 10% of its listed health. It does not cover drops, spills or software you install. You can inspect a machine in the shop before you buy. Live MacBook stock and GBP prices on this website come from our online store at mygadgets.uk. Checkout for those machines is completed on mygadgets.uk. You can also buy or collect in the Whitton shop.
              </p>
              <p>
                Under the Consumer Rights Act 2015, goods must be of satisfactory quality, fit for purpose and as described. Those rights sit alongside the warranty and are not replaced by it.
              </p>
            </Block>

            <Block title="Payment">
              <p>
                Nothing is charged until you approve a written quote. You pay that amount when we agree, which is normally when you collect the device or when you buy a refurbished machine in the shop. In the shop we take card, contactless and cash. This website does not take card payments. If we buy a device from you, payment is by bank transfer, as the sell-your-device page says. This page does not add a fee, a deposit rule or a discount.
              </p>
            </Block>

            <Block title="Governing law">
              <p>
                These terms are governed by the law of England and Wales. The courts of England and Wales will hear disputes, without taking away any right you have to bring a claim in your home part of the United Kingdom where the law gives you that choice.
              </p>
            </Block>

            <p className="body-copy" style={{ marginTop: 8, color: "#374151" }}>
              How we handle personal information is in the <Link to="/privacy-policy/">privacy policy</Link>.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <Docket
              id="TERMS"
              title="The short version"
              rows={[
                { k: "REPAIRS", v: SITE.repairsWarranty, ok: true },
                { k: "REFURBISHED", v: SITE.refurbWarranty, ok: true },
                { k: "DIAGNOSIS", v: "Free" },
                { k: "PRICES", v: "Quoted in store" },
              ]}
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
