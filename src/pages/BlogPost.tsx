import { useParams, Link } from "react-router";
import Seo from "@/components/Seo";
import { breadcrumbSchema } from "@/lib/seo-schema";
import Layout from "@/components/Layout";
import Crumbs from "@/components/Crumbs";
import PhotoSlot from "@/components/PhotoSlot";
import ImageCredit from "@/components/ImageCredit";
import {
  getPost,
  BLOG_POSTS,
  type BlogBlock,
  type BlogInline,
} from "@/data/blog";
import { SITE, canonical } from "@/data/site";
import NotFound from "./NotFound";

function Inline({ parts }: { parts: BlogInline[] }) {
  return parts.map((part, i) =>
    typeof part === "string" ? (
      <span key={i}>{part}</span>
    ) : (
      <Link key={i} to={part.to}>
        {part.text}
      </Link>
    ),
  );
}

function Block({ block }: { block: BlogBlock }) {
  if (block.type === "h2") {
    return <h2 className="h2">{block.text}</h2>;
  }
  if (block.type === "h3") {
    return <h3 className="h3">{block.text}</h3>;
  }
  if (block.type === "figure") {
    return (
      <figure style={{ margin: "28px 0" }}>
        <img
          src={block.src}
          srcSet={block.srcSet}
          sizes="(max-width: 767px) 92vw, 680px"
          alt={block.alt}
          width={block.width}
          height={block.height}
          loading="lazy"
          decoding="async"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            borderRadius: "var(--radius-card)",
            border: "1px solid var(--bench-rule)",
          }}
        />
        <figcaption className="image-credit" style={{ paddingLeft: 0 }}>
          <ImageCredit credit={block.credit} />
        </figcaption>
      </figure>
    );
  }
  if (block.type === "ul" || block.type === "ol") {
    const List = block.type;
    return (
      <List>
        {block.items.map((item, i) => (
          <li key={i}>
            <Inline parts={item} />
          </li>
        ))}
      </List>
    );
  }
  return (
    <p>
      <Inline parts={block.text} />
    </p>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug ?? "");
  if (!post) return <NotFound />;

  const path = `/blog/${post.slug}/`;
  const pageUrl = canonical(path);
  const image = post.coverImage
    ? `${SITE.domain}${post.coverImage}`
    : `${SITE.domain}${SITE.brandImage}`;
  const more = [...BLOG_POSTS]
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <Layout>
      <Seo
        title={`${post.title} | ${SITE.name}`}
        description={post.metaDescription}
        path={path}
        ogType="article"
        image={image}
        imageAlt={post.coverShot}
        publishedTime={post.date}
        schema={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog/" },
            { name: post.title, path },
          ]),
          {
            "@type": "BlogPosting",
            "@id": `${pageUrl}#article`,
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.date,
            dateModified: post.date,
            inLanguage: "en-GB",
            mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
            image,
            author: { "@id": `${SITE.domain}/#business` },
            publisher: { "@id": `${SITE.domain}/#business` },
            isPartOf: { "@id": `${canonical("/blog/")}#blog` },
          },
        ]}
      />
      <section className="container-12 section-pad">
        <Crumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog/" },
            { name: post.title },
          ]}
        />
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-8">
            <p className="mono small" style={{ color: "#6B7280", margin: 0 }}>
              {new Date(post.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}{" "}
              · {post.author}
            </p>
            <h1
              className="display-l"
              style={{ margin: "12px 0 28px", color: "var(--bench-ink)" }}
            >
              {post.title}
            </h1>
            {post.coverImage ? (
              <figure style={{ margin: 0 }}>
                <div
                  style={{
                    aspectRatio: "16 / 9",
                    borderRadius: "var(--radius-card)",
                    overflow: "hidden",
                    border: "1px solid var(--bench-rule)",
                    background: "#fff",
                  }}
                >
                  <img
                    src={post.coverImage}
                    srcSet={post.coverSrcSet}
                    sizes={post.coverSrcSet ? "(max-width: 767px) 92vw, 720px" : undefined}
                    alt={post.coverShot}
                    width={1600}
                    height={900}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: post.coverCredit ? "contain" : "cover",
                      display: "block",
                    }}
                  />
                </div>
                {post.coverCredit && (
                  <figcaption className="image-credit" style={{ paddingLeft: 0 }}>
                    <ImageCredit credit={post.coverCredit} />
                  </figcaption>
                )}
              </figure>
            ) : (
              <PhotoSlot shot={post.coverShot} ratio="16 / 9" />
            )}
            <div className="blog-prose" style={{ maxWidth: "68ch", marginTop: 32 }}>
              {post.blocks
                ? post.blocks.map((block, i) => <Block key={i} block={block} />)
                : post.bodyParagraphs?.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
            </div>

            {post.related && post.related.length > 0 && (
              <div style={{ maxWidth: "68ch", marginTop: 12 }}>
                <p className="label" style={{ color: "hsl(var(--primary))" }}>
                  Related repairs
                </p>
                <div className="link-list">
                  {post.related.map((item) => (
                    <Link key={item.to} to={item.to}>
                      <span>{item.label}</span>
                      <span className="arrow">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div
              style={{
                marginTop: 40,
                padding: 24,
                borderRadius: 16,
                background: "hsl(var(--accent))",
                maxWidth: "68ch",
              }}
            >
              <p style={{ margin: 0, fontWeight: 700, color: "var(--bench-ink)" }}>
                Visit the shop, or contact us first
              </p>
              <p
                style={{
                  margin: "8px 0 16px",
                  color: "#4B5563",
                  fontSize: "0.9375rem",
                  lineHeight: 1.6,
                }}
              >
                {SITE.name}, {SITE.street}, {SITE.locality}, {SITE.region}{" "}
                {SITE.postcode}. Monday to Friday 9am–6pm, Saturday 10:30am–5pm,
                Sunday closed. Call {SITE.landlineDisplay}, WhatsApp{" "}
                {SITE.mobileDisplay}, or email {SITE.email}.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Link to="/contact/" className="btn btn-signal">
                  Contact the shop
                </Link>
                <Link to="/book/" className="btn btn-ghost">
                  Book a repair
                </Link>
                <a href={SITE.landlineHref} className="btn btn-ghost">
                  Call {SITE.landlineDisplay}
                </a>
              </div>
            </div>
          </div>

          {more.length > 0 && (
            <div
              className="col-span-12 lg:col-span-3 lg:col-start-10"
              style={{ marginTop: 8 }}
            >
              <p
                className="label"
                style={{ color: "hsl(var(--primary))", marginBottom: 16 }}
              >
                More from the bench
              </p>
              <div className="link-list">
                {more.map((p) => (
                  <Link key={p.slug} to={`/blog/${p.slug}/`}>
                    <span>{p.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
