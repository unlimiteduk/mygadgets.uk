import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

const REPAIR_CATEGORIES = [
  ["macbook", "MacBook"],
  ["iphone", "iPhone"],
  ["laptop", "Windows laptop"],
  ["console", "Game consoles"],
  ["ipad", "iPad"],
  ["samsung", "Samsung Galaxy"],
];

export default function DeviceDirectory() {
  return (
    <div className="bench-device-grid">
      {REPAIR_CATEGORIES.map(([slug, label]) => (
        <Link key={slug} to={`/repairs/${slug}/`}>
          <div>
            <img
              loading="lazy"
              src={`/images/devices/${slug}-200.webp`}
              srcSet={`/images/devices/${slug}-200.webp 200w, /images/devices/${slug}.webp 400w`}
              sizes="(max-width: 690px) 42vw, (max-width: 980px) 27vw, 180px"
              alt={slug === "console" ? "Game console repair" : `${label} repair`}
              width="400"
              height="400"
            />
          </div>
          <span>
            {label}
            <ArrowUpRight size={18} />
          </span>
        </Link>
      ))}
    </div>
  );
}
