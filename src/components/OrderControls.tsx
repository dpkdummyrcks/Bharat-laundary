"use client";

import { useTransition } from "react";
import { ORDER_STATUSES, type Rider } from "@/db/schema";
import { assignRider, markPaid, setOrderStatus } from "@/lib/actions";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function OrderControls({
  orderId,
  status,
  riderId,
  paid,
  riders,
}: {
  orderId: number;
  status: string;
  riderId: number | null;
  paid: boolean;
  riders: Rider[];
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        value={status}
        disabled={pending}
        onValueChange={(v) => startTransition(() => setOrderStatus(orderId, v))}
      >
        <SelectTrigger className="w-full sm:w-[190px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ORDER_STATUSES.map((s) => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={riderId ? String(riderId) : ""}
        disabled={pending}
        onValueChange={(v) => startTransition(() => assignRider(orderId, Number(v)))}
      >
        <SelectTrigger className="w-full sm:w-[210px]">
          <SelectValue placeholder="Assign rider" />
        </SelectTrigger>
        <SelectContent>
          {riders.map((r) => (
            <SelectItem key={r.id} value={String(r.id)}>
              {r.name} — {r.zone}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {!paid && (
        <button
          disabled={pending}
          onClick={() => startTransition(() => markPaid(orderId))}
          className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary/60 disabled:opacity-60"
        >
          Mark paid
        </button>
      )}
    </div>
  );
}
