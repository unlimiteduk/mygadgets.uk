import { Link } from "react-router";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { breadcrumbSchema } from "@/lib/seo-schema";
import { SITE } from "@/data/site";

export default function Credits() {
  return (
    <Layout>
      <Seo
        title={`Image credits | ${SITE.name}`}
        description="Credits for the homepage photographs and turntable films on the My Gadgets Whitton site."
        path="/credits/"
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Credits", path: "/credits/" },
        ])}
      />
      <section className="container-12 section-pad">
        <h1 className="display-l" style={{ margin: 0, color: "var(--bench-ink)" }}>
          Credits
        </h1>
        <p className="body-copy text-muted" style={{ marginTop: 20, maxWidth: "62ch" }}>
          The homepage hero is the shop’s own photographs, with a short turntable film on each slide. The films were made for {SITE.name} and open and close on those photographs.
        </p>
        <ul className="body-copy" style={{ marginTop: 28, paddingLeft: 18, maxWidth: "70ch", lineHeight: 1.6 }}>
          <li>
            Hero photographs: <code>public/images/swipe/</code>. Shop photographs, used on this site.
          </li>
          <li>
            Turntable films: <code>public/videos/swipe/</code>. H.264 and VP9 encodes of the films made for this homepage.
          </li>
        </ul>
        <p style={{ marginTop: 28 }}>
          <Link to="/">Back to the workshop</Link>
        </p>
      </section>
    </Layout>
  );
}
