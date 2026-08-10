import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  ChevronDown,
  Clock,
  Footprints,
  IndianRupee,
  Leaf,
  Package,
  PackageCheck,
  ShieldCheck,
  Shirt,
  Sparkles,
  Star,
  Truck,
  WashingMachine,
  Wind,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { BookingForm } from "@/components/BookingForm";

const services = [
  {
    icon: Shirt,
    title: "Wash & Fold",
    price: "₹59 / kg",
    desc: "Everyday clothes washed in segregated loads, dried and neatly folded.",
  },
  {
    icon: Wind,
    title: "Wash & Iron",
    price: "₹89 / kg",
    desc: "Machine wash plus crisp steam pressing, ready to wear straight from the bag.",
  },
  {
    icon: Sparkles,
    title: "Dry Cleaning",
    price: "from ₹80",
    desc: "Sarees, suits, silks and woollens handled with solvent-safe premium care.",
  },
  {
    icon: Wind,
    title: "Steam Ironing",
    price: "₹10 / piece",
    desc: "Just need a press? Wrinkle-free garments back at your door same day.",
  },
  {
    icon: Footprints,
    title: "Saree Polish",
    price: "from ₹100",
    desc: "Polishing and finishing that brings heavy sarees back to life.",
  },
  {
    icon: PackageCheck,
    title: "Home & Linen",
    price: "from ₹70",
    desc: "Curtains, bedsheets, blankets and carpets cleaned in industrial machines.",
  },
];

const steps = [
  {
    icon: CalendarCheck,
    title: "Schedule in 30 seconds",
    desc: "Pick a slot from 8 AM to 9 PM, any day of the week. No minimum order.",
  },
  {
    icon: Truck,
    title: "We pick up free",
    desc: "A trained partner arrives, weighs your load in front of you and seals the bag.",
  },
  {
    icon: WashingMachine,
    title: "Cleaned by experts",
    desc: "Segregated by fabric and colour, cleaned with skin-safe imported detergents.",
  },
  {
    icon: Package,
    title: "Delivered in 48 hours",
    desc: "Folded, packed and tracked. Pay online or on delivery — your choice.",
  },
];

const plans = [
  {
    name: "Pay per kg",
    price: "₹59",
    unit: "/ kg",
    desc: "Best for occasional loads",
    features: [
      "Free pickup & delivery",
      "48-hour turnaround",
      "Fold or iron add-on",
      "No minimum order",
    ],
    featured: false,
  },
  {
    name: "Monthly Saver",
    price: "₹1,299",
    unit: "/ month",
    desc: "20 kg + 20 ironed pieces",
    features: [
      "Priority 24-hour delivery",
      "Free stain treatment",
      "Dedicated pickup partner",
      "Rollover unused kg once",
    ],
    featured: true,
  },
  {
    name: "Premium Care",
    price: "₹2,499",
    unit: "/ month",
    desc: "For families & big wardrobes",
    features: [
      "40 kg + 4 dry-clean items",
      "Same-day express slots",
      "Home linen included",
      "Personal care manager",
    ],
    featured: false,
  },
];

const reviews = [
  {
    name: "Abhijit Kabi",
    city: "Bhubaneswar",
    text: "The pickup partner weighed everything in front of me and the clothes came back smelling incredible. My silk kurtas survived perfectly.",
  },
  {
    name: "Anjali Garg",
    city: "Bhubaneswar",
    text: "I run a startup and have zero time. BharatLaundry has been on time 14 weeks in a row. The monthly plan pays for itself.",
  },
  {
    name: "Amruta Abhisek",
    city: "Puri",
    text: "Cheaper than my local dhobi and far more careful. Live tracking means I always know when the bag is coming back.",
  },
];

