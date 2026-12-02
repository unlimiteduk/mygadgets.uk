import Seo from '@/components/Seo';
import { breadcrumbSchema } from "@/lib/seo-schema";
import Layout from '@/components/Layout';
import Crumbs from '@/components/Crumbs';
import BlogPostCard from '@/components/BlogPostCard';
import { BLOG_POSTS } from '@/data/blog';
import { SITE, canonical } from '@/data/site';

export default function BlogIndex() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <Layout>
      <Seo
        title={`Repair guides from the Whitton bench | ${SITE.name}`}
        description={`Guides from ${SITE.name} on PS5 HDMI faults, console overheating, MacBook power problems, SSD upgrades and laptop screens. 23 High Street, TW2 7LB.`}
        path="/blog/"
        schema={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }]),
          {
            '@type': 'Blog',
            '@id': `${canonical('/blog/')}#blog`,
            name: 'From the bench',
            url: canonical('/blog/'),
            inLanguage: 'en-GB',
            publisher: { '@id': `${SITE.domain}/#business` },
          },
        ]}
      />
      <section className="container-12 section-pad">
        <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Blog' }]} />
        <h1 className="display-l" style={{ margin: 0, color: 'var(--bench-ink)' }}>From the bench</h1>
        <p style={{ color: '#4B5563', marginTop: 16, maxWidth: '60ch', marginBottom: 48 }}>
          Practical notes from {SITE.name} at {SITE.street}: what a fault usually means, what is safe to try at home, and how we diagnose it in the shop. The workshop has been here since January 2013.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40 }}>
          {posts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
