import { Link } from "react-router";
import { ChevronDown, CircleCheck, Gamepad2, Laptop, Smartphone, Star } from "lucide-react";
import RepairFinder from "@/components/RepairFinder";
import { useGoogleRating } from "@/components/useGoogleRating";
import { SITE, warrantyHyphen } from "@/data/site";
import { repairQuoteMessage, whatsappHref } from "@/lib/whatsapp";
import "./shop-hero.css";

/** Static homepage hero. The photograph is the flatlay used before the swipe carousel. */
export default function ShopHero() {
  const rating = useGoogleRating();
  const score = rating.average.toFixed(1);
  return (
    <section className="device-stage shop-hero" aria-labelledby="home-title">
      <picture className="device-still">
        <source media="(max-width: 690px)" srcSet="/images/workshop-portrait.webp" />
        <img
          src="/images/workshop-flatlay.webp"
          alt="Repair bench with phones, laptops and tools at My Gadgets Whitton"
          width={1536}
          height={1024}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="stage-center">
        <h1 id="home-title">
          Your tech, repaired.
          <br />
          Here in Whitton.
        </h1>
        <p className="shop-hero-service">
          MacBook, laptop, phone and console repair in Whitton, Twickenham.
        </p>
        <div className="stage-assurances">
          <span>
            <CircleCheck />
            Free diagnosis
          </span>
          <span>
            <CircleCheck />
            Walk-ins welcome
          </span>
          <Link to="/warranty/">
            <CircleCheck />
            {warrantyHyphen(SITE.repairsWarranty)} repair warranty
          </Link>
          <Link to="/reviews/" aria-label={`${score} out of 5 from ${rating.count} Google reviews`}>
            <Star size={16} fill="currentColor" />
            {score} from {rating.count} Google reviews
          </Link>
        </div>
        <div className="shop-hero-actions">
          <Link to="/book/" className="mg-pill shop-hero-primary">
            Book a repair
          </Link>
          <a href={SITE.landlineHref} className="mg-pill shop-hero-secondary">
            Call {SITE.landlineDisplay}
          </a>
          <a
            href={whatsappHref(repairQuoteMessage("a repair"))}
            className="mg-pill shop-hero-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {SITE.whatsappDisplay}
          </a>
        </div>
        <RepairFinder />
        <a className="stage-browse" href="#repairs">
          Browse all devices <ChevronDown size={15} />
        </a>
      </div>
      <nav className="stage-families" aria-label="Popular repair categories">
        <Link to="/repairs/macbook/">
          <Laptop /> MacBook
        </Link>
        <Link to="/repairs/iphone/">
          <Smartphone /> iPhone
        </Link>
        <Link to="/repairs/console/">
          <Gamepad2 /> Consoles
        </Link>
      </nav>
    </section>
  );
}
