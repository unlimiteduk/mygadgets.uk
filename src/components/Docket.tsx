import type { ReactNode } from 'react';
import { Link } from 'react-router';

export interface DocketRow {
  k: string;
  v: string;
  price?: boolean;
  ok?: boolean;
  warn?: boolean;
}

interface DocketProps {
  id: string;
  title: string;
  rows: DocketRow[];
  href?: string;
  className?: string;
  image?: string;
  imageAlt?: string;
  imageSrcSet?: string;
  imageSizes?: string;
  imageFit?: 'cover' | 'contain';
  imageCaption?: ReactNode;
}

export default function Docket({ id, title, rows, href, className = '', image, imageAlt, imageSrcSet, imageSizes, imageFit = 'cover', imageCaption }: DocketProps) {
  // Callers cut slugs to a fixed length, which can leave a dangling hyphen
  // ("logic-board-repair" -> "LOGIC-"). Trim it so the ID reads cleanly.
  const docketId = id.replace(/-+$/, '');
  const body = (
    <>
      {image && (
        <figure className="docket-photo" style={{ margin: 0 }}>
          <img src={image} srcSet={imageSrcSet} sizes={imageSrcSet ? imageSizes : undefined} alt={imageAlt ?? ''} width={800} height={500} loading="lazy" decoding="async" style={{ objectFit: imageFit }} />
        </figure>
      )}
      <div className="docket-id">MG-{docketId}</div>
      <div className="docket-body">
        <div className="docket-title">{title}</div>
        {rows.map((r) => (
          <div className="docket-row" key={r.k}>
            <span className="k">{r.k}</span>
            <span className={`v ${r.price ? 'price-v' : ''} ${r.ok ? 'text-ok' : ''} ${r.warn ? 'text-warn' : ''}`}>
              {r.v}
            </span>
          </div>
        ))}
      </div>
      {imageCaption && <figcaption className="image-credit" style={{ paddingBottom: 14 }}>{imageCaption}</figcaption>}
    </>
  );
  const cls = `docket ${className}`;
  if (href) {
    return (
      <Link to={href} className={cls} style={{ display: 'block', textDecoration: 'none' }}>
        {body}
      </Link>
    );
  }
  return <div className={cls}>{body}</div>;
}
