import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Droplets, BadgeCheck, ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import booth from "@/assets/booth.jpg";
import ba1before from "@/assets/ba1-before.jpg";
import ba1after from "@/assets/ba1-after.jpg";
import { BUSINESS, STATS, TESTIMONIALS } from "@/data/site";
import { Reveal } from "@/components/site/Reveal";
import { CountUp } from "@/components/site/CountUp";
import { CarrierMarquee } from "@/components/site/CarrierMarquee";
import { BeforeAfter } from "@/components/site/BeforeAfter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Valley Painting & Collision — Bakersfield Auto Body & Paint" },
      {
        name: "description",
        content:
          "Bakersfield's trusted collision and paint specialists. Factory-precision finishes, insurance-approved repairs, and a lifetime workmanship guarantee.",
      },
      { property: "og:title", content: "Valley Painting & Collision — Bakersfield Auto Body & Paint" },
      {
        property: "og:description",
        content:
          "Collision repair, full repaints, frame straightening, and custom color matching for cars, trucks, and semi cabs.",
      },
    ],
  }),
  component: Home,
});

const TRUST = [
  {
    icon: ShieldCheck,
    title: "Insurance-Approved Repairs",
    body: "We write the estimate, handle supplements, and negotiate with your adjuster directly. Every major carrier, no runaround.",
  },
  {
    icon: Droplets,
    title: "Factory-Match Paint Blending",
    body: "Spectrophotometer color reads and sprayed let-down cards mean the repaired panel disappears into the rest of the vehicle.",
  },
  {
    icon: BadgeCheck,
    title: "Lifetime Workmanship Guarantee",
    body: "Our labor and refinish work is warrantied for as long as you own the vehicle. If it peels or lifts, it comes back to us.",
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="panel-dark hairline-b">
        <div className="mx-auto grid max-w-[1400px] items-stretch lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col justify-center px-5 pt-32 pb-16 lg:px-10 lg:py-40">
            <Reveal>
              <p className="eyebrow text-primary">Bakersfield, California · Est. 2007</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-5xl leading-[0.95] font-extrabold sm:text-6xl xl:text-7xl">
                Precision Bodywork.
                <br />
                <span className="text-primary">Flawless Finish.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-lg text-base text-muted-foreground sm:text-lg">
                Bakersfield's trusted collision and paint specialists — factory-precision finishes,
                insurance-approved repairs, guaranteed. Passenger cars to full semi cabs, all under
                one roof on Golden State Highway.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  to="/estimate"
                  className="cta-glow eyebrow inline-flex items-center gap-3 bg-primary px-7 py-4 text-primary-foreground"
                >
                  Get a Free Estimate
                  <ArrowRight className="size-4" />
                </Link>
                <a href={BUSINESS.phoneHref} className="eyebrow nav-link text-foreground">
                  or call {BUSINESS.phone}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="relative min-h-[380px] lg:min-h-full">
            <img
              src={hero}
              alt="Freshly painted semi truck cab and sedan under workshop lighting"
              width={1408}
              height={1600}
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-transparent opacity-70" />
          </div>
        </div>
      </section>

      {/* Trust grid */}
      <section className="panel-dark hairline-b">
        <div className="mx-auto grid max-w-[1400px] md:grid-cols-3">
          {TRUST.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <article className="lift hairline h-full bg-card/40 p-8 lg:p-10">
                <item.icon className="size-6 text-primary" />
                <h2 className="mt-6 font-display text-xl font-semibold">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <CarrierMarquee />
      </section>

      {/* Capability split */}
      <section className="hairline-b">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-32">
          <Reveal>
            <img
              src={booth}
              alt="Technician spraying clear coat in a downdraft paint booth"
              width={1200}
              height={912}
              loading="lazy"
              className="hairline w-full object-cover"
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow text-primary">The workshop</p>
            <h2 className="mt-5 font-display text-4xl leading-tight font-extrabold sm:text-5xl">
              A sealed booth, a measuring rack, and people who care about panel gaps.
            </h2>
            <p className="mt-6 text-muted-foreground">
              Most shops chase volume. We chase tolerance. Every repair is measured against factory
              specification before refinish, and every panel is block-sanded flat before a drop of
              base coat leaves the gun. That is why our work still looks straight under a shop light
              five years later.
            </p>
            <Link
              to="/services"
              className="eyebrow nav-link mt-8 inline-flex items-center gap-2 text-foreground"
            >
              See what we do <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="panel-dark hairline-b">
        <div className="mx-auto max-w-[1400px] px-5 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <Reveal>
              <p className="eyebrow text-primary">Proof, not promises</p>
              <h2 className="mt-5 font-display text-4xl leading-tight font-extrabold sm:text-5xl">
                Drag the line. That is the same car.
              </h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                Crushed fenders, oxidized fleet paint, and gouged bed sides — brought back to a
                finish that reads factory in daylight.
              </p>
              <Link
                to="/gallery"
                className="eyebrow nav-link mt-8 inline-flex items-center gap-2 text-foreground"
              >
                View the full gallery <ArrowRight className="size-4" />
              </Link>
            </Reveal>
            <Reveal delay={120}>
              <BeforeAfter
                before={ba1before}
                after={ba1after}
                title="Front-end collision"
                detail="Fender, bumper cover, and headlight replaced, then blended into the hood and door."
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="hairline-b">
        <div className="mx-auto grid max-w-[1400px] gap-px px-5 py-20 sm:grid-cols-3 lg:px-10">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="hairline p-8 text-center">
                <p className="font-display text-5xl font-extrabold text-primary sm:text-6xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </p>
                <p className="eyebrow mt-3 text-muted-foreground">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="hairline-b">
        <div className="mx-auto max-w-[1400px] px-5 py-24 lg:px-10">
          <Reveal>
            <p className="eyebrow text-primary">From the drivers</p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <blockquote className="lift hairline h-full bg-card p-8">
                  <p className="text-sm leading-relaxed">“{t.quote}”</p>
                  <footer className="mt-6">
                    <p className="font-display font-semibold">{t.name}</p>
                    <p className="eyebrow mt-1 text-muted-foreground">{t.context}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="panel-dark">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-5 py-24 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <h2 className="max-w-2xl font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Bring us the damage. We will bring back the panel.
          </h2>
          <Link
            to="/estimate"
            className="cta-glow eyebrow inline-flex shrink-0 items-center gap-3 bg-primary px-7 py-4 text-primary-foreground"
          >
            Get a Free Estimate <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
