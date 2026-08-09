import { useCallback, useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

interface Props {
  before: string;
  after: string;
  title: string;
  detail: string;
}

export function BeforeAfter({ before, after, title, detail }: Props) {
  const isMobile = useIsMobile();
  const [pos, setPos] = useState(50);
  const [showAfter, setShowAfter] = useState(false);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const move = (e: PointerEvent) => setFromClientX(e.clientX);
    const up = () => setDragging(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dragging, setFromClientX]);

  const reveal = isMobile ? (showAfter ? 100 : 0) : pos;

  return (
    <figure className="group hairline bg-card">
      <div
        ref={frameRef}
        className="relative aspect-[3/2] w-full select-none overflow-hidden"
        onPointerDown={
          isMobile
            ? undefined
            : (e) => {
                setDragging(true);
                setFromClientX(e.clientX);
              }
        }
        style={{ cursor: isMobile ? "pointer" : dragging ? "grabbing" : "grab" }}
        onClick={isMobile ? () => setShowAfter((v) => !v) : undefined}
      >
        <img
          src={after}
          alt={`${title} after repair`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${reveal}%`, transition: dragging ? "none" : "width 260ms ease-out" }}
        >
          <img
            src={before}
            alt={`${title} before repair`}
            loading="lazy"
            className="absolute inset-0 h-full object-cover"
            style={{ width: frameRef.current?.offsetWidth ?? "100%", maxWidth: "none" }}
          />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-primary"
          style={{ left: `${reveal}%`, transition: dragging ? "none" : "left 260ms ease-out" }}
        >
          {!isMobile && (
            <span className="absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-primary text-primary-foreground">
              <MoveHorizontal className="size-4" />
            </span>
          )}
        </div>

        <span className="eyebrow absolute top-3 left-3 bg-ink/80 px-2 py-1 text-ink-foreground">
          Before
        </span>
        <span className="eyebrow absolute top-3 right-3 bg-primary px-2 py-1 text-primary-foreground">
          After
        </span>

        {isMobile && (
          <span className="eyebrow absolute bottom-3 left-1/2 -translate-x-1/2 bg-ink/80 px-3 py-1.5 text-ink-foreground">
            Tap to {showAfter ? "see before" : "see after"}
          </span>
        )}
      </div>

      {!isMobile && (
        <label className="sr-only" htmlFor={`slider-${title}`}>
          Reveal amount for {title}
        </label>
      )}
      {!isMobile && (
        <input
          id={`slider-${title}`}
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          className="sr-only"
        />
      )}

      <figcaption className="hairline-t px-5 py-4">
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
      </figcaption>
    </figure>
  );
}
