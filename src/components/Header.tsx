import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ArrowUpRight, Menu, Phone, MapPin } from "lucide-react";
import { SITE } from "@/data/site";
import { SLIDES } from "@/components/home/swipe-data";
import { goToSlide, useSlideIndex } from "@/components/home/swipe-bus";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
const NAV = [
  { to: "/repairs/", label: "Repairs" },
  { to: "/buy-refurbished/", label: "Buy refurbished" },
  { to: "/shop/", label: "Shop" },
  { to: "/blog/", label: "Blog" },
  { to: "/track/", label: "Track repair" },
  { to: "/contact/", label: "Find us" },
];
export function Brand() {
  return (
    <span className="lg-brand mg-wordmark">
      <span className="lg-brand-name">
        My Gadgets<span className="mg-dot">.</span>
      </span>
      <span className="lg-brand-locality">{SITE.locality}</span>
    </span>
  );
}
export default function Header() {
  const [open, setOpen] = useState(false);
  const onHome = useLocation().pathname === "/";
  const slide = useSlideIndex();
  const [heroOpen, setHeroOpen] = useState(onHome);
  useEffect(() => {
    if (!onHome) return;
    let frame = 0;
    const read = () => setHeroOpen(document.documentElement.dataset.hero !== "closed");
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-hero"],
    });
    frame = window.requestAnimationFrame(read);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [onHome]);
  const overHero = onHome && heroOpen;
  return (
    <>
      <header className={`lg-header${onHome ? " is-home" : ""}${overHero ? " is-hero" : ""}`}>
        <a className="lg-skip-link" href="#main">
          Skip to content
        </a>
        <div className="container-12 lg-header-inner">
          <Link to="/" aria-label={`${SITE.name} — home`}>
            <Brand />
          </Link>
          {overHero ? (
            <nav className="lg-primary-nav slide-nav" aria-label="Highlights">
              {SLIDES.map((item, index) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={index === slide ? "is-on" : undefined}
                  aria-current={index === slide ? "true" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    goToSlide(index);
                  }}
                >
                  {item.nav}
                </a>
              ))}
            </nav>
          ) : (
            <nav className="lg-primary-nav" aria-label="Primary">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to}>
                  {n.label}
                </NavLink>
              ))}
            </nav>
          )}
          <div className="lg-header-end">
            <a className="header-location" href={SITE.directionsHref}>
              <MapPin size={17} />
              Whitton
            </a>
            <a className="header-phone" href={SITE.landlineHref} aria-label={`Call ${SITE.landlineDisplay}`}>
              <Phone size={20} />
            </a>
            <a className="mg-pill mg-pill-ghost header-call" href={SITE.landlineHref}>
              {SITE.landlineDisplay}
            </a>
            <Link to="/book/" className="mg-pill mg-pill-solid header-book">
              Book a repair
            </Link>
            <button
              className="lg-menu-button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent
            side="right"
            className="lg-mobile-menu z-[80] w-full sm:max-w-sm"
          >
            <SheetTitle>
              <Brand />
            </SheetTitle>
            <SheetDescription className="sr-only">
              Repair services and contact details for the Whitton shop.
            </SheetDescription>
            <nav aria-label="Mobile">
              {NAV.map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                  {n.label}
                  <ArrowUpRight size={19} />
                </Link>
              ))}
            </nav>
            <Link
              to="/book/"
              onClick={() => setOpen(false)}
              className="lg-button lg-button-lime"
            >
              Get a repair quote <ArrowUpRight size={18} />
            </Link>
            <a href={SITE.landlineHref} className="lg-button lg-button-glass">
              <Phone size={17} />
              {SITE.landlineDisplay}
            </a>
            <p>
              23 High Street, Whitton
              <br />
              Twickenham {SITE.postcode}
            </p>
          </SheetContent>
        </Sheet>
      </header>
    </>
  );
}
