import { createFileRoute } from "@tanstack/react-router";
import ba1before from "@/assets/ba1-before.jpg";
import ba1after from "@/assets/ba1-after.jpg";
import ba2before from "@/assets/ba2-before.jpg";
import ba2after from "@/assets/ba2-after.jpg";
import ba3before from "@/assets/ba3-before.jpg";
import ba3after from "@/assets/ba3-after.jpg";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Before & After Gallery | Valley Painting & Collision" },
      {
        name: "description",
        content:
          "Drag the slider to compare real Bakersfield repairs — collision damage, fleet repaints, and dent and scratch correction by Valley Painting & Collision.",
      },
      { property: "og:title", content: "Before & After Gallery | Valley Painting & Collision" },
      {
        property: "og:description",
        content: "Real repairs, real panels. Compare before and after on every job.",
      },
    ],
  }),
  component: GalleryPage,
});

const ITEMS = [
  {
    id: "sedan",
    title: "Front-end collision · Silver sedan",
    detail:
      "Fender, bumper cover, and headlight assembly replaced, then base and clear blended into the hood and front door.",
    before: ba1before,
    after: ba1after,
  },
  {
    id: "semi",
    title: "Full repaint · Class 8 sleeper cab",
    detail:
      "Failed factory red stripped to metal, epoxy primed, and resprayed in a corrected single-stage red with a cut-and-buff finish.",
    before: ba2before,
    after: ba2after,
  },
  {
    id: "pickup",
    title: "Dent & scratch repair · Work pickup",
    detail:
      "Bed-side crease pulled, filled, and blocked flat, then refinished in factory white and polished into the surrounding panels.",
    before: ba3before,
    after: ba3after,
  },
];

function GalleryPage() {
  return (
    <>
      <section className="panel-dark hairline-b">
        <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-16 lg:px-10 lg:pt-44 lg:pb-24">
          <Reveal>
            <p className="eyebrow text-primary">Before & after</p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] font-extrabold sm:text-6xl">
              The only portfolio that matters is the panel.
            </h1>
            <p className="mt-6 max-w-xl text-muted-foreground">
              Drag the blue line across each image to reveal the repair. On a phone, tap the image
              to toggle between before and after.
            </p>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
          {ITEMS.map((item, i) => (
            <Reveal
              key={item.id}
              delay={i * 80}
              className={i === 0 ? "lg:col-span-2" : undefined}
            >
              <BeforeAfter
                before={item.before}
                after={item.after}
                title={item.title}
                detail={item.detail}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
