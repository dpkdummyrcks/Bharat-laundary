import {
  addCatalogItem,
  deleteCatalogItem,
  updateCatalogItem,
  updateCategory,
} from "@/lib/actions";
import { getCatalog, getCategories } from "@/lib/data";

export const dynamic = "force-dynamic";

const inputCls =
  "rounded-lg border border-input px-2.5 py-1.5 text-sm outline-none focus:border-ring";

export default async function CatalogPage() {
  const [categories, catalog] = await Promise.all([getCategories(), getCatalog()]);

  return (
    <div>
      <h1 className="text-2xl font-bold">Service catalog</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {categories.length} services • {catalog.length} items — imported from your Odoo
        product list.
      </p>

      <h2 className="mt-8 text-lg font-semibold">Services</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((c) => (
          <form
            key={c.id}
            action={updateCategory}
            className="rounded-2xl border border-border bg-card p-4"
          >
            <input type="hidden" name="id" value={c.id} />
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-foreground px-2 py-1 font-mono text-xs font-bold text-primary-foreground">
                {c.code}
              </span>
              <input name="name" defaultValue={c.name} className={`${inputCls} flex-1`} />
            </div>
            <div className="mt-3 flex items-center gap-2">
              <input name="tat" defaultValue={c.tat} className={`${inputCls} w-24`} />
              <span className="text-xs text-muted-foreground">turnaround</span>
              <button className="ml-auto rounded-full border border-input px-3 py-1 text-xs font-semibold hover:bg-secondary/40">
                Save
              </button>
            </div>
          </form>
        ))}
      </div>

      <h2 className="mt-10 text-lg font-semibold">Add item</h2>
      <form
        action={addCatalogItem}
        className="mt-3 flex flex-wrap items-end gap-3 rounded-2xl border border-border bg-card p-4"
      >
        <label className="block text-sm font-medium">
          Service
          <select name="categoryId" className={`${inputCls} mt-1 block bg-card`}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} — {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block flex-1 text-sm font-medium">
          Item name
          <input name="name" required className={`${inputCls} mt-1 block w-full`} />
        </label>
        <label className="block text-sm font-medium">
          Unit
          <input name="unit" defaultValue="per piece" className={`${inputCls} mt-1 block w-28`} />
        </label>
        <label className="block text-sm font-medium">
          Price ₹
          <input name="price" type="number" min={0} defaultValue={0} className={`${inputCls} mt-1 block w-24`} />
        </label>
        <button className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          Add
        </button>
      </form>

      <h2 className="mt-10 text-lg font-semibold">Items</h2>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Unit</th>
              <th className="px-4 py-3">Price ₹</th>
              <th className="px-4 py-3">Active</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {catalog.map((i) => (
              <tr key={i.id} className="border-b border-border">
                <td className="px-4 py-2" colSpan={6}>
                  <div className="flex flex-wrap items-center gap-2">
                    <form action={updateCatalogItem} className="flex flex-1 flex-wrap items-center gap-2">
                      <input type="hidden" name="id" value={i.id} />
                      <input name="name" defaultValue={i.name} className={`${inputCls} min-w-[200px] flex-1`} />
                      <span className="rounded-lg bg-secondary px-2 py-1 font-mono text-xs font-bold">
                        {i.category.code}
                      </span>
                      <input name="unit" defaultValue={i.unit} className={`${inputCls} w-28`} />
                      <input
                        name="price"
                        type="number"
                        min={0}
                        defaultValue={i.price}
                        className={`${inputCls} w-24`}
                      />
                      <label className="flex items-center gap-1.5 text-xs font-medium">
                        <input type="checkbox" name="active" defaultChecked={i.active} />
                        Active
                      </label>
                      <button className="rounded-full border border-input px-3 py-1 text-xs font-semibold hover:bg-secondary/40">
                        Save
                      </button>
                    </form>
                    <form action={deleteCatalogItem}>
                      <input type="hidden" name="id" value={i.id} />
                      <button className="rounded-full border border-destructive/40 px-3 py-1 text-xs font-semibold text-destructive hover:bg-destructive/10">
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
