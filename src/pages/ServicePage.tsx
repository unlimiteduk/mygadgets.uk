import { useParams, Link } from 'react-router';
import Seo from '@/components/Seo';
import { breadcrumbSchema, faqSchema } from "@/lib/seo-schema";
import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import Docket from '@/components/Docket';
import Crumbs from '@/components/Crumbs';
import ImageCredit from '@/components/ImageCredit';
import { docketCode, getService, SERVICES, type Service } from '@/data/services';
import { AREAS_COVERED, SITE, canonical, postalAddress } from '@/data/site';
import AreaLinks from '@/components/AreaLinks';
import RepairCta from '@/components/RepairCta';
import ActionRow from '@/components/ActionRow';
import RatingStrip from '@/components/RatingStrip';
import { bookPath, repairQuoteMessage } from '@/lib/whatsapp';
import NotFound from './NotFound';

function serviceSchema(svc: Service, path: string) {
  const localAreas = AREAS_COVERED.map((a) => a.name);
  const base = {
    '@type': 'Service',
    name: `${svc.deviceLabel} ${svc.name}`,
    serviceType: svc.name,
    url: canonical(path),
    provider: { '@id': `${SITE.domain}/#business` },
    areaServed: svc.mailIn
      ? [{ '@type': 'Country', name: 'United Kingdom' }, ...localAreas]
      : localAreas,
    ...(svc.mailIn
      ? {
          availableChannel: [
            {
              '@type': 'ServiceChannel',
              name: svc.mailInChannel?.name ?? 'Mail-in PS5 HDMI repair',
              serviceType: svc.mailInChannel?.serviceType ?? 'PS5 HDMI port repair by post',
              servicePhone: { '@type': 'ContactPoint', telephone: SITE.telephone, contactType: 'customer service' },
              servicePostalAddress: postalAddress(),
            },
            {
              '@type': 'ServiceChannel',
              name: 'Walk-in at the Whitton shop',
              serviceLocation: { '@id': `${SITE.domain}/#business` },
            },
          ],
        }
      : {}),
    ...serviceOffer(svc),
  };
  return base;
}

function pricedWhatsApp(svc: Service): string {
  const job = `a ${svc.deviceLabel} ${svc.name.toLowerCase()}`;
  if (!svc.offerPrice) return repairQuoteMessage(job);
  return `Hi, I'd like to book ${job} (${svc.fromPrice}). Model: … Fault: …`;
}

function serviceOffer(svc: Service) {
  if (!svc.offerPrice) return {};
  const description = svc.offerDescription ?? `From £${svc.offerPrice}`;
  return {
    offers: {
      '@type': 'Offer',
      ...(svc.offerName ? { name: svc.offerName } : {}),
      price: svc.offerPrice,
      priceCurrency: 'GBP',
      url: canonical(`/repairs/${svc.slug}/`),
      description,
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: svc.offerPrice,
        priceCurrency: 'GBP',
        description,
      },
    },
  };
}

