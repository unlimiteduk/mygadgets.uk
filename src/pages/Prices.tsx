import { Link } from "react-router";
import Seo from "@/components/Seo";
import { breadcrumbSchema } from "@/lib/seo-schema";
import Layout from "@/components/Layout";
import Crumbs from "@/components/Crumbs";
import { SITE } from "@/data/site";

export default function Prices() {
  return (
    <Layout>
      <Seo
        title={"Repair assessment in Whitton | " + SITE.name}
        description="Visit My Gadgets on Whitton High Street for a repair assessment. We inspect your device and provide the price in store before any work starts."
        path="/repairs/prices/"
        schema={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Repairs", path: "/repairs/" }, { name: "Repair assessment", path: "/repairs/prices/" }])}
      />
      <section className="container-12 section-pad">
        <Crumbs items={[{ name: "Home", path: "/" }, { name: "Repairs", path: "/repairs/" }, { name: "Repair assessment" }]} />
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-8">
            <h1 className="display-l" style={{ margin: 0 }}>Prices are provided in store</h1>
            <p className="body-copy text-muted" style={{ fontSize: "1.125rem", marginTop: 24 }}>
              Bring your device to My Gadgets, 23 High Street, Whitton. We inspect the fault, explain your options and confirm the price in store before any work starts.
            </p>
            <p className="body-copy text-muted">The repair depends on your exact model, the fault and the parts needed. Contact the shop to arrange a visit or ask about the repair process.</p>
            <div className="action-row" style={{ marginTop: 28 }}>
              <a className="btn btn-signal" href={SITE.directionsHref} target="_blank" rel="noopener">Get directions to the shop</a>
              <a className="btn btn-ghost" href={SITE.landlineHref}>Call {SITE.landlineDisplay}</a>
              <Link className="btn btn-ghost" to="/repairs/">Explore repair services</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
