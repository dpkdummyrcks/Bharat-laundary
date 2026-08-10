import { addRider } from "@/lib/actions";
import { getOrders, getRiders } from "@/lib/data";

export const dynamic = "force-dynamic";

const inputCls =
  "mt-1 block rounded-lg border border-input px-2.5 py-1.5 text-sm outline-none focus:border-ring";

export default async function RidersPage() {
  const [riders, orders] = await Promise.all([getRiders(), getOrders()]);

  return (
    <div>
      <h1 className="text-2xl font-bold">Riders</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Pickup and delivery partners and their current load.
      </p>

      <form
        action={addRider}
        className="mt-5 flex flex-wrap items-end gap-3 rounded-2xl border border-border bg-card p-4"
      >
        <label className="block flex-1 text-sm font-medium">
          Name
          <input name="name" required className={`${inputCls} w-full`} />
        </label>
        <label className="block text-sm font-medium">
          Phone
          <input name="phone" className={inputCls} />
        </label>
        <label className="block text-sm font-medium">
          Zone
          <input name="zone" className={inputCls} />
        </label>
        <button className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          Add rider
        </button>
      </form>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {riders.map((r) => {
          const jobs = orders.filter((o) => o.riderId === r.id && o.status !== "Delivered");
          return (
            <div key={r.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{r.name}</h3>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {jobs.length} active
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{r.phone || "No phone"}</p>
              <p className="text-sm text-muted-foreground">{r.zone || "No zone"}</p>
              {jobs.length > 0 && (
                <ul className="mt-3 space-y-1 border-t border-border pt-3 text-xs text-muted-foreground">
                  {jobs.map((o) => (
                    <li key={o.id}>
                      {o.orderNumber} • {o.customer.name} • {o.status}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
