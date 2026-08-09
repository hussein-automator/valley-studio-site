import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import logo from "@/assets/valley-logo.png";
import { BUSINESS } from "@/data/site";
import { StatusBadge } from "./StatusBadge";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/estimate", label: "Estimate" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "panel-dark fixed inset-x-0 top-0 z-50 hairline-b transition-all duration-300",
        scrolled ? "bg-ink/85 backdrop-blur-md" : "bg-ink/55 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:px-10">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={logo}
            alt="Valley Painting & Collision LLC"
            width={160}
            height={55}
            className="h-9 w-auto shrink-0 sm:h-11"
          />
          <span className="eyebrow hidden truncate text-ink-foreground/80 xl:block">
            {BUSINESS.wordmark}
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="eyebrow nav-link text-ink-foreground/75 transition-colors hover:text-ink-foreground"
                activeProps={{ className: "text-ink-foreground" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <StatusBadge className="hidden text-ink-foreground/80 md:inline-flex" />

          <a
            href={BUSINESS.phoneHref}
            className="cta-glow eyebrow inline-flex items-center gap-2 bg-primary px-3 py-2 text-primary-foreground"
          >
            <Phone className="size-3.5" />
            <span className="hidden sm:inline">{BUSINESS.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="hairline p-2 text-ink-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="hairline-t flex flex-col lg:hidden">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="eyebrow hairline-b px-5 py-4 text-ink-foreground/80"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
