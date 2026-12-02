import { useEffect } from "react";
import { useLocation } from "react-router";
import { SITE, canonical } from "@/data/site";
import { localBusinessSchema } from "@/lib/seo-schema";
import { registerPrerenderHead } from "@/prerender-status";

interface SeoProps {
  title: string;
  description: string;
  path: string; // canonical path, e.g. /repairs/macbook/screen-replacement/
  schema?: object | object[]; // page-specific JSON-LD
  robots?: string;
  ogType?: "website" | "article";
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
}

function upsertMeta(
  attr: "name" | "property",
  key: string,
  content: string | undefined,
) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!content) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function Seo({
  title,
  description,
  path,
  schema,
  robots,
  ogType = "website",
  image,
  imageAlt,
  publishedTime,
}: SeoProps) {
  const { pathname } = useLocation();
  const graph = [
    localBusinessSchema(),
    ...(Array.isArray(schema) ? schema : schema ? [schema] : []),
  ];
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
  const canonicalHref = canonical(path);
  const socialImage = image ?? `${SITE.domain}/images/storefront.webp`;
  const socialAlt = imageAlt ?? "My Gadgets Whitton on Whitton High Street";

  registerPrerenderHead({
    title,
    description,
    canonical: canonicalHref,
    jsonLd,
    robots,
    ogType,
    image: socialImage,
    imageAlt: socialAlt,
    publishedTime,
  });

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);
    const social = {
      type: ogType,
      locale: "en_GB",
      site_name: SITE.name,
      title,
      description,
      url: canonicalHref,
      image: socialImage,
      "image:alt": socialAlt,
    };
    Object.entries(social).forEach(([key, value]) =>
      upsertMeta("property", `og:${key}`, value),
    );
    upsertMeta("property", "article:published_time", publishedTime);
    Object.entries({
      card: "summary_large_image",
      title,
      description,
      image: social.image,
    }).forEach(([key, value]) => upsertMeta("name", `twitter:${key}`, value));
    let link = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalHref);

    const id = "jsonld-page";
    document.getElementById(id)?.remove();
    const script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    script.textContent = jsonLd;
    document.head.appendChild(script);
  }, [
    title,
    description,
    canonicalHref,
    jsonLd,
    robots,
    pathname,
    ogType,
    socialImage,
    socialAlt,
    publishedTime,
  ]);

  return null;
}
