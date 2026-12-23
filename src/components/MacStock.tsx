import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import {
  MACBOOK_COLLECTION_URL,
  acceptMacbookStock,
  checkoutUrl,
  filterMacbooks,
  formatGbp,
  productUrl,
  type MacbookProduct,
  type MacbookStock,
} from "@/lib/macbook-stock";
import "./mac-stock.css";

interface MacStockProps {
  family?: string;
  heading?: string;
  compact?: boolean;
}

function StockFallback() {
  return (
    <div className="mac-stock-fallback">
      <p>
        Live refurbished MacBook stock, GBP prices and availability are listed on
        our online store. Buy there for UK delivery, or collect from the Whitton
        shop.
      </p>
      <div className="mac-stock-fallback-actions">
        <a className="btn btn-signal" href={MACBOOK_COLLECTION_URL} target="_blank" rel="noopener noreferrer">
          Browse live MacBook stock <ArrowUpRight size={16} />
        </a>
        <Link className="btn btn-ghost" to="/contact/">
          Visit the Whitton shop
        </Link>
      </div>
    </div>
  );
}

function StockCard({ product }: { product: MacbookProduct }) {
  const soldOut = !product.available;
  return (
    <article className={`mac-stock-card${soldOut ? " is-sold-out" : ""}`}>
      <a
        className="mac-stock-photo"
        href={productUrl(product.handle)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src={product.image}
          alt={product.title}
          width="800"
          height="520"
          loading="eager"
          decoding="async"
        />
        <span className={`mac-stock-badge${soldOut ? " is-sold-out" : ""}`}>
          {soldOut ? "Sold out" : "In stock"}
        </span>
      </a>
      <div className="mac-stock-body">
        <p className="mac-stock-type">{product.productType || "MacBook"}</p>
        <h3>
          <a href={productUrl(product.handle)} target="_blank" rel="noopener noreferrer">
            {product.title}
          </a>
        </h3>
        <p className="mac-stock-price">{formatGbp(product.price)}</p>
        {soldOut ? (
          <p className="mac-stock-note">This machine is currently sold out. See the live listing for updates.</p>
        ) : (
          <div className="mac-stock-actions">
            <a
              className="btn btn-signal"
              href={checkoutUrl(product.variantId)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buy Now
            </a>
            <a
              className="btn btn-ghost"
              href={productUrl(product.handle)}
              target="_blank"
              rel="noopener noreferrer"
            >
              View &amp; Buy
            </a>
          </div>
        )}
        {soldOut && (
          <a
            className="mac-stock-view"
            href={productUrl(product.handle)}
            target="_blank"
            rel="noopener noreferrer"
          >
            View listing <ArrowUpRight size={15} />
          </a>
        )}
      </div>
    </article>
  );
}

export default function MacStock({ family, heading, compact = false }: MacStockProps) {
  const [stock, setStock] = useState<MacbookStock | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/macbooks/", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload: unknown) => {
        const next = acceptMacbookStock(payload);
        if (!next) {
          setFailed(true);
          return;
        }
        setStock(next);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const products = stock ? filterMacbooks(stock.products, family) : [];
  const showCards = Boolean(stock && stock.source !== "fallback" && products.length);
  const inStockCount = products.filter((product) => product.available).length;
  const noun =
    family === "macbook-air"
      ? inStockCount === 1
        ? "MacBook Air"
        : "MacBook Airs"
      : family === "macbook-pro"
        ? inStockCount === 1
          ? "MacBook Pro"
          : "MacBook Pros"
        : family === "imac"
          ? inStockCount === 1
            ? "iMac"
            : "iMacs"
          : inStockCount === 1
            ? "MacBook"
            : "MacBooks";
  const soldOutLine =
    family === "macbook-air"
      ? "Every listed MacBook Air is currently sold out."
      : family === "macbook-pro"
        ? "Every listed MacBook Pro is currently sold out."
        : family === "imac"
          ? "Every listed iMac is currently sold out."
          : "Every listed MacBook is currently sold out.";

  return (
    <div className={`mac-stock${compact ? " is-compact" : ""}`}>
      {heading && <h2 className="h2 mac-stock-heading">{heading}</h2>}
      {!showCards && <StockFallback />}
      {showCards && (
        <>
          <p className="mac-stock-summary">
            {inStockCount ? `${inStockCount} ${noun} in stock now.` : soldOutLine}{" "}
            Prices are live from{" "}
            <a href={MACBOOK_COLLECTION_URL} target="_blank" rel="noopener noreferrer">
              mygadgets.uk
            </a>
            . Buy online, or{" "}
            <Link to="/contact/">visit {SITE.street}, Whitton</Link> to collect in store.
          </p>
          <div className="mac-stock-grid">
            {products.map((product) => (
              <StockCard key={product.handle} product={product} />
            ))}
          </div>
        </>
      )}
      {failed && stock === null && (
        <p className="mac-stock-note">
          Live stock could not be loaded just now. Use the store link above, or
          call {SITE.landlineDisplay}.
        </p>
      )}
    </div>
  );
}
