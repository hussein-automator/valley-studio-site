# Valley Studio Site

🚀 LOVABLE MASTER BUILD SPECIFICATION: Valley Painting and Collision

🏗️ PROJECT OVERVIEW & ARCHITECTURE

Business Type: High-End Automotive Painting & Collision Repair Studio (Trade Services / Industrial Craftsmanship)

Architecture: 100% Pure Static Frontend App (Vite + React + Tailwind CSS + Lucide Icons).

Database Restriction: STRICTLY DO NOT initialize Supabase, user accounts, admin dashboards, or database schemas. All content (services, gallery items, testimonials, hours) must be hardcoded into structured local React state arrays.

Form Handler: Build a Quote/Estimate Request component that processes inputs via client-side state mock validation (name, phone, vehicle make/model, damage type, photo upload placeholder) and directs submission payloads toward a clean email API template skeleton (e.g., Resend / Formspree) requiring zero database tables.

Deployment: Fully exportable static build, deployable to Vercel, Netlify, or Lovable's native hosting with zero backend dependencies.

🎨 HIGH-END DESIGN SYSTEM & BRANDING

Aesthetic Direction: Industrial luxury meets automotive precision — reference high-end architectural firms (Dwell, ArchDaily) fused with premium automotive brand microsites (Porsche Design, Singer Vehicle Design). The site should feel like a precision workshop, not a generic auto shop.

Color Palette Constraints:

Primary: Deep charcoal / near-black (#0D0D0F)

Secondary: Brushed steel gray (#3A3D42)

Accent: Molten amber / burnt orange (#D9622B) — evokes sparks, primer, and craftsmanship without looking "cheap auto shop red"

Background: Off-white concrete tone (#F5F4F1) for light sections, deep charcoal for dark sections

Hard bans: No linear/rainbow gradients, no default rounded pill buttons, no soft pastel tones, no stock "mechanic red/yellow" clichés.

Typography & Layout: Bold structural sans-serif (Neue Grotesk / Inter Tight style), strict geometric grid, high-contrast black/white type blocks, asymmetric section spacing, thin 0.5px structural border dividers between sections instead of drop shadows.

🧩 ATOMIC CORE PAGES & COMPONENTS

Header/Navigation: Sticky blurred header (backdrop-blur-md bg-black/70), minimal wordmark logo ("VALLEY // PAINTING & COLLISION"), thin uppercase tracked-out text links (Services, Gallery, Estimate, Contact), amber underline hover state, phone number (661) 834-7900 pinned top-right as a tap-to-call CTA badge.

Home:

Full-bleed hero with split-screen layout: left = bold structural headline ("Precision Bodywork. Flawless Finish."), right = large automotive detail imagery panel.

Single primary CTA button ("Get a Free Estimate") — square corners, no pill shape, amber fill with black text, subtle scale-up (hover:scale-[1.03]) and border-glow on hover.

3-card trust grid below the fold: "Insurance-Approved Repairs", "Factory-Match Paint Blending", "Lifetime Workmanship Guarantee" — each card with a thin border-[0.5px] border-white/10, Lucide icon, and subtle lift on hover.

Horizontal marquee strip of trusted insurance/brand badges (mock, static logos as placeholders).

Services:

Structural bento-grid layout breaking down: Collision Repair, Full & Partial Auto Painting, Dent & Scratch Removal, Frame Straightening, Insurance Claims Assistance, Custom Color Matching.

Each service card expands on click (accordion-style, not page reload) to reveal a deeply structural scope breakdown (process steps, turnaround time estimate, "what's included").

Dynamic local filtering (All / Collision / Paint / Detailing) using local React state — no page reload, instant filter transition.

Before/After Gallery:

High-resolution "Before/After" split slider component (drag-to-reveal interaction) showcasing repaired vehicles — this is the signature interactive element of the site.

Masonry-style grid fallback for mobile, with tap-to-toggle before/after instead of drag.

About/Story:

Clean contextual two-column block: left = brand story/craftsmanship copy, right = stat blocks (Years in Business, Vehicles Restored, 5-Star Reviews) with count-up number animation on scroll into view.

Contact/Quote:

Interactive multi-step form: Step 1 (Vehicle Info) → Step 2 (Damage Description + mock photo upload) → Step 3 (Contact Details) → Confirmation state.

Conditional inline validation alerts (amber outline + icon, no harsh red error boxes).

Embedded static map/location block (visual placeholder, no live API key required) showing shop location.

Footer:

Structured three-column footer: Business Info, Hours, Quick Links.

Address: 8534 Golden State Hwy, Bakersfield, CA 93308, United States

Phone: (661) 834-7900 — tap-to-call on mobile

Hours:

Monday – Friday: 8:00 AM – 4:00 PM

Saturday: Closed

Sunday: Closed

Live "Open Now / Closed" status badge component calculated client-side from current day/time against the hardcoded hours array (green dot = open, gray dot = closed).

🎬 ANIMATION & MICRO-INTERACTION DIRECTION (Industry-Matched)

Animations must reinforce precision, weight, and craftsmanship — nothing bouncy, playful, or "SaaS-startup" in feel. Use:

Scroll-reveal: Sections fade/slide up 20px on scroll into view (ease-out, 400–600ms), staggered by 80ms per grid item — mimics panels aligning into place.

Before/After Slider: Smooth drag-controlled reveal with a thin amber divider line and subtle grab-cursor affordance.

Buttons/CTAs: Micro-scale (1.0 → 1.03) plus a thin amber border-glow expansion on hover — no color-fade gradients.

Cards: Subtle translateY(-4px) lift with sharpened shadow on hover, instant (150ms) response to feel mechanically precise.

Number counters: Stat blocks count up once when scrolled into view (industrial odometer feel).

Navigation: Smooth blur-intensify on scroll (header background sharpens from blur-sm to blur-md as user scrolls past hero).

Form steps: Horizontal slide-transition between multi-step form panels (300ms ease-in-out), no fade-only transitions.

✨ PREMIUM QUALITY ADDITIONS

Use real, contextual, premium copy tailored to collision repair and automotive painting — strictly NO lorem ipsum. Example hero subtext: "Bakersfield's trusted collision and paint specialists — factory-precision finishes, insurance-approved repairs, guaranteed."

Full responsive breakpoints with mobile-first layout constraints; before/after slider degrades gracefully to tap-toggle on small screens.

All service, gallery, and testimonial data structured as local React state arrays (easy to edit/expand later without touching layout code).

🛑 EVALUATION STRATEGY (CRITICAL CHECK)

"Before you write any code or layout architectures, evaluate this specification structure. Output a bulleted list analyzing layout hierarchy, interactive elements clarity, and contrast harmony. Wait for my confirmation before building."

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5e6e1aa1-c16d-47a4-bb0d-54c53407c27a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