const faqs = [
  {
    q: "Which cities do you serve?",
    a: "We currently operate across NCR Region, with new pin codes added every month.",
  },
  {
    q: "Is there a minimum order value?",
    a: "No. You can send a single shirt or 20 kg of laundry — pickup and delivery are always free.",
  },
  {
    q: "What if a garment is damaged or lost?",
    a: "Every piece is tagged and insured. In the rare case of damage or loss, we reimburse up to 10x the cleaning cost of that item.",
  },
  {
    q: "How do I pay?",
    a: "UPI, cards, netbanking or cash on delivery. You only pay once your clothes are back in your hands.",
  },
  {
    q: "Do you use harsh chemicals?",
    a: "No. We use pH-balanced, skin-safe detergents and biodegradable solvents, with hypoallergenic options for babies on request.",
  },
];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ booked?: string }>;
}) {
  const { booked } = await searchParams;

  return (
    <div id="top" className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-soft)" }}
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Free pickup in 60 minutes
            </span>
            <h1 className="mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Laundry day,
              <br />
              <span className="text-primary">handled for you.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              India&apos;s most loved doorstep laundry and dry cleaning service.
              Free pickup, expert care, delivered back fresh within 48 hours.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#book"
                className="rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Schedule free pickup
              </a>
              <a
                href="#pricing"
                className="rounded-full border border-primary/30 px-7 py-3 font-semibold text-primary transition-colors hover:bg-primary/5"
              >
                See pricing
              </a>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
              {[
                ["700+", "Orders delivered"],
                ["4.8 / 5", "Customer rating"],
                ["48 hrs", "Standard delivery"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-2xl font-semibold text-foreground">
                    {value}
                  </dt>
                  <dd className="text-xs text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <Image
              src="/images/hero-laundry.jpg"
              alt="Freshly folded laundry and pressed shirts at a BharatLaundry studio"
              width={1408}
              height={1104}
              priority
              className="w-full rounded-3xl object-cover shadow-[var(--shadow-lift)]"
            />
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-[var(--shadow-soft)]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/25 text-accent-foreground">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Garment safety promise</p>
                <p className="text-xs text-muted-foreground">
                  Insured, tagged, tracked
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              [Truck, "Free pickup & drop", "Every order, every time"],
              [Clock, "48-hour delivery", "Express slots available"],
              [
                IndianRupee,
                "Transparent per-kg rates",
                "Weighed in front of you",
              ],
              [Leaf, "Skin-safe & eco detergents", "Hypoallergenic on request"],
            ] as const
          ).map(([Icon, title, sub]) => (
            <div key={title} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Services
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl">
            Everything your wardrobe needs
          </h2>
          <p className="mt-3 text-muted-foreground">
            One app, one partner, every fabric. Mix and match services in a
            single order.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <p className="mt-4 text-sm font-semibold text-primary">
                {s.price}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/price-list"
            className="rounded-full border border-primary/30 px-7 py-3 font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            View full price list
          </Link>
          <a
            href="/api/brochure"
            className="rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Download brochure (PDF)
          </a>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-secondary/50 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <Image
                src="/images/delivery.jpg"
                alt="BharatLaundry partner delivering a sealed laundry bag to a customer"
                width={1200}
                height={900}
                loading="lazy"
                className="w-full rounded-3xl object-cover shadow-[var(--shadow-lift)]"
              />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                How it works
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl">
                Four steps. Zero effort.
              </h2>
              <ol className="mt-8 space-y-6">
                {steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-[var(--shadow-soft)]">
                      <step.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold">
                        <span className="mr-2 text-primary">0{i + 1}</span>
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {step.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl">
            Honest rates, no surprises
          </h2>
          <p className="mt-3 text-muted-foreground">
            Pay as you go, or save up to 35% with a monthly plan. Cancel
            anytime.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.featured
                  ? "relative rounded-3xl border-2 border-primary bg-card p-7 shadow-[var(--shadow-lift)]"
                  : "rounded-3xl border border-border bg-card p-7"
              }
            >
              {plan.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most popular
                </span>
              )}
              <h3 className="text-lg">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.desc}</p>
              <p className="mt-5 font-display text-4xl font-semibold">
                {plan.price}
                <span className="text-base font-normal text-muted-foreground">
                  {plan.unit}
                </span>
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className={
                  plan.featured
                    ? "mt-7 block w-full rounded-full bg-primary py-2.5 text-center font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    : "mt-7 block w-full rounded-full border border-border py-2.5 text-center font-semibold transition-colors hover:bg-secondary/60"
                }
              >
                Get started
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="bg-secondary/50 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Book now
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              Your next laundry day is already done
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Tell us where and when. A verified BharatLaundry partner will be
              at your door with a sealed, tagged bag — and you&apos;ll get live
              updates all the way back.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Free pickup and delivery, no minimum order",
                "Weighed in front of you, billed to the gram",
                "Live tracking from pickup to doorstep",
                "Pay after delivery via UPI, card or cash",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <BookingForm booked={booked === "1"} />
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Reviews
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Loved across the city</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{r.text}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold">
                {r.name}
                <span className="ml-2 font-normal text-muted-foreground">
                  {r.city}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-5 pb-20">
        <h2 className="text-3xl sm:text-4xl">Frequently asked questions</h2>
        <div className="mt-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-border py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium hover:underline">
                {f.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="pt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="px-5 pb-16">
        <div
          className="mx-auto max-w-6xl rounded-3xl px-8 py-14 text-center"
          style={{ background: "var(--gradient-primary)" }}
        >
          <h2 className="text-3xl text-primary-foreground sm:text-4xl">
            Give your weekend back
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-primary-foreground/85">
            Book a free pickup today and see why hundreds of families never do
            laundry themselves anymore.
          </p>
          <a
            href="#book"
            className="mt-7 inline-block rounded-full bg-card px-8 py-3 font-semibold text-foreground transition-colors hover:bg-card/90"
          >
            Schedule free pickup
          </a>
        </div>
      </section>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-base font-semibold text-foreground">
            Bharat<span className="text-primary">Laundry</span>
          </p>
          <p>
            Bengaluru • Gurugram • Delhi • Noida • Mumbai • Pune • Hyderabad
          </p>
          <p>© {new Date().getFullYear()} bharatlaundary.com</p>
        </div>
      </footer>
    </div>
  );
}
