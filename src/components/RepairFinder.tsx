import { useId, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Search } from "lucide-react";
import { MODELS } from "@/data/models";
import { DEVICE_HUBS, SERVICES } from "@/data/services";

const destinations = [
  ...DEVICE_HUBS.map((d) => ({
    title: d.label,
    terms: d.slug,
    path: `/repairs/${d.slug}/`,
  })),
  ...MODELS.map((m) => ({
    title: m.name,
    terms: m.identifier,
    path: `/repairs/models/${m.slug}/`,
  })),
  ...SERVICES.map((s) => ({
    terms: `${s.slug} ${s.name} ${s.h1 ?? ""}`,
    title: `${s.deviceLabel} · ${s.name}`,
    path: `/repairs/${s.slug}/`,
  })),
];

export default function RepairFinder() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const resultsId = useId();
  const words = query.trim().toLowerCase().split(/\s+/);
  const results = destinations
    .filter((item) =>
      words.every((word) =>
        (item.title + " " + item.terms).toLowerCase().includes(word),
      ),
    )
    .slice(0, 6);

  return (
    <div
      className="repair-finder"
      role="search"
      aria-label="Find your repair"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          inputRef.current?.focus();
          setOpen(false);
        }
      }}
    >
      <label>
        <Search size={21} />
        <input
          type="search"
          placeholder="Search your device or repair"
          value={query}
          ref={inputRef}
          aria-controls={open ? resultsId : undefined}
          onClick={() => setOpen(true)}
          onFocus={() => setOpen(true)}
          aria-label="Search your device or repair"
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && open) {
              e.preventDefault();
              resultsRef.current?.querySelector("a")?.focus();
            }
            if (e.key === "Enter" && open && query.trim() && results.length) {
              e.preventDefault();
              resultsRef.current?.querySelector("a")?.click();
            }
          }}
        />
      </label>
      {open && (
        <div className="repair-results" id={resultsId} ref={resultsRef}>
          <span className="sr-only" role="status">
            {results.length} suggestions
          </span>
          {results.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.title}
              <ArrowRight size={15} />
            </Link>
          ))}
          {!results.length && (
            <p>
              No matching repair.{" "}
              <Link to="/book/">
                Ask about your device <ArrowRight size={15} />
              </Link>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
