import { Link } from 'react-router';
import DeviceDirectory from "@/components/DeviceDirectory";
import RepairFinder from "@/components/RepairFinder";
import Seo from '@/components/Seo';
import { breadcrumbSchema } from "@/lib/seo-schema";
import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import Docket from '@/components/Docket';
import Crumbs from '@/components/Crumbs';
import ImageCredit from '@/components/ImageCredit';
import { DEVICE_HUBS, docketCode, servicesByDevice } from '@/data/services';
import { SITE } from '@/data/site';

export default function RepairsHub() {
  return (
    <Layout>
      <Seo
        title={`Computer, MacBook, laptop and console repairs | ${SITE.name}`}
        description="MacBook, laptop, PlayStation, Xbox, iMac and PC repairs on Whitton High Street. Prices are provided in store after inspection. Free diagnosis before any work."
        path="/repairs/"
        schema={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Repairs', path: '/repairs/' }])}
      />
      <section className="container-12 section-pad">
        <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Repairs' }]} />
        <div className="repair-directory-head">
          <h1 className="display-l">Find your repair</h1>
          <RepairFinder />
        </div>
        <DeviceDirectory />
        <section className="repair-directory-details">
          <h2 className="h2">Repair services in Whitton</h2>
            <p className="body-copy text-muted" style={{ fontSize: '1.125rem', marginTop: 20 }}>
              We inspect the device and provide the price in store before work starts. A PS5 HDMI port can also be posted, repaired the same day it arrives, with free return postage. Overheating, random restarts, shutting down and no power are quoted after a free diagnosis, as are iMac, PC and some laptop jobs. If we cannot fix it, you pay nothing.
            </p>
        </section>
        {DEVICE_HUBS.map((d) => {
          const services = servicesByDevice(d.slug);
          return (
            <Reveal key={d.slug}>
              <div style={{ marginBottom: 72 }}>
                <div className="grid-12" style={{ alignItems: 'baseline', marginBottom: 24 }}>
                  <div className="col-span-12 lg:col-span-4">
                    <h2 className="h2" style={{ margin: 0, color: 'var(--bench-ink)' }}>
                      <Link to={`/repairs/${d.slug}/`} style={{ color: 'inherit', textDecoration: 'none' }}>{d.label} →</Link>
                    </h2>
                    <p className="small text-muted" style={{ marginTop: 8, marginBottom: 0 }}>{d.blurb}</p>
                  </div>
                </div>
                {services.length > 0 ? (
                <div className="grid-12">
                  {services.map((s) => (
                    <div key={s.slug} className="col-span-12 md:col-span-6 lg:col-span-4">
                      <Docket
                        image={s.photoInListing === false ? undefined : s.photoImage}
                        imageAlt={s.photoImageAlt ?? s.name}
                        imageSrcSet={s.photoImageSrcSet}
                        imageSizes="(max-width: 767px) 92vw, 380px"
                        imageFit={s.photoCredit ? 'contain' : 'cover'}
                        imageCaption={s.photoInListing === false || !s.photoCredit ? undefined : <ImageCredit credit={s.photoCredit} />}
                        id={docketCode(s)}
                        title={`${d.label} ${s.name.toLowerCase()}`}
                        href={`/repairs/${s.slug}/`}
                        rows={s.quoteOnly ? [
                          { k: 'QUOTE', v: 'Provided in store' },
                          { k: 'DIAGNOSIS', v: 'Free' },
                          { k: 'WARRANTY', v: SITE.repairsWarranty },
                        ] : [
                          { k: 'FROM', v: s.fromPrice, price: true },
                          { k: 'TURNAROUND', v: s.turnaround, ok: true },
                          { k: 'WARRANTY', v: SITE.repairsWarranty },
                        ]}
                      />
                    </div>
                  ))}
                </div>
                ) : (
                  <div className="link-list">
                    {(d.links ?? []).map((l) => (
                      <Link key={l.href} to={l.href}>
                        <span>{l.label}</span>
                        <span className="arrow">{l.note ?? 'View'} →</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}

        <Reveal>
          <div className="panel" style={{ padding: 32, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
            <div>
              <h3 className="h3" style={{ margin: '0 0 6px', color: 'var(--bench-ink)' }}>Bring your device in</h3>
              <p className="text-muted" style={{ margin: 0 }}>We inspect the fault and provide the price in store before work starts.</p>
            </div>
            <Link to="/repairs/prices/" className="btn btn-signal">Plan your repair visit →</Link>
          </div>
        </Reveal>
      </section>
    </Layout>
  );
}
