import type { ReactNode } from "react";
import { Link } from "react-router";
import Seo from "@/components/Seo";
import { breadcrumbSchema } from "@/lib/seo-schema";
import Layout from "@/components/Layout";
import Crumbs from "@/components/Crumbs";
import Docket from "@/components/Docket";
import { SITE } from "@/data/site";

const UPDATED = "5 December 2026";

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

export default function Privacy() {
  return (
    <Layout>
      <Seo
        title={`Privacy policy | ${SITE.name}`}
        description={`How ${SITE.legalName} uses personal information for repairs at ${SITE.street}, ${SITE.locality}, ${SITE.region}. Your rights, and how to contact the shop.`}
        path="/privacy-policy/"
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy policy", path: "/privacy-policy/" },
        ])}
      />
      <section className="container-12 section-pad">
        <Crumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Privacy policy" },
          ]}
        />
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-7">
            <h1 className="display-l" style={{ margin: 0, color: "var(--bench-ink)" }}>
              Privacy policy
            </h1>
            <p style={{ color: "#4B5563", fontSize: "1.125rem", marginTop: 20, maxWidth: "58ch" }}>
              This policy explains how {SITE.legalName}, trading as {SITE.name}, uses personal information. It is written for customers in the United Kingdom and follows the UK GDPR and the Data Protection Act 2018. Last updated {UPDATED}.
            </p>

            <Block title="Who we are">
              <p>
                {SITE.legalName} is the data controller. We trade as {SITE.name}. The workshop is at {SITE.street}, {SITE.locality}, {SITE.region} {SITE.postcode}. We are registered in England. The company number is not printed on this website. Ask us if you need it.
              </p>
              <p>
                Privacy requests: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, <a href={SITE.landlineHref}>{SITE.landlineDisplay}</a>, or <a href={SITE.mobileHref}>{SITE.mobileDisplay}</a> (mobile and WhatsApp). You can also write to the address above.
              </p>
            </Block>

            <Block title="What we collect">
              <p>When you contact us or leave a device with us, we may keep:</p>
              <ul>
                <li>Your name, phone number, email address and message.</li>
                <li>Device details and repair notes: the make, model, fault, the work agreed, and the quote or receipt.</li>
                <li>Messages you send by phone, WhatsApp, email, this website, Google Business Profile or Facebook.</li>
              </ul>
              <p>
                The website forms do not save that information on our servers. The contact form opens WhatsApp or your email app. A repair request stays in your browser until you send it on WhatsApp or call us. It can include your name, phone number, device, fault, whether you will walk in, and whether you are asking about collection. Collection is only if we agree it. The sell-your-device page opens WhatsApp. The repair-status page does not look a job up. It asks you to contact the shop, and any reference you type is only included in the WhatsApp message you choose to send.
              </p>
              <p>
                Data stored on a device you bring in is yours. Screen, battery, port and HDMI repairs do not wipe your storage. We only open what we need to test or repair the device. If storage has failed and something would have to be erased, we tell you first. We do not keep a copy of your files once a job is done, unless you have asked us to recover or transfer them and we have agreed to hold them.
              </p>
            </Block>

            <Block title="How and why we use it">
              <p>We use personal information to:</p>
              <ul>
                <li>Quote for, carry out and warranty a repair, or sell a refurbished device (contract).</li>
                <li>Reply to you, keep a record of the job, and run the workshop (legitimate interests).</li>
                <li>Meet accounting and other legal duties (legal obligation).</li>
              </ul>
              <p>
                We do not sell personal information. We do not use it for automated decisions that have a legal effect on you.
              </p>
            </Block>

            <Block title="Payments">
              <p>
                Nothing is charged until you approve a written quote. In the shop we take card, contactless and cash. This website does not take card payments and does not store card numbers. If we buy a device from you, the sell-your-device page says payment is by bank transfer. We use the account details needed to pay you.
              </p>
            </Block>

            <Block title="Cookies and analytics">
              <p>
                This website does not load analytics or advertising tags. There is no Google Analytics, Microsoft Clarity, Vercel Analytics or similar tool in the code. We do not set advertising cookies, and the site does not show a cookie banner, because those tools are not loaded.
              </p>
              <p>
                Fonts are served from this website, not from a third-party font service. The contact page embeds a Google Map. Loading that page can send your IP address and browser details to Google.
              </p>
              <p>
                After a page loads, the browser may request this website’s published Google rating from our own address, /api/google-rating/. That request does not include your name, phone number or message. We do not use it to build a profile of you. If the request fails, the page keeps the rating checked on 27 November 2026.
              </p>
            </Block>

            <Block title="Who else sees it">
              <p>Only where the service is actually in use:</p>
              <ul>
                <li>WhatsApp (Meta), if you message us or send a form that way.</li>
                <li>Facebook (Meta), if you message the shop page, and Google, if you message us on our Google Business Profile or leave a Google review.</li>
                <li>Google, when the contact-page map loads, as described above.</li>
                <li>The email service that delivers mail to {SITE.email}, when you email us.</li>
              </ul>
              <p>
                Those companies process the message under their own terms as well as ours. We do not pass your details to a marketing list.
              </p>
            </Block>

            <Block title="How long we keep it">
              <p>
                We keep enquiry and repair records for as long as we need them to finish the job, deal with a warranty claim, and meet legal and accounting duties. This page does not set a single number of years. Files recovered for you are not kept once the job is done, unless you ask us to hold them and we agree.
              </p>
            </Block>

            <Block title="Your rights">
              <p>
                You can ask for a copy of the personal information we hold, ask us to correct it, erase it, restrict it or transfer it, and you can object to use based on legitimate interests. Where we ever rely on consent, you can withdraw it. We may need to keep some records where the law says we must.
              </p>
              <p>
                To use these rights, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a href={SITE.landlineHref}>{SITE.landlineDisplay}</a> or <a href={SITE.mobileHref}>{SITE.mobileDisplay}</a>. You can also complain to the Information Commissioner’s Office at <a href="https://ico.org.uk" target="_blank" rel="noopener">ico.org.uk</a>. We would like the chance to put a problem right first.
              </p>
            </Block>

            <p className="body-copy" style={{ marginTop: 8, color: "#374151" }}>
              Repair and sale terms are on the <Link to="/terms/">terms and conditions</Link> page. The published warranty is on the <Link to="/warranty/">warranty</Link> page.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <Docket
              id="PRIV"
              title="Who holds your details"
              rows={[
                { k: "CONTROLLER", v: SITE.legalName },
                { k: "WHATSAPP", v: SITE.whatsappDisplay },
                { k: "EMAIL", v: SITE.email },
                { k: "ANALYTICS", v: "None on this site" },
              ]}
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
