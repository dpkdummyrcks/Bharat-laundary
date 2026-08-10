import { getOrders } from "@/lib/data";
import { buildTags } from "@/lib/tags";
import { tagTimestamp } from "@/lib/format";
import { PrintButton } from "@/components/PrintButton";
import { OrderPicker } from "@/components/OrderPicker";

export const dynamic = "force-dynamic";

export default async function TagsPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order: orderParam } = await searchParams;
  const orders = await getOrders();
  const order = orders.find((o) => o.id === Number(orderParam)) ?? orders[0];

  if (!order) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Print cloth tags</h1>
        <p className="mt-4 rounded-2xl border border-dashed border-input p-10 text-center text-muted-foreground">
          No orders yet — create one first.
        </p>
      </div>
    );
  }

  const tags = buildTags(order.items);
  const stamp = tagTimestamp(order.createdAt);

  return (
    <div>
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Print cloth tags</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            One tag per garment — pin them on before the wash to track every piece.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <OrderPicker
            orders={orders.map((o) => ({
              id: o.id,
              label: `${o.orderNumber} — ${o.customer.name}`,
            }))}
            selectedId={order.id}
            basePath="/admin/tags"
          />
          <a
            href={`/api/orders/${order.id}/tags`}
            target="_blank"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Download PDF ({tags.length} tags)
          </a>
          <PrintButton />
        </div>
      </div>

      <div className="print-area mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tags.map((t) => (
          <div
            key={t.index}
            className="tag-page rounded-xl border-2 border-dashed border-input bg-card px-6 py-8 text-center"
          >
            <p className="text-sm font-bold">{stamp}</p>
            <p className="mt-2 text-sm font-bold tracking-wide">BHARAT LAUNDARY</p>
            <p className="mt-3 text-4xl font-black tracking-tight">{order.orderNumber}</p>
            <p className="mt-3 text-lg font-bold">{order.customer.name}</p>
            <p className="mx-auto mt-3 w-fit min-w-[140px] rounded-2xl bg-secondary px-8 py-2 text-4xl font-black">
              {t.serviceCode}
            </p>
            <p className="mt-2 text-xl font-bold">{t.serviceName}</p>
            <p className="mt-4 text-2xl font-bold">
              {t.index} / {t.total} / {t.total}
            </p>
            <p className="mt-4 text-xs text-muted-foreground">bharatlaundary.com</p>
          </div>
        ))}
      </div>
    </div>
  );
}