// Repair service page template (brief §6). Docket header → fault →
// what we do → parts → in-store assessment → warranty → before/after
// → FAQ → cross-links.
export default function ServicePage() {
  const { device, service } = useParams();
  const svc = getService(`${device}/${service}`);
  if (!svc) return <NotFound />;

  const path = `/repairs/${svc.slug}/`;
  const deviceHub = `/repairs/${svc.device}/`;
  const sameDevice = SERVICES.filter((s) => s.device === svc.device && s.slug !== svc.slug);
  const sameFault = SERVICES.filter((s) => s.device !== svc.device && s.name === svc.name);

  return (
    <Layout>
      <Seo
        title={`${svc.title} | ${SITE.name}`}
        description={svc.metaDescription}
        path={path}
        schema={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Repairs', path: '/repairs/' },
            { name: svc.deviceLabel, path: deviceHub },
            { name: svc.name, path },
          ]),
          serviceSchema(svc, path),
          faqSchema(svc.faqs),
        ]}
      />

      {/* Docket header */}
      <section className="container-12" style={{ paddingTop: 64, paddingBottom: 64 }}>
        <Crumbs items={[
          { name: 'Home', path: '/' },
          { name: 'Repairs', path: '/repairs/' },
          { name: svc.deviceLabel, path: deviceHub },
          { name: svc.name },
        ]} />
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-7">
            <h1 className="display-l" style={{ margin: 0, color: 'var(--bench-ink)' }}>
              {svc.h1 ?? `${svc.deviceLabel} ${svc.name.toLowerCase()}`}
            </h1>
            <p className="body-copy text-muted" style={{ fontSize: '1.125rem', marginTop: 20 }}>
              {svc.metaDescription}
            </p>
            <div style={{ marginTop: 28 }}>
              <RatingStrip />
              <ActionRow
                bookLabel={svc.quoteOnly ? "Get a quote for this repair" : "Book a repair"}
                bookTo={bookPath(svc.device, { fault: svc.name })}
                whatsappLabel="WhatsApp a photo of the damage"
                whatsappMessage={pricedWhatsApp(svc)}
              />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9" style={{ marginTop: 24 }}>
            <Docket
              image={svc.photoImage}
              imageAlt={svc.photoImageAlt ?? svc.name}
              imageSrcSet={svc.photoImageSrcSet}
              imageSizes="(max-width: 767px) 92vw, 380px"
              imageFit={svc.photoCredit ? 'contain' : 'cover'}
              imageCaption={svc.photoCredit ? <ImageCredit credit={svc.photoCredit} /> : undefined}
              id={docketCode(svc)}
              title={`${svc.deviceLabel} · ${svc.name}`}
              rows={svc.quoteOnly ? [
                { k: 'QUOTE', v: 'Provided in store' },
                { k: 'DIAGNOSIS', v: 'Free' },
                { k: 'WARRANTY', v: SITE.repairsWarranty },
              ] : [
                { k: 'FROM', v: svc.fromPrice, price: true },
                { k: 'TURNAROUND', v: svc.turnaround, ok: true },
                { k: 'WARRANTY', v: SITE.repairsWarranty },
                { k: 'DIAGNOSIS', v: 'Free' },
              ]}
            />
          </div>
        </div>
      </section>

      {/* What the fault looks like */}
      <section className="container-12" style={{ paddingBottom: 96 }}>
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-4">
            <Reveal><h2 className="h2" style={{ margin: 0, color: 'var(--bench-ink)' }}>What the fault looks like</h2></Reveal>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {svc.faultLooksLike.map((f) => (
                  <li key={f} className="body-copy" style={{ color: '#6B7280', padding: '12px 0 12px 22px', borderBottom: '1px solid var(--bench-rule)', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--signal)' }} className="mono">—</span>{f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What we actually do */}
      <section style={{ background: '#FFFFFF', borderBlock: '1px solid var(--bench-rule)' }}>
        <div className="container-12 section-pad">
          <div className="grid-12">
            <div className="col-span-12 lg:col-span-8">
              <Reveal><h2 className="h2" style={{ marginTop: 0, color: 'var(--bench-ink)' }}>What we actually do</h2></Reveal>
              {svc.whatWeDo.map((p) => (
                <Reveal key={p.slice(0, 24)}>
                  <p className="body-copy text-muted" style={{ borderLeft: '1px solid var(--bench-rule)', paddingLeft: 20, marginBlock: 20 }}>{p}</p>
                </Reveal>
              ))}
              <Reveal>
                <h3 className="h3" style={{ color: 'var(--bench-ink)', marginTop: 40 }}>Parts and grades, stated plainly</h3>
                <p className="body-copy text-muted">{svc.parts}</p>
              </Reveal>
              <Reveal>
                <h3 className="h3" style={{ color: 'var(--bench-ink)', marginTop: 32 }}>Warranty</h3>
                <p className="body-copy text-muted">{svc.warranty} Full terms on the <Link to="/warranty/" style={{ color: 'var(--bench-ink)' }}>warranty page</Link>.</p>
              </Reveal>
              {svc.sections?.map((section) => (
                <Reveal key={section.heading}>
                  <h3 className="h3" style={{ color: 'var(--bench-ink)', marginTop: 40 }}>{section.heading}</h3>
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)} className="body-copy text-muted">{p}</p>
                  ))}
                </Reveal>
              ))}
            </div>

          </div>
        </div>
      </section>

      <section className="bench">
        <div className="container-12 section-pad">
          <div className="grid-12">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="h2" style={{ margin: 0 }}>{svc.quoteOnly ? "A quote for your repair" : "Book this repair"}</h2>
              <p style={{ color: "#4B5563", marginTop: 12, maxWidth: "62ch" }}>{svc.quoteOnly
                ? `The fault and parts depend on your exact device. We diagnose the problem and provide the price in store before starting work. Contact the shop or bring your device to ${SITE.street}, ${SITE.locality}.`
                : `${svc.offerDescription ?? `This repair is ${svc.fromPrice}.`} We still check the device before work starts. The shop is ${SITE.street}, ${SITE.locality}.`}</p>
              <div style={{ marginTop: 28 }}>
                <ActionRow
                  bookLabel={svc.quoteOnly ? "Request a repair quote" : "Book a repair"}
                  bookTo={bookPath(svc.device, { fault: svc.name })}
                  whatsappLabel="WhatsApp the shop"
                  whatsappMessage={pricedWhatsApp(svc)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-12 section-pad">
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-4">
            <Reveal><h2 className="h2" style={{ margin: 0, color: 'var(--bench-ink)' }}>Questions we actually get</h2></Reveal>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Reveal>
              {svc.faqs.map((f) => (
                <details key={f.q} className="faq-item">
                  <summary>{f.q}<span className="faq-marker">+</span></summary>
                  <div className="faq-body">{f.a}</div>
                </details>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <section style={{ borderTop: '1px solid var(--bench-rule)' }}>
        <div className="container-12" style={{ paddingBlock: 64 }}>
          <div className="grid-12">
            <div className="col-span-12 lg:col-span-5">
              <h2 className="h3" style={{ marginTop: 0, color: 'var(--bench-ink)' }}>Other {svc.deviceLabel} faults</h2>
              <div className="link-list">
                {sameDevice.map((s) => (
                  <Link key={s.slug} to={`/repairs/${s.slug}/`}>
                    <span>{s.name}</span>
                    <span className="arrow">{'Get a quote →'}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <h2 className="h3" style={{ marginTop: 0, color: 'var(--bench-ink)' }}>Same fault, other devices</h2>
              <div className="link-list">
                {sameFault.length > 0 ? sameFault.map((s) => (
                  <Link key={s.slug} to={`/repairs/${s.slug}/`}>
                    <span>{s.deviceLabel} {s.name.toLowerCase()}</span>
                    <span className="arrow">{'Get a quote →'}</span>
                  </Link>
                )) : (
                  <p className="small text-muted">This one is {svc.deviceLabel}-specific — board-level work lives on the Mac side of the bench.</p>
                )}
              </div>
            </div>
          </div>
          {svc.related && svc.related.length > 0 && (
            <div className="grid-12" style={{ marginTop: 40 }}>
              <div className="col-span-12">
                <h2 className="h3" style={{ marginTop: 0, color: 'var(--bench-ink)' }}>Related repairs</h2>
                <div className="link-list">
                  {svc.related.map((l) => (
                    <Link key={l.href} to={l.href}>
                      <span>{l.label}</span>
                      <span className="arrow">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      <AreaLinks />
      <RepairCta heading={svc.quoteOnly ? "Call or bring it in" : "Book a repair"} />
    </Layout>
  );
}
