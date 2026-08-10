import Link from "next/link";
import { getOrders, getRiders } from "@/lib/data";
import { inr, orderTotal, shortDate } from "@/lib/format";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [orders, riders] = await Promise.all([getOrders(), getRiders()]);

  const revenue = orders.reduce((s, o) => s + orderTotal(o.items), 0);
  const pickups = orders.filter((o) => o.status === "Pickup Scheduled").length;
  const inWash = orders.filter((o) => o.status === "In Wash" || o.status === "Picked Up").length;
  const delivering = orders.filter((o) => o.status === "Out for Delivery").length;

  const stats = [
    { label: "Total revenue", value: inr(revenue) },
    { label: "Pickups pending", value: pickups },
    { label: "On wash floor", value: inWash },
    { label: "Out for delivery", value: delivering },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Operations dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Everything happening across your laundry today.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
            <p className="text-3xl font-bold">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Latest orders</h2>
            <Link href="/admin/orders" className="text-sm font-semibold text-primary">
              View all →
            </Link>
          </div>
          <div className="mt-3 divide-y divide-border">
            {orders.slice(0, 6).map((o) => (
              <div key={o.id} className="flex flex-wrap items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{o.customer.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {o.orderNumber} • {o.customer.city} • {shortDate(o.createdAt)}
                  </p>
                </div>
                <StatusBadge status={o.status} />
                <span className="w-20 text-right font-semibold">{inr(orderTotal(o.items))}</span>
              </div>
            ))}
            {orders.length === 0 && (
              <p className="py-6 text-sm text-muted-foreground">
                No orders yet — create one from “New order”.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Rider load</h2>
          <div className="mt-4 space-y-4">
            {riders.map((r) => {
              const load = orders.filter(
                (o) => o.riderId === r.id && o.status !== "Delivered"
              ).length;
              return (
                <div key={r.id}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{r.name}</span>
                    <span className="text-muted-foreground">{load} jobs</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-secondary">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{ width: `${Math.max(6, Math.min(100, load * 25))}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{r.zone}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
