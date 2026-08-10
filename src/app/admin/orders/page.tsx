import Link from "next/link";
import { ORDER_STATUSES } from "@/db/schema";
import { getOrders, getRiders } from "@/lib/data";
import { inr, orderPieces, orderTotal, shortDate } from "@/lib/format";
import { OrderControls } from "@/components/OrderControls";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q = "", status = "All" } = await searchParams;
  const [orders, riders] = await Promise.all([getOrders(), getRiders()]);

  const list = orders.filter((o) => {
    const haystack = [o.orderNumber, o.customer.name, o.customer.phone, o.customer.city]
      .join(" ")
      .toLowerCase();
    const matchQ = !q || haystack.includes(q.toLowerCase());
    const matchStatus = status === "All" || o.status === status;
    return matchQ && matchStatus;
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Orders & status</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {orders.length} orders in the system • {list.length} shown
          </p>
        </div>
        <Link
          href="/admin/orders/new"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          + New order
        </Link>
      </div>

      <form className="mt-5 flex flex-wrap gap-3">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search order no, customer, phone or city"
          className="min-w-[240px] flex-1 rounded-xl border border-input px-4 py-2.5 text-sm outline-none focus:border-ring"
        />
        <select
          name="status"
          defaultValue={status}
          className="flex-1 rounded-xl border border-input bg-card px-3 py-2.5 text-sm sm:flex-none"
        >
          <option>All</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button className="rounded-xl border border-input px-5 py-2.5 text-sm font-medium hover:bg-secondary/40">
          Filter
        </button>
      </form>

      <div className="mt-5 grid gap-4">
        {list.map((o) => (
          <div key={o.id} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold">{o.customer.name}</h3>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-xs font-semibold">
                    {o.orderNumber}
                  </span>
                  <StatusBadge status={o.status} />
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      o.paid
                        ? "border-success/40 bg-success/15 text-success"
                        : "border-destructive/40 bg-destructive/10 text-destructive"
                    }`}
                  >
                    {o.paid ? "Paid" : "Unpaid"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {o.customer.address}
                  {o.customer.address && ", "}
                  {o.customer.city}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {o.customer.phone} • {o.slot || shortDate(o.createdAt)}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {o.items.map((i) => `${i.garment} ×${i.qty} (${i.serviceCode})`).join(" • ")}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{inr(orderTotal(o.items))}</p>
                <p className="text-xs text-muted-foreground">{orderPieces(o.items)} pieces</p>
                <div className="mt-2 flex justify-end gap-3 text-sm font-semibold text-primary">
                  <Link href={`/admin/tags?order=${o.id}`}>Tags</Link>
                  <Link href={`/admin/invoices?order=${o.id}`}>Invoice</Link>
                </div>
              </div>
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <OrderControls
                orderId={o.id}
                status={o.status}
                riderId={o.riderId}
                paid={o.paid}
                riders={riders}
              />
            </div>
          </div>
        ))}
        {list.length === 0 && (
          <p className="rounded-2xl border border-dashed border-input p-10 text-center text-muted-foreground">
            No orders match this search.
          </p>
        )}
      </div>
    </div>
  );
}
