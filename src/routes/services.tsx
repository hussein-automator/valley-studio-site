import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { SERVICES, type ServiceCategory } from "@/data/site";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Collision, Paint & Frame | Valley Painting & Collision" },
      {
        name: "description",
        content:
          "Collision repair, full and partial auto painting, dent removal, frame straightening, insurance claims help, and custom color matching in Bakersfield, CA.",
      },
      { property: "og:title", content: "Services — Valley Painting & Collision" },
      {
        property: "og:description",
        content:
          "Six core capabilities, one shop: collision repair, refinishing, frame straightening, and factory color matching.",
      },
    ],
  }),
  component: ServicesPage,
});

const FILTERS: ("All" | ServiceCategory)[] = ["All", "Collision", "Paint", "Detailing"];

function ServicesPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = SERVICES.filter((s) => filter === "All" || s.category === filter);

  return (
    <>
      <section className="panel-dark hairline-b">
        <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-16 lg:px-10 lg:pt-44 lg:pb-24">
          <Reveal>
            <p className="eyebrow text-primary">Capabilities</p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] font-extrabold sm:text-6xl">
              Everything from a door ding to a straightened frame rail.
            </h1>
            <p className="mt-6 max-w-xl text-muted-foreground">
              Six core services, all performed in-house on Golden State Highway. Select a card to
              see the process, the turnaround, and exactly what is included.
            </p>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-10 lg:py-20">
          <div className="flex flex-wrap gap-px">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFilter(f);
                  setOpenId(null);
                }}
                className={cn(
                  "eyebrow hairline px-5 py-3 transition-colors duration-150",
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-px md:grid-cols-2 xl:grid-cols-3">
            {visible.map((s, i) => {
              const isOpen = openId === s.id;
              return (
                <Reveal
                  key={s.id}
                  delay={i * 80}
                  className={cn(s.wide && "xl:col-span-2", isOpen && "md:col-span-2 xl:col-span-3")}
                >
                  <article className="lift hairline h-full bg-card p-8 lg:p-10">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : s.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 text-left"
                    >
                      <div>
                        <p className="eyebrow text-primary">{s.category}</p>
                        <h2 className="mt-3 font-display text-2xl font-semibold">{s.title}</h2>
                      </div>
                      <span className="hairline mt-1 shrink-0 p-2 text-primary">
                        {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                      </span>
                    </button>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>

                    {isOpen && (
                      <div className="mt-8 grid gap-10 md:grid-cols-2">
                        <div>
                          <h3 className="eyebrow text-muted-foreground">Process</h3>
                          <ol className="mt-4 space-y-3">
                            {s.steps.map((step, n) => (
                              <li key={step} className="flex gap-4 text-sm">
                                <span className="eyebrow shrink-0 text-primary">
                                  {String(n + 1).padStart(2, "0")}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                        <div>
                          <h3 className="eyebrow text-muted-foreground">What's included</h3>
                          <ul className="mt-4 space-y-3">
                            {s.included.map((inc) => (
                              <li key={inc} className="hairline-b pb-3 text-sm">
                                {inc}
                              </li>
                            ))}
                          </ul>
                          <p className="eyebrow mt-6 text-primary">Turnaround</p>
                          <p className="mt-2 text-sm text-muted-foreground">{s.turnaround}</p>
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
