"use client";

import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function OrderPicker({
  orders,
  selectedId,
  basePath,
}: {
  orders: { id: number; label: string }[];
  selectedId: number;
  basePath: string;
}) {
  const router = useRouter();
  return (
    <Select
      value={String(selectedId)}
      onValueChange={(v) => router.push(`${basePath}?order=${v}`)}
    >
      <SelectTrigger className="w-full sm:w-[240px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {orders.map((o) => (
          <SelectItem key={o.id} value={String(o.id)}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
