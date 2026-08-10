import Link from "next/link";
import { Download, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { PriceLookup } from "@/components/PriceLookup";
import { getCatalog, getCategories } from "@/lib/data";
import { inr } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Price List — BharatLaundry",
  description:
    "Full laundry and dry cleaning price list: wash & fold, wash & iron, dry cleaning, steam iron, saree polish and more.",
};

export default async function PriceListPage() {
  const [categories, catalog] = await Promise.all([getCategories(), getCatalog()]);
  const items = catalog.filter((i) => i.active);

  const groups = categories
    .map((c) => ({
      category: c,
      items: items
        .filter((i) => i.categoryId === c.id)
        .sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-soft)" }} />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" /> {items.length} items across{" "}
              {groups.length} services
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl">
              Price <span className="text-primary">list</span>
            </h1>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Transparent rates for every garment — the same prices our store bills
              with. No hidden charges, weighed and counted in front of you.
            </p>
            <a
              href="/api/brochure"
              target="_blank"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-primary/90"
            >
              <Download className="h-4 w-4" /> Download brochure (PDF)
            </a>
          </div>

          <PriceLookup
            items={items.map((i) => ({
              id: i.id,
              name: i.name,
              unit: i.unit,
              price: i.price,
              category: {
                code: i.category.code,
                name: i.category.name,
                tat: i.category.tat,
              },
            }))}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        {/* Masonry columns: each card hugs its content instead of stretching to the row height */}
        <div className="columns-1 gap-6 md:columns-2">
          {groups.map(({ category, items }) => (
            <article
              key={category.id}
              className="mb-6 break-inside-avoid rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-primary px-2.5 py-1.5 font-mono text-sm font-bold text-primary-foreground">
                    {category.code}
                  </span>
                  <div>
                    <h2 className="text-xl">{category.name}</h2>
                    <p className="text-xs text-muted-foreground">{category.description}</p>
                  </div>
                </div>
                <span className="whitespace-nowrap rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {category.tat}
                </span>
              </div>

              <table className="mt-4 w-full text-sm">
                <tbody>
                  {items.map((i) => (
                    <tr key={i.id} className="border-b border-border/60 last:border-0">
                      <td className="py-2 pr-2 font-medium">{i.name}</td>
                      <td className="py-2 text-right text-xs text-muted-foreground">
                        {i.unit}
                      </td>
                      <td className="w-20 py-2 text-right font-semibold text-primary">
                        {i.price > 0 ? inr(i.price) : "Ask"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
          ))}
        </div>

        <div
          className="mt-12 rounded-3xl px-8 py-12 text-center"
          style={{ background: "var(--gradient-primary)" }}
        >
          <h2 className="text-2xl text-primary-foreground sm:text-3xl">
            Ready to skip laundry day?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-primary-foreground/85">
            Free pickup and delivery on every order — book a slot in 30 seconds.
          </p>
          <Link
            href="/#book"
            className="mt-6 inline-block rounded-full bg-card px-8 py-3 font-semibold text-foreground transition-colors hover:bg-card/90"
          >
            Schedule free pickup
          </Link>
        </div>
      </section>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-base font-semibold text-foreground">
            Bharat<span className="text-primary">Laundry</span>
          </p>
          <p>Prices include standard turnaround • Express slots available</p>
          <p>bharatlaundary.com</p>
        </div>
      </footer>
    </div>
  );
}
