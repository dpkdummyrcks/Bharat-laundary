"use client";

import { useMemo, useState } from "react";
import { useFormStatus } from "react-dom";
import { createOrder, type OrderLineInput } from "@/lib/actions";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type CatalogEntry = {
  id: number;
  name: string;
  unit: string;
  price: number;
  active: boolean;
  category: { code: string; name: string };
};

const inputCls =
  "mt-1.5 w-full rounded-xl border border-input px-3 py-2.5 text-sm outline-none focus:border-ring";

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={disabled || pending}
      className="rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
    >
      {pending ? "Saving…" : "Create order"}
    </button>
  );
}

const SLOTS = [
  "Today 8–11 AM",
  "Today 6–9 PM",
  "Tomorrow 8–11 AM",
  "Tomorrow 6–9 PM",
  "Pick a date later",
];

export function OrderForm({ catalog }: { catalog: CatalogEntry[] }) {
  const active = useMemo(() => catalog.filter((c) => c.active), [catalog]);
  const [lines, setLines] = useState<OrderLineInput[]>([]);
  const [itemId, setItemId] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [slot, setSlot] = useState(SLOTS[0]);

  const total = lines.reduce((s, l) => s + l.qty * l.rate, 0);
  const pieces = lines.reduce((s, l) => s + l.qty, 0);

  function addLine() {
    const item = active.find((c) => c.id === Number(itemId));
    if (!item || qty < 1) return;
    setLines((prev) => [
      ...prev,
      {
        garment: item.name,
        serviceCode: item.category.code,
        serviceName: item.category.name,
        qty,
        rate: item.price,
      },
    ]);
    setQty(1);
  }

  return (
    <form action={createOrder} className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
      <input type="hidden" name="lines" value={JSON.stringify(lines)} />

      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-semibold">Customer</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Full name
            <input name="name" required className={inputCls} placeholder="Vikram Singh" />
          </label>
          <label className="block text-sm font-medium">
            Phone
            <input name="phone" required className={inputCls} placeholder="94390 41274" />
          </label>
          <label className="block text-sm font-medium sm:col-span-2">
            Address
            <input name="address" className={inputCls} placeholder="Puri Canal Road" />
          </label>
          <label className="block text-sm font-medium">
            City
            <input name="city" placeholder="Noida" className={inputCls} />
          </label>
          <div className="text-sm font-medium">
            <span className="mb-1.5 block">Pickup slot</span>
            <Select value={slot} onValueChange={setSlot}>
              <SelectTrigger className="h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SLOTS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <input type="hidden" name="slot" value={slot} />
          </div>
        </div>

        <h2 className="mt-8 font-semibold">Add items</h2>
        {/* All three controls share h-10 so they sit on one centered baseline */}
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <div className="min-w-[260px] flex-1 text-sm font-medium">
            <span className="mb-1.5 block">Catalog item</span>
            <Select value={itemId} onValueChange={setItemId}>
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Select an item…" />
              </SelectTrigger>
              <SelectContent>
                {active.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.name} — {c.category.code} — ₹{c.price} {c.unit}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="w-24 text-sm font-medium">
            <span className="mb-1.5 block">Qty</span>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="h-10 w-full rounded-xl border border-input px-3 text-center text-sm outline-none focus:border-ring"
            />
          </div>
          <button
            type="button"
            onClick={addLine}
            disabled={!itemId}
            className="flex h-10 items-center justify-center rounded-xl border border-primary/30 px-6 text-sm font-semibold text-primary hover:bg-primary/10 disabled:opacity-50"
          >
            Add
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-semibold">Order summary</h2>
        <div className="mt-4 space-y-2">
          {lines.map((l, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{l.garment}</p>
                <p className="text-xs text-muted-foreground">
                  {l.serviceCode} • ₹{l.rate} × {l.qty}
                </p>
              </div>
              <span className="font-semibold">₹{(l.qty * l.rate).toLocaleString("en-IN")}</span>
              <button
                type="button"
                onClick={() => setLines((prev) => prev.filter((_, n) => n !== i))}
                className="rounded-full px-2 text-muted-foreground hover:text-destructive"
                aria-label={`Remove ${l.garment}`}
              >
                ×
              </button>
            </div>
          ))}
          {lines.length === 0 && (
            <p className="text-sm text-muted-foreground">No items yet — add from the catalog.</p>
          )}
        </div>
        <div className="mt-5 space-y-1 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Pieces</span>
            <span className="font-semibold">{pieces}</span>
          </div>
          <div className="flex justify-between text-base">
            <span className="font-semibold">Total</span>
            <span className="font-bold">₹{total.toLocaleString("en-IN")}</span>
          </div>
        </div>
        <div className="mt-5">
          <SubmitButton disabled={lines.length === 0} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Creating the order takes you straight to its cloth tags.
        </p>
      </div>
    </form>
  );
}
