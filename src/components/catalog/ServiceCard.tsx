import { domainName } from "@/lib/constants";
import type { ServiceEntry } from "@/lib/types";

// One service in the list: what it is, then when you would pick it.
export default function ServiceCard({ service }: { service: ServiceEntry }) {
  const { domain, category, name, shortName, purpose, whenToUse, reference } = service;
  return (
    <li data-domain={domain} className="grid gap-x-8 gap-y-1.5 border-b border-line-1 py-5 last:border-0 md:grid-cols-[16rem_1fr]">
      <div>
        <h3 className="t-label flex gap-2.5">
          <span className="mt-[0.3em] h-3 w-4 shrink-0 rounded-[2px] bg-domain-card ring-1 ring-ink-1" title={domainName(domain)} />
          <span>
            {name}
            {shortName && !name.includes(shortName) && `, ${shortName}`}
          </span>
        </h3>
        <p className="t-small mt-1 pl-6.5 text-ink-2">{category}</p>
      </div>
      <div className="max-w-[44rem] max-md:pl-6.5">
        <p>{purpose}</p>
        <p className="mt-1.5 text-ink-2">
          {whenToUse}{" "}
          <a className="link whitespace-nowrap" href={reference.url} rel="noopener" target="_blank">
            AWS on this
          </a>
        </p>
      </div>
    </li>
  );
}
