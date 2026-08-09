import { CARRIERS } from "@/data/site";

export function CarrierMarquee() {
  const row = [...CARRIERS, ...CARRIERS];
  return (
    <div className="hairline-y relative overflow-hidden hairline-t hairline-b py-6">
      <div className="marquee-track flex w-max items-center gap-14 whitespace-nowrap">
        {row.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="eyebrow text-muted-foreground/70"
            aria-hidden={i >= CARRIERS.length}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
