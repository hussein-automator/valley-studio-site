import { Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import logo from "@/assets/valley-logo.png";
import { BUSINESS, HOURS } from "@/data/site";
import { StatusBadge } from "./StatusBadge";

const ORDER = [1, 2, 3, 4, 5, 6, 0];

export function Footer() {
  return (
    <footer className="panel-dark hairline-t">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:grid-cols-3 lg:px-10">
        <div>
          <img
            src={logo}
            alt="Valley Painting & Collision LLC"
            width={220}
            height={75}
            loading="lazy"
            className="h-12 w-auto"
          />
          <p className="mt-5 max-w-xs text-sm text-muted-foreground">
            Collision repair and factory-precision refinishing for cars, pickups, and heavy-duty
            semi cabs in Bakersfield since 2007.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 text-foreground hover:text-primary"
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              {BUSINESS.address}
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-3 text-foreground hover:text-primary"
            >
              <Phone className="size-4 shrink-0 text-primary" />
              {BUSINESS.phone}
            </a>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4">
            <h2 className="eyebrow text-muted-foreground">Shop hours</h2>
            <StatusBadge />
          </div>
          <dl className="mt-5 space-y-2 text-sm">
            {ORDER.map((i) => {
              const h = HOURS[i]!;
              return (
                <div key={h.day} className="hairline-b flex justify-between gap-4 pb-2">
                  <dt className="text-muted-foreground">{h.day}</dt>
                  <dd className="tabular-nums">
                    {h.open === null ? "Closed" : "8:00 AM – 4:00 PM"}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div>
          <h2 className="eyebrow text-muted-foreground">Quick links</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { to: "/services", label: "Services" },
              { to: "/gallery", label: "Before & After" },
              { to: "/about", label: "Our story" },
              { to: "/estimate", label: "Free estimate" },
              { to: "/contact", label: "Contact & directions" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hairline-t">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between lg:px-10">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>{BUSINESS.tagline} · Bakersfield, California</p>
        </div>
      </div>
    </footer>
  );
}
