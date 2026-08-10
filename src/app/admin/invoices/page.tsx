import { getOrders } from "@/lib/data";
import { inr, orderTotal, shortDate } from "@/lib/format";
import { PrintButton } from "@/components/PrintButton";
import { OrderPicker } from "@/components/OrderPicker";

export const dynamic = "force-dynamic";

const GST_RATE = 0.18;

export default async function InvoicesPage({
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
        <h1 className="text-2xl font-bold">Create invoice</h1>
        <p className="mt-4 rounded-2xl border border-dashed border-input p-10 text-center text-muted-foreground">
          No orders yet — create one first.
        </p>
      </div>
    );
  }

  const subtotal = orderTotal(order.items);
  const tax = Math.round(subtotal * GST_RATE);
  const total = subtotal + tax;

  return (
    <div>
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Create invoice</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick an order, review the bill and print it.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <OrderPicker
            orders={orders.map((o) => ({
              id: o.id,
              label: `${o.orderNumber} — ${o.customer.name}`,
            }))}
            selectedId={order.id}
            basePath="/admin/invoices"
          />
          <PrintButton label="Print invoice" />
        </div>
      </div>

      <div className="print-area mx-auto mt-6 max-w-3xl rounded-2xl border border-border bg-card p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="text-xl font-bold">BHARAT LAUNDARY</p>
            <p className="text-xs text-muted-foreground">
              Bhubaneswar • bharatlaundary.com • deepak@bharatlaundary.com
            </p>
          </div>
          <div className="text-right text-sm">
            <p className="text-2xl font-bold">Invoice</p>
            <p className="font-mono text-xs text-muted-foreground">INV-{order.orderNumber}</p>
            <p className="text-xs text-muted-foreground">Date {shortDate(order.createdAt)}</p>
          </div>
        </div>

        <div className="grid gap-4 py-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Billed to
            </p>
            <p className="mt-1 font-semibold">{order.customer.name}</p>
            <p className="text-sm text-muted-foreground">{order.customer.address}</p>
            <p className="text-sm text-muted-foreground">
              {order.customer.city} • {order.customer.phone}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Order details
            </p>
            <p className="mt-1 text-sm">Status: {order.status}</p>
            <p className="text-sm">Rider: {order.rider?.name ?? "Unassigned"}</p>
            <p className="text-sm">Slot: {order.slot || "—"}</p>
          </div>
        </div>

        <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-y border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="py-2">Item</th>
              <th className="py-2">Service</th>
              <th className="py-2 text-right">Qty</th>
              <th className="py-2 text-right">Rate</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((i) => (
              <tr key={i.id} className="border-b border-border">
                <td className="py-3 font-medium">{i.garment}</td>
                <td className="py-3 text-muted-foreground">
                  {i.serviceName} ({i.serviceCode})
                </td>
                <td className="py-3 text-right">{i.qty}</td>
                <td className="py-3 text-right">₹{i.rate}</td>
                <td className="py-3 text-right font-semibold">{inr(i.qty * i.rate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>

        <div className="ml-auto mt-5 w-full max-w-xs space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{inr(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">GST @ 18%</span>
            <span>{inr(tax)}</span>
          </div>
          <div className="flex justify-between rounded-xl bg-primary px-3 py-2 text-base font-semibold text-primary-foreground">
            <span>Total payable</span>
            <span>{inr(total)}</span>
          </div>
          <p className="text-right text-xs text-muted-foreground">
            {order.paid ? "Payment received — thank you!" : "Payable on delivery"}
          </p>
        </div>

        <p className="mt-8 border-t border-border pt-4 text-center text-xs text-muted-foreground">
          Thank you for choosing Bharat Laundary • 48-hour delivery • 100% garment safety
          promise
        </p>
      </div>
    </div>
  );
}
