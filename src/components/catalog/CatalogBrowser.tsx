import { useEffect, useMemo, useState } from "react";
import type { Domain, ServiceEntry } from "@/lib/types";
import { DOMAINS } from "@/lib/constants";
import ServiceCard from "./ServiceCard";

// What a search looks at. The purpose is left out because its words match half
// the list; the related terms are in so that "object storage" finds Amazon S3.
function haystack(s: ServiceEntry): string {
  return [s.name, s.shortName, ...(s.aliases ?? []), s.category, ...(s.relatedTerms ?? [])]
    .join(" ")
    .toLowerCase();
}

export default function CatalogBrowser({ services }: { services: ServiceEntry[] }) {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<Domain | null>(null);

  // The search box in the header links here as /catalog?q=name. Read after
  // mounting, so the first render matches the server's.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("q")?.trim();
    if (!asked) return;
    setQuery(asked);
    document.getElementById("service-search")?.scrollIntoView();
  }, []);

  const indexed = useMemo(() => services.map((service) => ({ service, text: haystack(service) })), [services]);
  const needle = query.trim().toLowerCase();
  const found = indexed.filter(
    ({ service, text }) => (domain === null || service.domain === domain) && text.includes(needle),
  );

  const chip = (on: boolean) =>
    `t-label rounded-control border-2 px-3.5 py-2 text-base ${on ? "border-ink-1" : "border-transparent hover:border-line-3"}`;

  return (
    <div>
      <label htmlFor="service-search" className="t-label">
        Find a service
      </label>
      <input
        id="service-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Glue, encryption keys, data warehouse"
        className="mt-2 block h-12 w-full max-w-md rounded-control border-2 border-ink-1 bg-ground-0 px-3.5 placeholder:text-ink-3"
      />
      <div role="group" aria-label="Part of the exam" className="mt-4 flex flex-wrap gap-2">
        <button type="button" aria-pressed={domain === null} onClick={() => setDomain(null)} className={`${chip(domain === null)} bg-ground-3`}>
          All
        </button>
        {DOMAINS.map((d) => (
          <button
            key={d.id}
            type="button"
            data-domain={d.id}
            aria-pressed={domain === d.id}
            onClick={() => setDomain(d.id)}
            className={`${chip(domain === d.id)} bg-domain-card`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <p role="status" className="mt-5 border-b-2 border-margin pb-2 text-ink-2">
        {found.length === services.length
          ? `All ${services.length} services`
          : found.length === 0
            ? "Nothing by that name. Try a shorter word."
            : `${found.length} of ${services.length} services`}
      </p>
      <ul>
        {found.map(({ service }) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </ul>
    </div>
  );
}
