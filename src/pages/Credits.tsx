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
        description="Credits for the photographs and films prepared for the My Gadgets Whitton site."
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
          The homepage hero uses the workshop photograph already published on this site. Turntable films were made for an earlier homepage and are not shown there now.
        </p>
        <ul className="body-copy" style={{ marginTop: 28, paddingLeft: 18, maxWidth: "70ch", lineHeight: 1.6 }}>
          <li>
            Homepage photograph: <code>public/images/workshop-flatlay.webp</code> and <code>public/images/workshop-portrait.webp</code>. Already used on this site.
          </li>
          <li>
            Turntable films: <code>public/videos/swipe/</code>. H.264 and VP9 encodes of the films made for this homepage.
          </li>
          <li>
            DualSense photograph on the joystick repair page and the stick-drift guide: Chris Woodrich,{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, via{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Playstation_5_DualSense_controller_in_Midnight_Black,_2026-02-07_(front).jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.
            Fitted to a 16:9 frame on white and saved as WebP.
          </li>
          <li>
            Joystick potentiometer in the stick-drift guide: Raimond Spekking,{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, via{" "}
            <a href="https://commons.wikimedia.org/wiki/File:PDP_Afterglow_PL-3702_for_Xbox_360_-_Joystick_potentiometer-8608.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.
            The module is on an Xbox board. It is not a DualSense or TMR part. Resized and saved as WebP.
          </li>
        </ul>
        <p style={{ marginTop: 28 }}>
          <Link to="/">Back to the workshop</Link>
        </p>
      </section>
    </Layout>
  );
}
