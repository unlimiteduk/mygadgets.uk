import { Link } from "react-router";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { breadcrumbSchema } from "@/lib/seo-schema";
import { SITE } from "@/data/site";

export default function Credits() {
  return (
    <Layout>
      <Seo
        title={`Image and model credits | ${SITE.name}`}
        description="Licences for the studio lighting and the 3D device models on the My Gadgets Whitton homepage."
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
          The homepage hero is original geometry made for {SITE.name}. The studio lighting is a public-domain HDRI. Nothing here uses an Apple or Samsung logo.
        </p>
        <ul className="body-copy" style={{ marginTop: 28, paddingLeft: 18, maxWidth: "70ch", lineHeight: 1.6 }}>
          <li>
            Device models (laptop, phone, second phone, controller, memory and SSD): original meshes in{" "}
            <code>public/models/</code>, built by <code>scripts/build-device-models.mjs</code>. Licence: original work for {SITE.name}, commercial use on this site.
          </li>
          <li>
            Studio lighting: <a href="https://polyhaven.com/a/studio_small_09">Poly Haven — Studio Small 09</a> by Jarod Guest. Licence: CC0. File: <code>public/hdri/studio_small_09_1k.hdr</code>.
          </li>
          <li>
            Laptop screen: cropped from the shop’s own MacBook photograph at <code>public/images/swipe/hero-macbook.webp</code>.
          </li>
        </ul>
        <p style={{ marginTop: 28 }}>
          <Link to="/">Back to the workshop</Link>
        </p>
      </section>
    </Layout>
  );
}
