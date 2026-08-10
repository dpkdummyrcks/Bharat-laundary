import { getCatalog } from "@/lib/data";
import { OrderForm } from "@/components/OrderForm";

export const dynamic = "force-dynamic";

export default async function NewOrderPage() {
  const catalog = await getCatalog();

  return (
    <div>
      <h1 className="text-2xl font-bold">New order</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Pick items from your Odoo catalog, set quantities and save.
      </p>
      <OrderForm
        catalog={catalog.map((c) => ({
          id: c.id,
          name: c.name,
          unit: c.unit,
          price: c.price,
          active: c.active,
          category: { code: c.category.code, name: c.category.name },
        }))}
      />
    </div>
  );
}
