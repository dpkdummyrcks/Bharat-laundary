"use client";

import { useState } from "react";
import { Clock, IndianRupee } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type LookupItem = {
  id: number;
  name: string;
  unit: string;
  price: number;
  category: { code: string; name: string; tat: string };
};

export function PriceLookup({ items }: { items: LookupItem[] }) {
  const [selectedId, setSelectedId] = useState(String(items[0]?.id ?? ""));
  const item = items.find((i) => String(i.id) === selectedId) ?? items[0];

  if (!item) return null;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-lift)] sm:p-8">
      <h2 className="text-xl">Check a price</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Pick any garment to see exactly what it costs.
      </p>

      <div className="mt-5">
        <Select value={selectedId} onValueChange={setSelectedId}>
          <SelectTrigger>
            <SelectValue placeholder="Select an item…" />
          </SelectTrigger>
          <SelectContent>
            {items.map((i) => (
              <SelectItem key={i.id} value={String(i.id)}>
                {i.name} — {i.category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-5 rounded-2xl bg-secondary/50 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-display text-lg font-semibold">{item.name}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-primary px-2 py-0.5 font-mono text-xs font-bold text-primary-foreground">
                {item.category.code}
              </span>
              <span className="text-sm text-muted-foreground">{item.category.name}</span>
            </div>
          </div>
          <div className="text-right">
            <p className="flex items-center justify-end text-4xl font-bold text-primary">
              <IndianRupee className="h-7 w-7" />
              {item.price > 0 ? item.price.toLocaleString("en-IN") : "—"}
            </p>
            <p className="text-xs text-muted-foreground">
              {item.price > 0 ? item.unit : "price on request"}
            </p>
          </div>
        </div>
        <p className="mt-4 flex items-center gap-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" /> Turnaround {item.category.tat} • Free pickup
          & delivery
        </p>
      </div>
    </div>
  );
}
