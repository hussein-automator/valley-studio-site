import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone, ArrowRight } from "lucide-react";
import { BUSINESS, HOURS } from "@/data/site";
import { Reveal } from "@/components/site/Reveal";
import { StatusBadge } from "@/components/site/StatusBadge";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Directions | Valley Painting & Collision, Bakersfield" },
      {
        name: "description",
        content:
          "Visit Valley Painting & Collision at 8534 Golden State Hwy, Bakersfield, CA 93308. Open Monday through Friday, 8:00 AM to 4:00 PM. Call (661) 834-7900.",
      },
      { property: "og:title", content: "Contact & Directions | Valley Painting & Collision" },
      {
        property: "og:description",
        content: "8534 Golden State Hwy, Bakersfield, CA 93308 · (661) 834-7900",
      },
    ],
  }),
  component: ContactPage,
});

const ORDER = [1, 2, 3, 4, 5, 6, 0];

function ContactPage() {
  return (
    <>
      <section className="panel-dark hairline-b">
        <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-16 lg:px-10 lg:pt-44 lg:pb-24">
          <Reveal>
            <p className="eyebrow text-primary">Contact</p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] font-extrabold sm:text-6xl">
              Come by the shop on Golden State Highway.
            </h1>
            <p className="mt-6 max-w-xl text-muted-foreground">
              Walk-in estimates are welcome during business hours. No appointment required for a
              damage assessment.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="hairline-b">
        <div className="mx-auto grid max-w-[1400px] gap-px px-5 py-16 lg:grid-cols-3 lg:px-10 lg:py-24">
          <Reveal>
            <div className="hairline h-full p-8">
              <MapPin className="size-5 text-primary" />
              <h2 className="mt-6 font-display text-xl font-semibold">Address</h2>
              <p className="mt-3 text-sm text-muted-foreground">{BUSINESS.address}</p>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="eyebrow nav-link mt-5 inline-flex items-center gap-2"
              >
                Get directions <ArrowRight className="size-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="hairline h-full p-8">
              <Phone className="size-5 text-primary" />
              <h2 className="mt-6 font-display text-xl font-semibold">Phone</h2>
              <a href={BUSINESS.phoneHref} className="mt-3 block text-sm hover:text-primary">
                {BUSINESS.phone}
              </a>
              <a href={BUSINESS.altPhoneHref} className="mt-1 block text-sm hover:text-primary">
                {BUSINESS.altPhone}
              </a>
              <p className="mt-4 text-sm text-muted-foreground">
                Tap to call from your phone. Leave a message after hours and we return calls the
                next business morning.
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="hairline h-full p-8">
              <div className="flex items-center justify-between gap-4">
                <Clock className="size-5 text-primary" />
                <StatusBadge />
              </div>
              <h2 className="mt-6 font-display text-xl font-semibold">Hours</h2>
              <dl className="mt-4 space-y-2 text-sm">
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
          </Reveal>
        </div>
      </section>

      {/* Static location block */}
      <section className="hairline-b">
        <div className="mx-auto max-w-[1400px] px-5 pb-24 lg:px-10">
          <Reveal>
            <div className="hairline relative overflow-hidden bg-secondary">
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, color-mix(in oklab, var(--steel) 22%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--steel) 22%, transparent) 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                }}
                aria-hidden
              />
              <div className="relative flex min-h-[320px] flex-col items-start justify-end gap-4 p-8 lg:p-12">
                <span className="flex size-10 items-center justify-center bg-primary text-primary-foreground">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="eyebrow text-primary">Valley Painting & Collision LLC</p>
                  <p className="mt-2 font-display text-2xl font-semibold">{BUSINESS.address}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    On Golden State Highway just north of Airport Drive, across from the truck
                    yards.
                  </p>
                </div>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cta-glow eyebrow inline-flex items-center gap-2 bg-primary px-5 py-3 text-primary-foreground"
                >
                  Open in Maps <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="panel-dark">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-5 py-20 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <h2 className="max-w-xl font-display text-3xl leading-tight font-extrabold sm:text-4xl">
            Rather send photos than drive over?
          </h2>
          <Link
            to="/estimate"
            className="cta-glow eyebrow inline-flex shrink-0 items-center gap-3 bg-primary px-7 py-4 text-primary-foreground"
          >
            Request an estimate online <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
