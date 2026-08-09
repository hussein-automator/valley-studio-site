import { useEffect, useState } from "react";
import { HOURS } from "@/data/site";
import { cn } from "@/lib/utils";

function computeOpen(now: Date) {
  const today = HOURS[now.getDay()];
  if (!today || today.open === null || today.close === null) return false;
  const mins = now.getHours() * 60 + now.getMinutes();
  return mins >= today.open * 60 && mins < today.close * 60;
}

export function StatusBadge({ className }: { className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(computeOpen(new Date()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (open === null) return null;

  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2 hairline px-2.5 py-1",
        open ? "text-foreground" : "text-muted-foreground",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          open ? "bg-success" : "bg-muted-foreground",
        )}
        aria-hidden
      />
      {open ? "Open now" : "Closed"}
    </span>
  );
}
