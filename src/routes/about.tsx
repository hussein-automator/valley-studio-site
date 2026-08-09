import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import booth from "@/assets/booth.jpg";
import { STATS, TESTIMONIALS } from "@/data/site";
import { Reveal } from "@/components/site/Reveal";
import { CountUp } from "@/components/site/CountUp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Bakersfield Body Shop | Valley Painting & Collision" },
      {
        name: "description",
        content:
          "Family-run since 2007, Valley Painting & Collision restores cars, pickups, and semi cabs in Bakersfield with measured, warrantied craftsmanship.",
      },
      { property: "og:title", content: "Our Story | Valley Painting & Collision" },
      {
        property: "og:description",
        content:
          "Eighteen years of measured repairs and warrantied refinishing on Golden State Highway.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="panel-dark hairline-b">
        <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-16 lg:px-10 lg:pt-44 lg:pb-24">
          <Reveal>
            <p className="eyebrow text-primary">Our story</p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] font-extrabold sm:text-6xl">
              A semi shop that learned to treat every car like a show truck.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="hairline-b">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-10 lg:py-28">
          <Reveal>
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg text-foreground">
                Valley Painting & Collision started in a two-bay shop off Golden State Highway
                painting work trucks for Kern County fleets. Semi cabs are unforgiving — the panels
                are enormous, the surfaces are flat, and there is nowhere for a wave or a dry edge
                to hide.
              </p>
              <p>
                Learning to lay glass-flat paint at that scale changed how we approach everything
                else. A sedan quarter panel is a small canvas by comparison, and it gets the same
                block sanding, the same sealed-booth discipline, and the same cut-and-buff finish
                that a fleet cab does.
              </p>
              <p>
                We are still family-run. The person who writes your estimate is the person who
                inspects the car before you pick it up. We document damage with photographs, measure
                structural repairs against published factory tolerances, and stand behind our labor
                and refinish work for as long as you own the vehicle.
              </p>
              <p>
                No upsells you did not ask for, no vague timelines, and no handing your claim back
                to you half-finished. Drop it off, and we will call you with progress — not
                excuses.
              </p>
              <Link
                to="/estimate"
                className="eyebrow nav-link inline-flex items-center gap-2 text-foreground"
              >
                Start a free estimate <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-px">
              {STATS.map((s) => (
                <div key={s.label} className="hairline p-8">
                  <p className="font-display text-5xl font-extrabold text-primary">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="eyebrow mt-3 text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="panel-dark hairline-b">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
          <Reveal>
            <img
              src={booth}
              alt="Technician refinishing a panel inside the paint booth"
              width={1200}
              height={912}
              loading="lazy"
              className="hairline w-full object-cover"
            />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-4xl leading-tight font-extrabold sm:text-5xl">
              What our customers actually say.
            </h2>
            <div className="mt-10 space-y-6">
              {TESTIMONIALS.map((t) => (
                <blockquote key={t.name} className="hairline-t pt-6">
                  <p className="text-sm leading-relaxed">“{t.quote}”</p>
                  <footer className="eyebrow mt-4 text-muted-foreground">
                    {t.name} · {t.context}
                  </footer>
                </blockquote>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
